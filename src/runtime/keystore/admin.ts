/**
 * The key store's admin interface: what the supervisor and the `gcx` commands need, and nothing else (0008 §7, ruling 5:
 * the future signer process's admin surface). Only `src/runtime/supervisor/**` and `src/runtime/cli/**` may import it
 * (lint); the engine imports only `signer.ts`.
 *
 * Besides create, open, unlock, add, rotate and confirm, export and the moved marker, and import, the supervisor needs the
 * signer it hands the engine, the locked, moved and stale-side-file states it holds arming or alerts on, the unlock
 * sources to unlock with (`provision` for `gcx init`), and the error type to classify a refusal.
 */
import { headerOf, newSealer, seal, unseal } from "./format.js";
import { KeyStore } from "./store.js";
import type { UnlockSource } from "./sources.js";

export type KeyStoreAdmin = Pick<
  KeyStore,
  "gatewayAuthority" | "coinbaseStatus" | "coinbaseUnreadable" | "coinbaseKeys" | "putCoinbase" | "removeCoinbase" | "signCoinbase" | "exportCoinbase" | "locked" | "moved" | "addressesStale" | "cexUnreadable" | "unlock" | "asterListingSigner" | "signer" | "addAgent" | "waiting" | "approved" | "rotate" | "unsigned" | "keepUnsigned" | "dropUnsigned" | "dropPending" | "pending" | "confirmRotation" | "removeAgent" | "exportSealed" | "exportCex" | "exportApiKeys" | "markMoved"
  | "solanaCandidates" | "solanaAddress" | "walletAddress" | "putSolanaWallet" | "exportSolanaWallet"
  | "signSolana" | "keepAccess" | "access" | "hasAccess" | "dropAccess"
  | "maskDiagnostics" | "signKey" | "newRsaKey" | "putHmacKey" | "putOkxKey" | "putRsaKey" | "putWalletKey" | "publicKey" | "cexKeys" | "apiKey" | "apiKeysReadable" | "setApiKeys" | "setApiKey" | "removeKey"
>;
export type { ImportedAgent } from "./store.js";
export type { Address } from "./signer.js";

export const createStore = (dir: string, source: UnlockSource): Promise<KeyStoreAdmin> => KeyStore.create(dir, source);
export const replaceStore = (dir: string, source: UnlockSource): Promise<KeyStoreAdmin> => KeyStore.replace(dir, source);
export const openStore = (dir: string): Promise<KeyStoreAdmin> => KeyStore.open(dir);
/** An import's keys written into `dir`, none of them kept in memory: the next start opens them. Answers where other keys went (`setAsideKeys`). */
export const importStore = async (dir: string, sealed: Buffer, exportPassphrase: Buffer, source: UnlockSource, cex?: Buffer, coinbase?: Buffer, apiKeys?: Buffer): Promise<string | null> => {
  const { store, aside } = await KeyStore.importFrom(dir, sealed, exportPassphrase, source, cex, coinbase, apiKeys);
  store.forget();
  return aside;
};

/** Whether an export's key parts open, asked before anything of this folder is moved (`KeyStore.checkExported`). */
export const checkExported = (...parts: Parameters<typeof KeyStore.checkExported>): Promise<void> => KeyStore.checkExported(...parts);

/** The export file's outer seal (0024 d8.1 step 3): the key store's own recipe under the export passphrase; no new cryptography. */
export const sealWith = async (secret: Buffer, plaintext: Buffer): Promise<Buffer> => seal(await newSealer(secret), plaintext);
/** The same recipe for a file too big to hold in memory: its key and its first bytes, for the thread that seals it piece by piece (cli/move.ts). */
export const exportSealer = async (secret: Buffer): Promise<{ key: Buffer; header: Buffer }> => {
  const s = await newSealer(secret);
  return { key: s.key, header: headerOf(s) };
};
/** Its opening: `bad-secret` for a wrong passphrase or a changed file, `damaged` for a file that is not one. */
export const unsealWith = async (file: Buffer, secret: Buffer): Promise<Buffer> => (await unseal(file, secret)).plaintext;

export { MAGIC, isKeyFile, keyFilesIn, unsealToFile, COINBASE_FILE, CEX_FILE, CEX_KEYS_FILE, KEYSTORE_FILE, MOVED_FILE, KeystoreError, removeKeyFiles, setAsideKeys, ASIDE_KEYS, type KeystoreErrorCode } from "./format.js";
export { CREDENTIAL, DPAPI_OWNER, PATIENT_TOOL_MS, credentialFile, dpapi, environment, macosKeychain, passphrase, provision, secretService, systemdCredential, unlockSource, within, type StoringSource, type UnlockSource } from "./sources.js";
export { rsaPrivateKey } from "./store.js";
