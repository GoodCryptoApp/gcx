import { withIncidentEpochs } from "../solana-incidents/epoch.js";
/**
 * The key store (0008 §7): venue agent keys by source id in `keystore.enc`, and the access keys' values by key id (MH 3.1.1
 * item 25: a key can be seen again; a kind of its own, never an agent); other keys (an exchange's) in the second file.
 * Opened locked; an unlock source opens it. The engine never imports this module, only `signer.ts` (lint-enforced).
 *
 * - Locked: `address()` answers from the plain side file; `sign` refuses with `SignerRefused("locked")`.
 * - Rotation: `rotate` stores a new key as pending and returns its address; the old key keeps signing until the caller
 *   confirms the venue approved the new one (`confirmRotation`), so no instant exists without an approved key on disk.
 * - Export (0024 d8): `exportSealed` gives the contents re-encrypted under the export passphrase and marks nothing; the
 *   caller writes the whole export file, reads it back, and only then calls `markMoved`, which sets the in-memory flag (no
 *   signature from that instant), writes the folder's one marker, then deletes the key files (0024 amendment 3 d1). Import
 *   keeps every key as it came, a pending one too, with no hold (amendment 3 d2).
 * - The second file (0008 amendment 4, format.ts): a key venue's keys, read at unlock under the same secret and carried by
 *   export and import (0037 §10 d4). A missing file is an empty set. Written here since 0037 B2, by the first file's recipe
 *   (durable before visible, one write at a time, read back before the rename): `newRsaKey` makes the key whose public half
 *   the person pastes into Binance (only the SPKI PEM leaves), `putHmacKey` keeps a pasted secret, `removeKey` deletes one;
 *   `signKey` signs a Binance query with it. A file this build could not read is never rewritten (its keys would be lost for
 *   good). Its writes are sealed under the first file's derived key and salt (the header carries them, so any reader derives
 *   it as before), so an unlock with no second file derives once.
 * - The API keys (0037 §3 d3): `keystore.cex.keys.json`, key id → API key, mode 600, outside the sealed file so a locked store
 *   answers them (`apiKey`); written after the key it names, deleted with it.
 */
import { credential, encodeRecords, fingerprint, jwt, readRecords } from "./coinbase.js";
import { base58 } from "@scure/base";
import { candidates, wallet } from "./solana.js";
import type { SolanaCandidateAsk, SolanaInput, SolanaKeys } from "../accounts.js";
import { createHash, createHmac, createPrivateKey, createPublicKey, generateKeyPair, sign as signWith, timingSafeEqual } from "node:crypto";
import { access, readFile } from "node:fs/promises";
import { join } from "node:path";
import { promisify } from "node:util";
import { authorizeFresh, attach, decode } from "../../venues/solana/transaction.js";
import { AsterNonces, signAgent } from "../../venues/asterdex/signing.js";
import { signAction } from "../../venues/hyperliquid/actions.js";
import { keyEntityOf } from "../../shared/binance-entity.js";
import { ed25519Der } from "../../shared/ed25519.js";
import { nodeAddress } from "../../shared/node-address.js";
import { heliusEndpointKey } from "../helius-credential.js";
import { keepOld, writeAtomic, writeDeciding } from "../fs/atomic.js";
import { ACCESS_BYTES, ADDRESSES_FILE, COINBASE_FILE, CEX_FILE, CEX_KEYS_FILE, KEYSTORE_FILE, KeystoreError, MOVED_FILE, OLD_MOVED_FILE, decodeCex, decodeEntries, encodeCex, keyFilesIn, removeKeyFiles, setAsideKeys, encodeEntries, newSealer, reopen, seal, unseal, type CexEntry, type Entry, type Sealer } from "./format.js";
import { SignerRefused, type CoinbaseGatewayAuthority, type CoinbaseCredential, type CoinbaseSignIntent, type Address, type CexSignIntent, type SolanaSignIntent, type SignIntent, type Signer } from "./signer.js";
import { PATIENT_TOOL_MS, type UnlockSource } from "./sources.js";
import { agentAddress, localWallet, newAgentKey } from "./wallet.js";

type Generations = Record<"agents" | "cex" | "apiKeys" | "coinbase", number>;

export interface ImportedAgent { sourceId: string; address: Address }

const entryIn = (entries: ReadonlyMap<string, Entry>, sourceId: string): Entry => {
  const e = entries.get(sourceId);
  if (!e) throw new KeystoreError("unknown-source", `no agent for source ${sourceId}`);
  return e;
};

/** The side file as read: an object whose every value is an address, or nothing at all (unlock rewrites it). */
function addressesFrom(v: unknown): Record<string, Address> {
  if (typeof v !== "object" || v === null || Array.isArray(v)) return {};
  const pairs: Array<[string, unknown]> = Object.entries(v);
  const ok = (p: [string, unknown]): p is [string, Address] => typeof p[1] === "string" && /^0x[0-9a-f]{40}$/.test(p[1]);
  return pairs.every(ok) ? Object.fromEntries(pairs) : {};
}

const same = (a: Buffer, b: Buffer) => a.length === b.length && timingSafeEqual(a, b);
const exists = (p: string) => access(p).then(() => true, () => false);
/** Only "no such file" is an absence: a look that failed another way may hide a file that is there. */
const absent = (p: string) => access(p).then(() => false, (e: unknown) => (e as NodeJS.ErrnoException).code === "ENOENT");

/**
 * The API keys' file as read: key id → API key, each entry that is a string kept (judge Fable on B2, F3: one bad entry costs that key,
 * not every other one at the next write). A file that does not read as an object is unreadable, never an empty map.
 */
/** 0094 §J: an OKX entry's two parts, read in place (`u8 n ‖ secret ‖ passphrase`); a Binance or Bybit HMAC key is no OKX entry. */
function okxParts(key: Buffer): { secret: Buffer; passphrase: Buffer } | undefined {
  const n = key[0] ?? 0;
  return n === 0 || key.length < 2 + n ? undefined : { secret: key.subarray(1, 1 + n), passphrase: key.subarray(1 + n) };
}
function apiKeysFrom(v: unknown): Record<string, string> {
  if (typeof v !== "object" || v === null || Array.isArray(v)) throw new KeystoreError("damaged", "the API key file is not an object");
  const pairs: Array<[string, unknown]> = Object.entries(v);
  return Object.fromEntries(pairs.filter((p): p is [string, string] => typeof p[1] === "string"));
}
/** The service keys of a file; none where there is no file, null where it does not read. */
const apiKeysIn = (file: Buffer | null): Record<string, string> | null => {
  try { return file === null ? {} : apiKeysFrom(JSON.parse(file.toString("utf8"))); } catch { return null; }
};
const fileIn = (dir: string, name: string): Promise<Buffer | null> =>
  readFile(join(dir, name)).catch((e: unknown) => { if ((e as NodeJS.ErrnoException).code === "ENOENT") return null; throw e; });

/** A base64 signature as Binance takes it in a query (SR, "SIGNED Endpoint Examples", RSA Keys step 3): `+`, `/`, `=` percent-encoded. */
export const percent = (b64: string): string => encodeURIComponent(b64);

/** A sealed file written atomically and read back before it replaces anything (the first file's recipe); `landed` as `writeAtomic`'s. */
async function writeSealed(path: string, sealer: Sealer, plaintext: Buffer, landed?: (file: Buffer) => void): Promise<void> {
  try {
    await writeAtomic(path, seal(sealer, plaintext), (written) => {
      const back = reopen(sealer, written);
      const same = back.equals(plaintext);
      back.fill(0);
      if (!same) throw new KeystoreError("damaged", "the new key file did not read back");
    }, landed);
  } finally {
    plaintext.fill(0);
  }
}

/** The secret for a create or an unlock: nothing but the person waits on it, so the tool gets `PATIENT_TOOL_MS` (judge Fable, unlock-retry finding 1);
 *  the start's unlock passes its own limit through `Keys.unlock`. */
async function readSecret(source: UnlockSource): Promise<Buffer> {
  try {
    return await source.read(PATIENT_TOOL_MS);
  } catch (e) {
    throw e instanceof KeystoreError ? e : new KeystoreError("unavailable", `${source.kind}: the unlock source failed`);
  }
}

/** Parse before creating a first store; the admin write uses the same RSA type/size check. */
export function rsaPrivateKey(pem: Buffer) {
  try {
    const key = createPrivateKey(pem);
    if (key.asymmetricKeyType !== "rsa" || (key.asymmetricKeyDetails?.modulusLength ?? 0) < 2048) throw new Error();
    return key;
  } catch { throw new KeystoreError("invalid-key", "the RSA private key could not be read"); }
}

/** What an export's sealed parts hold, opened; whoever opened it keeps it or wipes it. */
interface Exported { entries: Map<string, Entry>; access: Map<string, Buffer>; cex: Map<string, CexEntry>; coinbase: Buffer | undefined; agents: ImportedAgent[] }
const wipe = ({ entries, access, cex, coinbase }: Exported): void => {
  for (const b of [...[...entries.values()].flatMap((k) => [k.key, k.pending]), ...[...cex.values()].map((k) => k.key), ...access.values(), coinbase]) b?.fill(0);
};

export class KeyStore {
  readonly #dir: string;
  #addresses: Record<string, Address>;
  #moved: boolean;
  #marking = false;
  #sealer: Sealer | null = null;
  #entries = new Map<string, Entry>();
  /** The access keys' values by key id (MH 3.1.1 item 25). */
  #access = new Map<string, Buffer>();
  /** The second file's keys (0008 amendment 4), read at unlock. */
  #coinbaseDisk: Buffer | null = null;
  #coinbasePlain: Buffer | null = null;
  #coinbaseRecordsKept: ReturnType<typeof readRecords> = null;
  coinbaseStatus(): "locked" | "unreadable" | "newer" | "ready" { return this.locked ? "locked" : this.#coinbaseUnreadable !== null ? this.#coinbasePlain !== null && this.#coinbaseRecordsKept === null ? "newer" : "unreadable" : "ready"; }
  #coinbaseUnreadable: string | null = null;
  get coinbaseUnreadable(): string | null { return this.#coinbaseUnreadable; }
  #cex = new Map<string, CexEntry>();
  #cexUnreadable: string | null = null;
  /** What seals the second file's writes: the first file's derived key and salt; null when the second file could not be read. */
  #cexSealer: Sealer | null = null;
  /** Null means the side file could not be read at open; no exchange-key write or export may discard it. */
  #apiKeys: Record<string, string> | null;
  #queue: Promise<unknown> = Promise.resolve();
  #generation: Generations = { agents: 0, cex: 0, apiKeys: 0, coinbase: 0 };
  /** The export's initial checkpoint; each subsequently captured part advances only its own checkpoint. */
  #exportedGeneration: Partial<Generations> = {};
  #addressesStale = false;

  private constructor(dir: string, addresses: Record<string, Address>, moved: boolean, apiKeys: Record<string, string> | null = {}) {
    this.#dir = dir;
    this.#addresses = addresses;
    this.#moved = moved;
    this.#apiKeys = apiKeys;
  }

  get locked(): boolean { return this.#sealer === null; }
  #gatewayGeneration = 0;
  #gatewayKeyGenerations = new Map<string, number>();
  #gatewayInvalidations = new Set<{ keyId: string; f: () => void }>();
  #invalidateGateway(keyId?: string): void {
    if (keyId === undefined) this.#gatewayGeneration++;
    else this.#gatewayKeyGenerations.set(keyId, (this.#gatewayKeyGenerations.get(keyId) ?? 0) + 1);
    for (const listener of this.#gatewayInvalidations) if (keyId === undefined || keyId === listener.keyId) listener.f();
  }
  gatewayAuthority(keyId: string, account: string): CoinbaseGatewayAuthority {
    if (!keyId || !/^[A-Za-z0-9:_-]+$/.test(account)) throw new KeystoreError("damaged", "The Coinbase account binding is invalid");
    return { keyId, account, generation: () => this.#gatewayGeneration + (this.#gatewayKeyGenerations.get(keyId) ?? 0),
      available: () => !this.locked && !this.#moved && !this.#marking && this.coinbaseStatus() === "ready" && this.#coinbaseRecordsKept?.has(keyId) === true,
      onInvalidate: f => { const listener = { keyId, f }; this.#gatewayInvalidations.add(listener); return () => { this.#gatewayInvalidations.delete(listener); }; },
      sign: intent => {
        const bound = { ...intent };
        if (bound.transport !== "gateway-auth" || bound.keyId !== keyId || bound.account !== account) return Promise.reject(new KeystoreError("damaged", "The Coinbase account binding is invalid"));
        return Promise.resolve().then(() => this.#signCoinbase(bound));
      } };
  }
  get moved(): boolean { return this.#moved; }
  /** An exchange key file could not be read: what to report once; null when both read or were absent. */
  get cexUnreadable(): string | null {
    return this.#cexUnreadable ?? (this.#apiKeys === null ? `The API key file (${CEX_KEYS_FILE}) could not be read; the API keys in it are not available` : null);
  }
  /** The address side file could not be rewritten (a full disk): the supervisor alerts; nothing is blocked. */
  get addressesStale(): boolean { return this.#addressesStale; }

  /** A new first file, unlocked; any second file is kept and read, including after a repair. `cex` and `access` are an import's. */
  static async create(dir: string, source: UnlockSource, entries = new Map<string, Entry>(), cex = new Map<string, CexEntry>(), access = new Map<string, Buffer>()): Promise<KeyStore> {
    if (!(await absent(join(dir, KEYSTORE_FILE)))) throw new KeystoreError("exists", "this folder already has a key store");
    return KeyStore.#make(dir, source, entries, cex, access);
  }

  /** The last resort's (0008 amendment 4): a first file that opens no more is kept as `keystore.enc.old` and written over in one step. The second file is kept and read. */
  static async replace(dir: string, source: UnlockSource): Promise<KeyStore> {
    await keepOld(join(dir, KEYSTORE_FILE));
    return KeyStore.#make(dir, source, new Map(), new Map(), new Map());
  }

  static async #make(dir: string, source: UnlockSource, entries: Map<string, Entry>, cex: Map<string, CexEntry>, access: Map<string, Buffer>): Promise<KeyStore> {
    const secret = await readSecret(source);
    const store = await KeyStore.open(dir);
    try {
      store.#sealer = await newSealer(secret);
      if (cex.size > 0) {
        const second = await newSealer(secret);
        try { await writeSealed(join(dir, CEX_FILE), second, encodeCex(cex)); } finally { second.key.fill(0); }
        store.#cex = cex;
        store.#cexSealer = store.#sealer;
      } else await store.#readCex(secret);
      await store.#readCoinbase(secret);
    } finally { secret.fill(0); }
    await store.#write(entries, access);
    await store.#writeAddresses();
    return store;
  }

  /** The store as found, locked. */
  static async open(dir: string): Promise<KeyStore> {
    let addresses: Record<string, Address> = {};
    try { addresses = addressesFrom(JSON.parse(await readFile(join(dir, ADDRESSES_FILE), "utf8"))); } catch { /* rewritten at unlock */ }
    let apiKeys: Record<string, string> | null = {};
    try { apiKeys = apiKeysFrom(JSON.parse(await readFile(join(dir, CEX_KEYS_FILE), "utf8"))); } catch (e) {
      if (!(e instanceof Error && "code" in e && e.code === "ENOENT")) apiKeys = null;
    }
    return new KeyStore(dir, addresses, (await exists(join(dir, MOVED_FILE))) || (await exists(join(dir, OLD_MOVED_FILE))), apiKeys);
  }

  async unlock(source: UnlockSource): Promise<void> {
    let file: Buffer;
    try { file = await readFile(join(this.#dir, KEYSTORE_FILE)); } catch (e) {
      const code = (e as NodeJS.ErrnoException).code ?? "unknown";
      throw code === "ENOENT" ? new KeystoreError("damaged", "no key store file in this folder") : new KeystoreError("unavailable", `${KEYSTORE_FILE} could not be read (${code})`);
    }
    const secret = await readSecret(source);
    try {
      const opened = await unseal(file, secret);
      try { ({ entries: this.#entries, access: this.#access } = decodeEntries(opened.plaintext)); this.#diagnosticValues = undefined; } finally { opened.plaintext.fill(0); }
      this.#sealer = opened.sealer;
      await this.#readCex(secret);
      await this.#readCoinbase(secret);
    } finally { secret.fill(0); }
    // Repairs a side file a crash left behind a rename; on the save chain so it never shares a temp file with a save.
    const repair = this.#queue.then(() => this.#writeAddresses());
    this.#queue = repair;
    await repair;
  }

  /** Read independently at unlock and first-file creation: an unreadable second file never blocks the first or permits an overwrite. */
  async #readCex(secret: Buffer): Promise<void> {
    this.#diagnosticValues = undefined;
    this.#cex = new Map();
    this.#cexUnreadable = null;
    this.#cexSealer = this.#sealer;
    let plaintext: Buffer | null = null;
    try {
      let second: Buffer;
      try { second = await readFile(join(this.#dir, CEX_FILE)); } catch (e) {
        if ((e as NodeJS.ErrnoException).code === "ENOENT") return;
        throw e;
      }
      const opened = await unseal(second, secret, this.#sealer);
      plaintext = opened.plaintext;
      try { this.#cex = decodeCex(plaintext); this.#diagnosticValues = undefined; } finally { opened.sealer.key.fill(0); }
    } catch (e) {
      this.#cexSealer = null;
      this.#cexUnreadable = `The second key file (${CEX_FILE}) could not be read (${e instanceof Error ? e.message : String(e)}); the exchange keys in it are not available`;
    } finally { plaintext?.fill(0); }
  }

  /** Independent of both older files. ENOENT alone means empty; opaque newer records remain carry-only. */
  async #readCoinbase(secret: Buffer): Promise<void> {
    this.#invalidateGateway();
    this.#diagnosticValues = undefined;
    this.#coinbasePlain?.fill(0); this.#coinbasePlain = null; this.#coinbaseDisk = null; this.#coinbaseRecordsKept = null; this.#coinbaseUnreadable = null;
    try {
      let file: Buffer;
      try { file = await readFile(join(this.#dir, COINBASE_FILE)); }
      catch (e) { if ((e as NodeJS.ErrnoException).code === "ENOENT") { this.#coinbaseRecordsKept = new Map(); this.#coinbasePlain = encodeRecords(this.#coinbaseRecordsKept); return; } throw e; }
      this.#coinbaseDisk = file;
      const opened = await unseal(file, secret, this.#sealer);
      try {
        const records = readRecords(opened.plaintext);
        this.#coinbasePlain = opened.plaintext; this.#coinbaseRecordsKept = records;
        this.#diagnosticValues = undefined;
        if (records === null) this.#coinbaseUnreadable = "The Coinbase key file needs a newer goodcryptoX. Update before changing its keys";
      } catch (e) { opened.plaintext.fill(0); throw e; }
      finally { opened.sealer.key.fill(0); }
    } catch {
      this.#coinbaseUnreadable = "The Coinbase key file could not be read. Restore a readable copy before changing or moving it";
    }
  }
  /** A file changed/removed since unlock is not overwritten, exported from an old cache or deleted by Move. A read that failed says nothing of the
   *  file: it refuses this write alone. A file found as this store left it takes the mark of a change off; what the unlock could not open stays marked. */
  async #checkCoinbaseFile(): Promise<void> {
    const text = "The Coinbase key file changed or could not be read. Reopen a readable copy before changing or moving it";
    const file = await fileIn(this.#dir, COINBASE_FILE).catch(() => { throw new KeystoreError("coinbase-unreadable", text); });
    if (file === null ? this.#coinbaseDisk !== null : this.#coinbaseDisk === null || !file.equals(this.#coinbaseDisk)) {
      this.#coinbaseUnreadable = text;
      throw new KeystoreError("coinbase-unreadable", text);
    }
    if (this.#coinbaseRecordsKept !== null) this.#coinbaseUnreadable = null;
  }
  #coinbaseRecords() {
    this.#unlocked();
    if (this.#coinbaseUnreadable !== null || this.#coinbasePlain === null) throw new KeystoreError(this.#coinbasePlain !== null && this.#coinbaseRecordsKept === null ? "coinbase-newer" : "coinbase-unreadable", this.#coinbaseUnreadable ?? "The Coinbase key file could not be read");
    const records = this.#coinbaseRecordsKept;
    if (records === null) throw new KeystoreError("coinbase-unreadable", "The Coinbase key file needs a newer goodcryptoX");
    return records;
  }
  coinbaseKeys(): Array<{ id: string; fingerprint: string }> {
    return [...this.#coinbaseRecords()].map(([id, c]) => ({ id, fingerprint: fingerprint(c) }));
  }
  async putCoinbase(id: string, input: CoinbaseCredential): Promise<void> {
    const c = credential(input);
    await this.#mutateCoinbase(id, records => {
      if (records.has(id)) throw new KeystoreError("exists", "This Coinbase key is already kept");
      records.set(id, { version: 1, ...c });
    });
  }
  removeCoinbase(id: string): Promise<void> { return this.#mutateCoinbase(id, records => { records.delete(id); }); }
  #mutateCoinbase(keyId: string, change: (records: NonNullable<ReturnType<typeof readRecords>>) => void): Promise<void> {
    return this.#chain(async () => {
      if (this.#moved) throw new SignerRefused("moved", "This folder has moved");
      await this.#checkCoinbaseFile();
      const records = new Map(this.#coinbaseRecords()); change(records);
      const plain = encodeRecords(records);
      const sealer = this.#sealer;
      if (sealer === null) throw new SignerRefused("locked", "The key store is locked");
      try {
        await writeSealed(join(this.#dir, COINBASE_FILE), sealer, Buffer.from(plain), (file) => {
          this.#generation.coinbase++;
          this.#invalidateGateway(keyId);
          this.#coinbasePlain?.fill(0); this.#coinbasePlain = plain; this.#coinbaseRecordsKept = records;
          this.#diagnosticValues = undefined;
          this.#coinbaseDisk = file;
        });
      } catch (e) { if (this.#coinbasePlain !== plain) plain.fill(0); throw e; }
    });
  }
  signCoinbase(intent: CoinbaseSignIntent): Promise<Uint8Array> {
    const checked = { ...intent };
    if (checked.transport === "gateway-auth" || checked.transport === "gateway-request") return Promise.reject(new KeystoreError("damaged", "The Coinbase request needs its bound authority"));
    return Promise.resolve().then(() => this.#signCoinbase(checked));
  }
  #signCoinbase(intent: CoinbaseSignIntent): Uint8Array {
    if (this.#moved || this.#marking) throw new SignerRefused("moved", "This folder has moved");
    const c = this.#coinbaseRecords().get(intent.keyId);
    if (!c) throw new KeystoreError("unknown-source", "The Coinbase key is missing. Replace it on the account");
    return jwt(c, intent);
  }
  /** Re-seal exact plaintext, including newer record bytes. A damaged/unopened file never exports empty. */
  exportCoinbase(passphrase: Buffer): Promise<Buffer | null> {
    return this.#chain(async () => {
      this.#unlocked();
      await this.#checkCoinbaseFile();
      if (this.#coinbasePlain === null) throw new KeystoreError("coinbase-unreadable", this.#coinbaseUnreadable ?? "The Coinbase key file could not be read");
      this.#exportedGeneration.coinbase = this.#generation.coinbase;
      if (this.#coinbasePlain.equals(encodeRecords(new Map()))) return null;
      const sealer = await newSealer(passphrase);
      try {
        const file = seal(sealer, this.#coinbasePlain), back = reopen(sealer, file);
        try { if (!back.equals(this.#coinbasePlain)) throw new KeystoreError("damaged", "The Coinbase export did not read back"); }
        finally { back.fill(0); }
        return file;
      } finally { sealer.key.fill(0); }
    });
  }

  /**
   * The signer of the master `sourceId`'s agent, for one trading address (0003b d2, d4): `vault` null for the master
   * itself, else the sub-account or vault it signs for. Required, so no caller can leave it out; the call sites build
   * `SignIntent`s without it.
   */
  signer(sourceId: string, vault: Address | null): Signer {
    this.#address(sourceId);
    return {
      address: () => this.#address(sourceId),
      sign: (intent) => this.#sign(sourceId, intent, vault),
    };
  }

  /** A rotation candidate can prove its own listing before replacing the active agent. */
  asterListingSigner(sourceId: string, agent: Address): Signer {
    return { address: () => agent, sign: intent => {
      const entry = this.#entry(sourceId);
      if (intent.venue !== "asterdex" || this.#moved || this.#marking) throw new SignerRefused("moved", "Cannot check this agent");
      if (agent === this.#address(sourceId)) return this.#sign(sourceId, intent, null);
      if (!entry.pending || agentAddress(entry.pending) !== agent) throw new KeystoreError("no-rotation", "Agent changed");
      return signAgent(localWallet(entry.pending, agent), intent, this.#asterNonces);
    } };
  }

  #address(sourceId: string): Address {
    const a = Object.hasOwn(this.#addresses, sourceId) ? this.#addresses[sourceId] : undefined;
    if (a === undefined) throw new KeystoreError("unknown-source", `no agent for source ${sourceId}`);
    return a;
  }

  readonly #asterNonces = new AsterNonces();

  async #sign(sourceId: string, intent: SignIntent, vault: Address | null): Promise<Uint8Array> {
    if (this.#moved || this.#marking) throw new SignerRefused("moved", "this data folder was exported; it signs nothing until the user acts");
    // Each venue's scheme is its own case, never "not the other one" (CLAUDE.md "An exchange is never a special case"): Hyperliquid's
    // action by the API wallet; Coinbase's request by its own ES256 key; a key venue's request (Binance, Bybit) is never signed
    // with an API wallet's key (0037 §10 d1), `signKey` signs it. A venue added to `SignIntent` fails the typecheck here.
    switch (intent.venue) {
      case undefined: case "hyperliquid": break;
      case "asterdex": {
        if (vault !== null) throw new KeystoreError("unknown-source", "AsterDEX agents cannot sign for a vault");
        const wallet = localWallet(this.#entry(sourceId).key, this.#address(sourceId));
        return signAgent(wallet, intent, this.#asterNonces);
      }
      case "coinbase": return this.signCoinbase(intent);
      case "solana": throw new KeystoreError("unknown-source", "Use this wallet’s Solana signer");
      case "lighter": return Buffer.from(JSON.stringify(intent), "utf8");
      case "binance": case "binance-us": case "bybit": case "bybit-eu": case "kraken": case "okx": case "okx-eu": case "okx-us": throw new KeystoreError("unknown-source", "this version of goodcryptoX signs no Binance request");
      default: { const unknown: never = intent; throw new KeystoreError("unknown-source", `no signing scheme for ${String((unknown as { venue?: unknown }).venue)}`); }
    }
    const entry = this.#entry(sourceId);
    const signed = await signAction(localWallet(entry.key, this.#address(sourceId)), intent.action, intent.nonce, intent.expiresAfter, intent.isTestnet, vault);
    return Buffer.from(JSON.stringify(signed), "utf8");
  }

  /**
   * A key venue's request signed (0037 §3 d2; SR "SIGNED Endpoint Examples"): the query exactly as sent, then `&signature=`:
   * HMAC-SHA256 in hex for a secret Binance made; RSASSA-PKCS1-v1_5 SHA-256 for the key gcx made, base64 then percent-encoded.
   * The bytes returned are the query that goes on the wire. This Binance signer does not sign Ed25519 before pin P6.
   */
  signKey(intent: CexSignIntent): Promise<Uint8Array> {
    return Promise.resolve().then(() => this.#signKey(intent));
  }

  #signKey(intent: CexSignIntent): Uint8Array {
    if (this.#moved || this.#marking) throw new SignerRefused("moved", "this data folder was exported; it signs nothing until the user acts");
    this.#unlocked();
    const e = this.#cex.get(intent.keyId);
    if (e === undefined) throw new KeystoreError("unknown-source", `no key ${intent.keyId}`);
    // 0037 amendment 7 d3: the signer is chosen by the intent's scheme, and a key signs only for its own registration.
    if (keyEntityOf(intent.keyId) !== intent.venue) throw new KeystoreError("unknown-source", "the key does not belong to this registration or account");
    switch (intent.venue) {
    case "binance": case "binance-us": {
      // Binance.US signs for its own accounts only (Fable F8); global's bare-uid accounts keep their journaled shape.
      if (intent.venue === "binance-us" && !(intent.request?.account === "connect:binance-us" || /^binance-us:[1-9][0-9]*$/.test(intent.request?.account ?? "")))
        throw new KeystoreError("unknown-source", "the key does not belong to this registration or account");
      if (intent.venue === "binance" && intent.request && intent.request.account !== "connect:binance" && /^[a-z][a-z-]*:/.test(intent.request.account))
        throw new KeystoreError("unknown-source", "the key does not belong to this registration or account");
      let signature: string;
      if (e.kind === "hmac") signature = createHmac("sha256", e.key).update(intent.query, "utf8").digest("hex");
      else if (e.kind === "rsa") signature = percent(signWith("sha256", Buffer.from(intent.query, "utf8"), createPrivateKey({ key: e.key, format: "der", type: "pkcs8" })).toString("base64"));
      else throw new KeystoreError("unknown-source", `key ${intent.keyId} is of a kind this build does not sign with`);
      return Buffer.from(`${intent.query}&signature=${signature}`, "utf8");
    }
    case "bybit": case "bybit-eu": {
      if (intent.request.entity !== intent.venue ||
          !(intent.request.account === `connect:${intent.venue}` || new RegExp(`^${intent.venue}:[1-9][0-9]*$`).test(intent.request.account)) ||
          !Number.isSafeInteger(intent.timestamp) || intent.timestamp < 0 || !Number.isSafeInteger(intent.recvWindow) || intent.recvWindow <= 0)
        throw new KeystoreError("unknown-source", "the key does not belong to this registration or account");
      const apiKey = this.apiKey(intent.keyId);
      if (apiKey === undefined) throw new KeystoreError("unknown-source", "the API key is not available");
      // 0045 D20: the private socket's `auth` signs `GET/realtime` and its expiry (`timestamp`), with no payload; every REST read and write the timestamp, key, window and exact payload.
      const preimage = intent.request.method === "GET" && intent.request.path === "/realtime" && intent.payload === "" ? `GET/realtime${String(intent.timestamp)}` : `${String(intent.timestamp)}${apiKey}${String(intent.recvWindow)}${intent.payload}`;
      if (e.kind === "hmac") return Buffer.from(createHmac("sha256", e.key).update(preimage, "utf8").digest("hex"));
      if (e.kind === "rsa") return Buffer.from(signWith("sha256", Buffer.from(preimage), createPrivateKey({ key: e.key, format: "der", type: "pkcs8" })).toString("base64"));
      throw new KeystoreError("unknown-source", "this key kind cannot sign for Bybit");
    }
    case "kraken": {
      // 0095 d11, d31: a socket order frame or a futures market's margin choice goes as it is, for a Kraken account's own key; it holds
      // the token the port adds, never a secret.
      if ("frame" in intent) {
        if (!/^kraken:[0-9a-f]{16}$/.test(intent.request.account) || !/^\{"method":"(add_order|cancel_order|batch_cancel|set_preference)"[,}]/.test(intent.frame))
          throw new KeystoreError("unknown-source", "the key does not belong to this registration or account");
        return Buffer.from(intent.frame, "utf8");
      }
      // HMAC-SHA512(path + SHA-256(nonce + body)) under the decoded secret, base64 (spot-rest-auth). Only Kraken's private paths, for
      // the connect's read or a Kraken account, and only a body that begins with the nonce it is signed with: a form body, or the
      // JSON body of a call Kraken takes as JSON only (`CancelOrderBatch`, http.ts `json`: the nonce first).
      const n = String(intent.nonce);
      if (!/^\/0\/private\/[A-Za-z]+$/.test(intent.path) || !(intent.request.account === "connect:kraken" || /^kraken:[0-9a-f]{16}$/.test(intent.request.account)) ||
          !Number.isSafeInteger(intent.nonce) || intent.nonce <= 0 ||
          !(intent.body === `nonce=${n}` || intent.body.startsWith(`nonce=${n}&`) || intent.body === `{"nonce":${n}}` || intent.body.startsWith(`{"nonce":${n},`)))
        throw new KeystoreError("unknown-source", "the key does not belong to this registration or account");
      if (e.kind !== "hmac") throw new KeystoreError("unknown-source", "this key kind cannot sign for Kraken");
      const digest = createHash("sha256").update(`${String(intent.nonce)}${intent.body}`, "utf8").digest();
      return Buffer.from(createHmac("sha512", e.key).update(Buffer.concat([Buffer.from(intent.path, "utf8"), digest])).digest("base64"));
    }
    case "okx": case "okx-eu": case "okx-us": {
      // 0094 d22, d23: ISO-8601 milliseconds on REST; Unix seconds only for the socket's login, whose preimage is fixed.
      const login = /^[1-9][0-9]{0,11}$/.test(intent.timestamp) && intent.method === "GET" && intent.requestPath === "/users/self/verify" && intent.body === "";
      if (intent.request.entity !== intent.venue ||
          !(intent.request.account === `connect:${intent.venue}` || new RegExp(`^${intent.venue}:[1-9][0-9]*$`).test(intent.request.account)) ||
          !(login || /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/.test(intent.timestamp)) || !intent.requestPath.startsWith("/"))
        throw new KeystoreError("unknown-source", "the key does not belong to this registration or account");
      const apiKey = this.apiKey(intent.keyId), parts = e.kind === "hmac" ? okxParts(e.key) : undefined;
      if (apiKey === undefined) throw new KeystoreError("unknown-source", "the API key is not available");
      if (parts === undefined) throw new KeystoreError("unknown-source", "this key kind cannot sign for OKX");
      const sign = createHmac("sha256", parts.secret).update(`${intent.timestamp}${intent.method}${intent.requestPath}${intent.body}`, "utf8").digest("base64");
      return Buffer.from(JSON.stringify({ "OK-ACCESS-KEY": apiKey, "OK-ACCESS-SIGN": sign, "OK-ACCESS-TIMESTAMP": intent.timestamp, "OK-ACCESS-PASSPHRASE": parts.passphrase.toString("utf8") }), "utf8");
    }
    default: {
      const unknown: never = intent; // every key venue's scheme is a case above; a later venue fails the typecheck here
      throw new KeystoreError("unknown-source", `this venue has no signing scheme in this version of goodcryptoX (${String((unknown as { venue?: unknown }).venue)})`);
    }
    }
  }

  /** A pasted RSA key stays sealed like one made here; only its public half may leave. */
  async putRsaKey(keyId: string, pem: Buffer): Promise<void> {
    const der = rsaPrivateKey(pem).export({ format: "der", type: "pkcs8" });
    try { await this.#mutateCex((cex) => {
      if (cex.has(keyId)) throw new KeystoreError("exists", "this key is already kept");
      cex.set(keyId, { kind: "rsa", key: Buffer.from(der) });
    }); } finally { der.fill(0); }
  }

  /** B6: only the wallet-bound decoded intent crosses the Ed25519 boundary. Returns base64 signed wire bytes. */
  signSolana(intent: SolanaSignIntent, ready?: () => boolean): Promise<Uint8Array> {
    return Promise.resolve().then(() => {
      if (this.#moved || this.#marking) throw new SignerRefused("moved", "this folder was exported");
      this.#unlocked();
      if (this.walletAddress(intent.keyId) !== intent.policy.owner) throw new KeystoreError("unknown-source", "The key belongs to another wallet");
      const e = this.#cex.get(intent.keyId);
      if (e?.kind !== "ed25519") throw new KeystoreError("unknown-source", "Re-import this wallet first");
      const raw = Buffer.from(intent.transaction, "base64");
      if (raw.toString("base64") !== intent.transaction) throw new KeystoreError("damaged", "Unreadable transaction");
      const decoded = decode(raw, intent.tables);
      authorizeFresh(decoded, intent.policy);
      if (ready?.() === false) throw new Error("SOL purchase signing stopped");
      const signature = signWith(null, decoded.message, createPrivateKey({ key: e.key, format: "der", type: "pkcs8" }));
      return Buffer.from(attach(decoded, raw, signature, decoded.signers.indexOf(intent.policy.owner)).toString("base64"));
    });
  }

  /** 0037 §3 d1, d2: an RSA-2048 key made here for `keyId`, durable before this resolves; only its public half (SPKI PEM) leaves. */
  async newRsaKey(keyId: string): Promise<string> {
    // Off the runtime's thread (judge Opus on B2, 7): every tick, gcx's own stops included, goes on while the key is made.
    const { privateKey } = await promisify(generateKeyPair)("rsa", { modulusLength: 2048 });
    const der = privateKey.export({ format: "der", type: "pkcs8" });
    await this.#mutateCex((cex) => {
      if (cex.has(keyId)) throw new KeystoreError("exists", `key ${keyId} exists`);
      cex.set(keyId, { kind: "rsa", key: der });
    });
    return this.publicKey(keyId) ?? "";
  }

  /** A secret the person pasted (a key Binance made: HMAC), kept under `keyId`, durable before this resolves. The caller zeroes `secret`. */
  async putHmacKey(keyId: string, secret: Buffer): Promise<void> {
    const key = Buffer.from(secret);
    await this.#mutateCex((cex) => {
      if (cex.has(keyId)) throw new KeystoreError("exists", `key ${keyId} exists`);
      cex.set(keyId, { kind: "hmac", key });
    });
  }

  /**
   * 0094 d23, §J: an OKX key's secret and passphrase, sealed together as one kind-1 (HMAC) entry, `u8 n ‖ secret ‖ passphrase`, under
   * `<entity>:<requestId>`: a build before OKX reads and keeps it (its decoder knows kind 1) and never signs with it (no case, and the
   * guard). Durable before this resolves; the caller zeroes both buffers.
   */
  async putOkxKey(keyId: string, secret: Buffer, passphrase: Buffer): Promise<void> {
    if (secret.length === 0 || secret.length > 255 || passphrase.length === 0) throw new KeystoreError("unknown-source", "an OKX secret is 1 to 255 bytes and its passphrase is not empty");
    const key = Buffer.concat([Buffer.from([secret.length]), secret, passphrase]);
    await this.#mutateCex((cex) => {
      if (cex.has(keyId)) throw new KeystoreError("exists", `key ${keyId} exists`);
      cex.set(keyId, { kind: "hmac", key });
    });
  }

  /** A standard Solana wallet (seed then public half), checked locally and kept as Ed25519 PKCS#8. The caller zeroes `wallet`. */
  async putWalletKey(keyId: string, wallet: Buffer): Promise<void> {
    this.#unlocked();
    if (wallet.length !== 64) throw new KeystoreError("damaged", "a wallet key must contain 64 bytes");
    const key = ed25519Der(wallet);
    if (key === null) throw new KeystoreError("damaged", "the wallet key's public half does not match its seed");
    try {
      await this.#mutateCex((cex) => {
        if (cex.has(keyId)) throw new KeystoreError("exists", `key ${keyId} exists`);
        cex.set(keyId, { kind: "ed25519", key });
      });
    } catch (e) {
      if (this.#cex.get(keyId)?.key !== key) key.fill(0);
      throw e;
    }
  }

  solanaCandidates(input: SolanaCandidateAsk): ReturnType<SolanaKeys["solanaCandidates"]> { return candidates(input); }
  solanaAddress(input: SolanaInput): string {
    const key = wallet(input);
    try { return base58.encode(key.subarray(32)); } finally { key.fill(0); }
  }
  walletAddress(keyId: string): string | undefined {
    this.#unlocked();
    if (this.#cexUnreadable !== null) throw new KeystoreError("damaged", "The key store could not be read.");
    const entry = this.#cex.get(keyId);
    if (entry?.kind !== "ed25519") return undefined;
    return base58.encode(createPublicKey(createPrivateKey({ key: entry.key, format: "der", type: "pkcs8" })).export({ format: "der", type: "spki" }).subarray(-32));
  }
  async putSolanaWallet(keyId: string, input: SolanaInput, address: string): Promise<void> {
    this.#unlocked();
    const key = wallet(input);
    try {
      if (base58.encode(key.subarray(32)) !== address) throw new KeystoreError("damaged", "The key belongs to another wallet.");
      const have = this.walletAddress(keyId);
      if (have !== undefined) {
        if (have !== address) throw new KeystoreError("damaged", "The key belongs to another wallet.");
        return;
      }
      await this.putWalletKey(keyId, key);
      if (this.walletAddress(keyId) !== address) throw new KeystoreError("damaged", "The wallet key could not be read back.");
    } finally { key.fill(0); }
  }
  /** Human disclosure only: the API checks session and fresh proof before calling. Never exports a phrase/tree. */
  exportSolanaWallet(keyId: string): ReturnType<SolanaKeys["exportSolanaWallet"]> {
    this.#unlocked();
    const entry = this.#cex.get(keyId);
    if (entry?.kind !== "ed25519") throw new KeystoreError("unknown-source", "Re-import this wallet first.");
    if (entry.key.length !== 48 || !entry.key.subarray(0, 16).equals(Buffer.from("302e020100300506032b657004220420", "hex"))) throw new KeystoreError("damaged", "The wallet key could not be read.");
    const publicKey = createPublicKey(createPrivateKey({ key: entry.key, format: "der", type: "pkcs8" })).export({ format: "der", type: "spki" }).subarray(-32);
    const raw = Buffer.concat([entry.key.subarray(16), publicKey]);
    try { return { privateKey: base58.encode(raw), json: [...raw] }; } finally { raw.fill(0); }
  }

  /** The RSA or Ed25519 public half as SPKI PEM; undefined for none or another kind. Refuses while locked. */
  publicKey(keyId: string): string | undefined {
    this.#unlocked();
    const e = this.#cex.get(keyId);
    if (e?.kind !== "rsa" && e?.kind !== "ed25519") return undefined;
    return createPublicKey(createPrivateKey({ key: e.key, format: "der", type: "pkcs8" })).export({ format: "pem", type: "spki" });
  }

  /** The second file's keys by id and kind (no key leaves). Refuses while locked. */
  cexKeys(): Array<{ id: string; kind: CexEntry["kind"] }> {
    this.#unlocked();
    return [...this.#cex].map(([id, e]) => ({ id, kind: e.kind }));
  }

  #diagnosticValues: { values: ReadonlySet<string>; endpoints: ReadonlyMap<string, number> } | undefined;

  #heldDiagnostics() {
    const values = new Set<string>();
    const endpoints = new Map<string, number>();
    const add = (value: string): void => {
      if (value === "") return;
      values.add(value);
      values.add(JSON.stringify(value).slice(1, -1));
      values.add(value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;"));
      try { values.add(encodeURIComponent(value)); } catch { /* A lone surrogate has no URL encoding. */ }
    };
    for (const [id, value] of Object.entries(this.#apiKeys ?? {})) {
      if (this.#cex.has(id) || /^(?:(?:binance|bybit|okx)(?:-us|-eu)?|kraken|coinbase):|^provider:(?:solana|stocks):[^:]+$/.test(id)) add(value);
    }
    const nodes = this.#apiKeys?.["nodes:solana"];
    if (nodes) try {
      const kept = JSON.parse(nodes) as { own?: { url: string }[] };
      for (const node of kept.own ?? []) {
        try {
          const parsed = nodeAddress(node.url);
          const url = "url" in parsed ? parsed.url : new URL(node.url);
          add(decodeURIComponent(url.username));
          add(decodeURIComponent(url.password));
          for (const [name, value] of url.searchParams) if (/^(?:api[-_]?key|key|token|auth)$/i.test(name)) add(value);
          add(heliusEndpointKey(node.url) ?? "");
          if (url.hostname.endsWith(".alchemy.com")) add(url.pathname.match(/^\/v2\/([^/]+)/)?.[1] ?? "");
          if ("url" in parsed) {
            const path = url.pathname.split("/").filter(Boolean);
            let hasNamedCredential = false;
            for (const [i, encoded] of path.entries()) {
              const named = /^(?:api[-_]?key|key|token|auth)$/i.test(path[i - 1] ?? "");
              if (!named && i !== path.length - 1) continue;
              let token: string;
              try { token = decodeURIComponent(encoded); } catch { continue; }
              // Only opaque final components are matched outside their configured endpoint.
              const candidate = /^[A-Za-z0-9._~+=-]+$/.test(token) && !/^v\d+$/i.test(token);
              const opaque = candidate && token.length >= 6 &&
                (/[A-Za-z]/.test(token) && /\d/.test(token) || token.length >= 16 && /[A-Z]/.test(token) && /[a-z]/.test(token));
              if (named || opaque) {
                add(token);
                add(encoded);
                hasNamedCredential ||= named;
              } else if (candidate && token.length < 6 && !(hasNamedCredential && token === "rpc")) {
                // A short final component is private in this endpoint, and can be ordinary text elsewhere.
                const endpoint = url.origin + url.pathname.replace(/\/+$/, "");
                endpoints.set(endpoint, endpoint.length - encoded.length);
              }
            }
          }
        } catch { /* An unreadable endpoint has no parsed credentials. */ }
      }
    } catch { /* The nodes setting has no readable endpoints. */ }
    for (const [id, entry] of this.#cex) {
      const venue = keyEntityOf(id);
      const okx = entry.kind === "hmac" && venue.startsWith("okx") ? okxParts(entry.key) : undefined;
      if (okx) { add(okx.secret.toString("utf8")); add(okx.passphrase.toString("utf8")); }
      else if (entry.kind === "hmac") add(entry.key.toString(venue === "kraken" ? "base64" : "utf8"));
      else {
        add(entry.key.toString("base64"));
        if (entry.kind === "ed25519") {
          const key = entry.key.subarray(-32);
          add(key.toString("hex"));
          add(base58.encode(key));
          // Solana key imports can spell out both halves of the pair.
          try {
            const pub = createPublicKey(createPrivateKey({ key: entry.key, format: "der", type: "pkcs8" })).export({ format: "der", type: "spki" }).subarray(-32);
            const raw = Buffer.concat([key, pub]);
            try { add(base58.encode(raw)); } finally { raw.fill(0); }
          } catch { /* A damaged entry has no readable public half. */ }
        }
      }
    }
    for (const entry of this.#entries.values()) {
      add(`0x${entry.key.toString("hex")}`);
      if (entry.pending !== null) add(`0x${entry.pending.toString("hex")}`);
    }
    for (const key of this.#unsigned.values()) add(`0x${key.toString("hex")}`);
    for (const entry of this.#coinbaseRecordsKept?.values() ?? []) { add(entry.keyName); add(entry.pem.replace(/-----[^-]+-----/g, "").trim()); }
    for (const value of this.#access.values()) { add(value.toString("base64url")); add(value.toString("base64")); add(value.toString("hex")); }
    return { values, endpoints };
  }

  /** Match complete spellings on every call. Only cued outside text is compared with pieces. */
  readonly maskDiagnostics = (text: string, refusal = false): string => {
    if (text === "") return text;
    if (refusal && (this.locked && keyFilesIn(this.#dir).length > 0 || !this.apiKeysReadable || this.#cexUnreadable !== null || this.#coinbaseUnreadable !== null)) return "";
    const { values, endpoints } = this.#diagnosticValues ??= this.#heldDiagnostics();
    const word = /[\p{L}\p{M}\p{N}_]/u;
    return text.split(/(<(?:key|ip|path|email|long|hex64|stripped|provider-key|account|id|url|query|text|n|secret)>)/g).map((chunk, index) => {
      if (index % 2 !== 0) return chunk;
      let covered: Uint8Array | undefined;
      const mark = (value: string, bounded: boolean, offset = 0): void => {
        for (let at = chunk.indexOf(value); at >= 0; at = chunk.indexOf(value, at + 1)) {
          const end = at + value.length;
          if (bounded && (word.test(chunk[at - 1] ?? "") || word.test(chunk[end] ?? ""))) continue;
          (covered ??= new Uint8Array(chunk.length)).fill(1, at + offset, end);
        }
      };
      for (const value of values) {
        mark(value, value.length < 6);
        if (!refusal || value.length <= 6) continue;
        for (let i = 0; i + 6 <= value.length; i++) mark(value.slice(i, i + 6), false);
      }
      for (const [endpoint, offset] of endpoints) mark(endpoint, true, offset);
      if (covered === undefined) return chunk;
      let out = "", start = 0;
      for (let i = 0; i < covered.length; i++) {
        if (covered[i] === 0) continue;
        out += chunk.slice(start, i) + "<key>";
        while (covered[i + 1] === 1) i++;
        start = i + 1;
      }
      return out + chunk.slice(start);
    }).join("");
  };

  /** The API key kept for `keyId`; a locked store answers it (0037 §3 d3: the futures streams open with it alone). */
  apiKey(keyId: string): string | undefined { return this.#apiKeys !== null && Object.hasOwn(this.#apiKeys, keyId) ? this.#apiKeys[keyId] : undefined; }
  /** Distinguish an unreadable service-key file from a successfully read empty one. */
  get apiKeysReadable(): boolean { return this.#apiKeys !== null; }

  /** The API key Binance showed for `keyId`, durable before this resolves (the add writes it before its journal row). */
  async setApiKey(keyId: string, apiKey: string): Promise<void> {
    await this.setApiKeys({ [keyId]: apiKey });
  }
  /** One atomic service-credential update, retaining every other account/provider entry. `expected`: written only while each of these entries
   *  still holds that value on the write chain ("" for none), so a write prepared for a key never lands after that key's removal. */
  async setApiKeys(entries: Readonly<Record<string, string>>, expected?: Readonly<Record<string, string>>): Promise<void> {
    await this.#chain(async () => {
      if (this.#moved) throw new SignerRefused("moved", "this data folder was exported; its key store changes nothing more");
      const current = this.#readableApiKeys();
      if (expected && Object.entries(expected).some(([id, value]) => (current[id] ?? "") !== value)) return;
      await this.#writeApiKeys(withIncidentEpochs(current, entries));
    });
  }

  /**
   * A key venue's key and its API key deleted, zeroed, durable before this resolves (0037 §8 d5, Replace API key, a failed check). The secret goes
   * last and alone: its entry is what a later pass finds the key by, so one that failed or was cut short is finished (0008 amendment 7).
   */
  async removeKey(keyId: string): Promise<void> {
    let gone: CexEntry | undefined;
    await this.#chain(async () => {
      this.#cexWritable();
      const { [keyId]: had, ...rest } = this.#readableApiKeys();
      if (had !== undefined) await this.#writeApiKeys(rest);
    });
    await this.#mutateCex((cex) => { gone = cex.get(keyId); return cex.delete(keyId); });
    gone?.key.fill(0);
  }

  /** The connect flow: a fresh agent key for a new source; only its address leaves. `waiting`: the last resort's, marked so in the same write. */
  async addAgent(sourceId: string, waiting = false): Promise<Address> {
    return this.#mutate((entries) => {
      if (entries.has(sourceId)) throw new KeystoreError("exists", `source ${sourceId} already has an agent; rotate it`);
      const key = newAgentKey();
      entries.set(sourceId, { key, pending: null, ...(waiting ? { waiting: true as const } : {}) });
      return agentAddress(key);
    });
  }
  /** The last resort's key still marked as not approved; false while locked. */
  waiting(sourceId: string): boolean { return this.#entries.get(sourceId)?.waiting === true; }
  /** The exchange lists it: the mark is off, durable before this resolves. */
  async approved(sourceId: string): Promise<void> { await this.#mutate((entries) => { delete entryIn(entries, sourceId).waiting; }); }

  /**
   * A new key, durable before the caller asks the master wallet to approve it; the current key keeps signing. With a key
   * already pending, that key's address is returned and nothing is created: the wallet may already have approved it.
   */
  async rotate(sourceId: string): Promise<Address> {
    return this.#mutate((entries) => {
      const entry = entryIn(entries, sourceId);
      entry.pending ??= newAgentKey();
      return agentAddress(entry.pending);
    });
  }

  /** ORDER 120: the keys a wallet is asked to approve and has not signed for yet, by source: in this process's memory only. */
  readonly #unsigned = new Map<string, Buffer>();
  /** The address a wallet is asked to approve: the pending key's, else one in memory only, the same until `keepUnsigned`. Refuses while locked. */
  unsigned(sourceId: string): Address {
    const key = this.#unlocked().get(sourceId)?.pending ?? this.#unsigned.get(sourceId) ?? newAgentKey();
    if (this.#entries.get(sourceId)?.pending !== key && !this.#unsigned.has(sourceId)) {
      this.#unsigned.set(sourceId, key);
      this.#diagnosticValues = undefined;
    }
    return agentAddress(key);
  }
  /** Its wallet signed: the key, durable before this resolves: the source's first one, or the pending one beside the key that signs. */
  async keepUnsigned(sourceId: string): Promise<void> {
    const key = this.#unsigned.get(sourceId);
    if (key === undefined) throw new KeystoreError("no-rotation", `source ${sourceId} has no key waiting for a signature`);
    try {
      await this.#mutate((entries) => { const entry = entries.get(sourceId); if (entry) entry.pending = key; else entries.set(sourceId, { key, pending: null }); });
    } finally {
      // Kept, also by a save that landed and then failed: the store's removal zeroes these bytes, so they are not offered to a wallet again.
      const kept = this.#entries.get(sourceId);
      if (kept?.key === key || kept?.pending === key) this.#unsigned.delete(sourceId);
    }
  }
  dropUnsigned(sourceId: string): void {
    this.#unsigned.get(sourceId)?.fill(0);
    if (this.#unsigned.delete(sourceId)) this.#diagnosticValues = undefined;
  }

  /** ORDER 120: a pending key no exchange approved, zeroed and gone, durable before this resolves; the current key signs on. */
  async dropPending(sourceId: string): Promise<void> {
    const gone = await this.#mutate((entries) => { const entry = entryIn(entries, sourceId), was = entry.pending; entry.pending = null; return was; });
    gone?.fill(0);
  }

  /** The pending key's address (`rotate`), null when none; refuses while locked. */
  pending(sourceId: string): Address | null {
    const p = this.#entry(sourceId).pending;
    return p === null ? null : agentAddress(p);
  }

  /**
   * The venue approved `approved`, which must be the pending key's address: it becomes the key, the old one is zeroed
   * and gone. A switch that landed is done, whatever failed after it: were it lost with the power, the old key is back with this one pending,
   * and the next listing switches again.
   */
  async confirmRotation(sourceId: string, approved: Address): Promise<Address> {
    let old: Buffer | undefined;
    try {
      await this.#mutate((entries) => {
        const entry = entryIn(entries, sourceId);
        if (!entry.pending) throw new KeystoreError("no-rotation", `source ${sourceId} has no pending key`);
        if (agentAddress(entry.pending) !== approved) throw new KeystoreError("no-rotation", `${approved} is not the pending key of source ${sourceId}`);
        old = entry.key;
        entry.key = entry.pending;
        entry.pending = null;
      });
    } catch (e) { if (old === undefined || this.#entries.get(sourceId)?.pending !== null) throw e; }
    old?.fill(0);
    return this.#address(sourceId);
  }

  /**
   * Its account was removed (0003b d12): the key, and a pending one, zeroed and gone from the file and the side file,
   * durable before this resolves. Called only after the wallet's revoke was asked (revoke before delete).
   */
  async removeAgent(sourceId: string): Promise<void> {
    const gone = await this.#mutate((entries) => {
      const entry = entryIn(entries, sourceId);
      entries.delete(sourceId);
      return entry;
    });
    gone.key.fill(0);
    gone.pending?.fill(0);
  }

  /**
   * An access key's value kept under its id (MH 3.1.1 item 25), durable before this resolves; the store keeps its own copy, so
   * the caller zeroes the bytes it gave. Refuses while locked, and a value that is not 32 bytes before anything is written.
   */
  async keepAccess(keyId: string, value: Buffer): Promise<void> {
    if (value.length !== ACCESS_BYTES) throw new KeystoreError("damaged", "an access key's value is 32 bytes");
    const copy = Buffer.from(value);
    await this.#mutate((_entries, access) => { access.set(keyId, copy); });
  }

  /** The key's value, a copy for one answer (the caller zeroes it); null when none is kept (a key made before this build). Refuses while locked. */
  access(keyId: string): Buffer | null {
    this.#unlocked();
    const v = this.#access.get(keyId);
    return v === undefined ? null : Buffer.from(v);
  }

  /** Whether the key's value is kept; null while locked: unknown, never "none". */
  hasAccess(keyId: string): boolean | null {
    return this.locked ? null : this.#access.has(keyId);
  }

  /** A revoked key's value zeroed and gone from the file, durable before this resolves; a key with none changes nothing. */
  async dropAccess(keyId: string): Promise<void> {
    const gone = await this.#mutate((_entries, access) => { const v = access.get(keyId); access.delete(keyId); return v; });
    gone?.fill(0);
  }

  /** The contents re-encrypted under the export passphrase, read back before they are given (0024 d8.1: `gcx export`'s key store part). Marks nothing. */
  exportSealed(exportPassphrase: Buffer): Promise<Buffer> {
    return this.#chain(async () => {
      const plaintext = encodeEntries(this.#unlocked(), this.#access);
      this.#exportedGeneration = { ...this.#generation };
      try {
        const sealer = await newSealer(exportPassphrase);
        const sealed = seal(sealer, plaintext);
        const back = reopen(sealer, sealed);
        const same = back.equals(plaintext);
        back.fill(0);
        if (!same) throw new KeystoreError("damaged", "the export did not read back");
        return sealed;
      } finally {
        plaintext.fill(0);
      }
    });
  }

  /** The second file's keys re-encrypted under the export passphrase, read back (0037 §10 d4); null when it holds none. Marks nothing. */
  exportCex(exportPassphrase: Buffer): Promise<Buffer | null> {
    return this.#chain(async () => {
      this.#unlocked();
      if (this.cexUnreadable !== null) throw new KeystoreError("cex-unreadable", "Cannot read the exchange key file. Restore a readable copy to export");
      this.#exportedGeneration.cex = this.#generation.cex;
      if (this.#cex.size === 0) return null;
      const plaintext = encodeCex(this.#cex);
      try {
        return seal(await newSealer(exportPassphrase), plaintext);
      } finally {
        plaintext.fill(0);
      }
    });
  }

  /** The plain API-key part is captured on the same write chain, including when absent. */
  exportApiKeys(): Promise<Buffer | null> {
    return this.#chain(async () => {
      this.#readableApiKeys();
      const bytes = await readFile(join(this.#dir, CEX_KEYS_FILE)).catch((e: unknown) => {
        if ((e as NodeJS.ErrnoException).code === "ENOENT") return null;
        throw new KeystoreError("cex-unreadable", "Cannot read the exchange key file. Restore a readable copy to export");
      });
      this.#exportedGeneration.apiKeys = this.#generation.apiKeys;
      return bytes;
    });
  }

  /**
   * The export is done (0024 d8.1 step 5): stop signing at the call, then on the write chain verify each captured part,
   * make the folder's one marker (`note` as its text) durable, give the export file its name (`name`, amendment 6 d5: until then
   * no computer can import it), then delete the key files and zero the keys in
   * memory (amendment 3 d1): the keys then exist only in the export file. A failed marker write leaves the folder
   * unmarked on disk with its keys: the runtime exits, and its next start runs as before. From the marker on the move has
   * happened, whatever fails: the answer is what is left for the next start (`resumeMoved`), null when nothing is.
   */
  markMoved(note: string, name: () => void | Promise<void> = () => undefined, stop?: AbortSignal): Promise<string | null> {
    this.#marking = true;
    this.#invalidateGateway();
    return this.#chain(async () => {
      await this.#checkCoinbaseFile();
      if (this.cexUnreadable !== null) throw new KeystoreError("cex-unreadable", "Restore a readable exchange key file before moving");
      if (this.#coinbasePlain === null && (this.#coinbaseUnreadable !== null || await exists(join(this.#dir, COINBASE_FILE)))) throw new KeystoreError("coinbase-unreadable", "Open a readable Coinbase key file before moving");
      // Compare each captured part, never a checkpoint advanced by a later part or credential write.
      if ((Object.keys(this.#exportedGeneration) as Array<keyof Generations>).some(part => this.#generation[part] !== this.#exportedGeneration[part])) throw new KeystoreError("damaged", "The keys changed during export; export this folder again");
      this.#moved = true;
      await writeDeciding(join(this.#dir, MOVED_FILE), Buffer.from(note, "utf8"), stop);
      let left: string | null = null;
      // The marker and deletion share the write chain; no key write can land between them. The keys go only once the file has its name.
      try { await name(); removeKeyFiles(this.#dir); } catch (e) { left = e instanceof Error ? e.message : String(e); }
      this.forget();
      return left;
    });
  }
  /** Every key held in memory, zeroed: the folder has moved, or this store only wrote an import's files. */
  forget(): void {
    for (const e of this.#entries.values()) { e.key.fill(0); e.pending?.fill(0); }
    for (const id of [...this.#unsigned.keys()]) this.dropUnsigned(id);
    for (const v of this.#access.values()) v.fill(0);
    for (const e of this.#cex.values()) e.key.fill(0);
    this.#coinbasePlain?.fill(0); this.#coinbasePlain = null; this.#coinbaseRecordsKept = null;
    this.#entries = new Map();
    this.#access = new Map();
    this.#cex = new Map();
    this.#apiKeys = {};
    this.#diagnosticValues = undefined;
  }

  /** Every key in an export's sealed parts. Each is opened before any is answered; one that does not open wipes those before it. */
  static async #openExported(sealed: Buffer, exportPassphrase: Buffer, sealedCex?: Buffer, sealedCoinbase?: Buffer): Promise<Exported> {
    const open = async <T>(part: Buffer, read: (plaintext: Buffer) => T): Promise<T> => {
      const { plaintext, sealer } = await unseal(part, exportPassphrase);
      try { return read(plaintext); } finally { plaintext.fill(0); sealer.key.fill(0); }
    };
    const exported: Exported = { ...await open(sealed, decodeEntries), cex: new Map(), coinbase: undefined, agents: [] };
    try {
      exported.agents = [...exported.entries].map(([sourceId, e]) => ({ sourceId, address: agentAddress(e.key) }));
      if (sealedCex !== undefined) exported.cex = await open(sealedCex, decodeCex);
      if (sealedCoinbase !== undefined) exported.coinbase = await open(sealedCoinbase, (b) => { readRecords(b); return Buffer.from(b); });
      return exported;
    } catch (e) { wipe(exported); throw e; }
  }
  /** Throws where `importFrom` could not open the same parts, with nothing written: asked before anything of this folder is moved. */
  static async checkExported(...parts: [sealed: Buffer, exportPassphrase: Buffer, sealedCex?: Buffer, sealedCoinbase?: Buffer]): Promise<void> {
    wipe(await KeyStore.#openExported(...parts));
  }

  /**
   * A new store in `dir` from `exportSealed`'s bytes: every key as it came, no hold (amendment 3 d2). A pending renewal key is
   * kept: it may be the one the venue lists now, and the new machine switches to it once a venue read lists it (`readAgents`).
   * What `dir` holds already (amendment 6 d2, d3): the file's own keys, all or a part of them (a cut import's), are written again whole;
   * any other key puts every key file aside first (`setAsideKeys`, `aside` its folder's name). Nothing is written before all of the
   * file's keys are read. `apiKeys`: the file's service keys, compared here and moved into place at the next start.
   */
  static async importFrom(dir: string, sealed: Buffer, exportPassphrase: Buffer, source: UnlockSource, sealedCex?: Buffer, sealedCoinbase?: Buffer, apiKeys?: Buffer): Promise<{ store: KeyStore; agents: ImportedAgent[]; aside: string | null }> {
    const exported = await KeyStore.#openExported(sealed, exportPassphrase, sealedCex, sealedCoinbase), { entries, access, cex, coinbase, agents } = exported;
    try {
      const aside = await KeyStore.#holdsOnly(dir, source, entries, cex, coinbase, apiKeys) ? null : setAsideKeys(dir, Date.now());
      const store = await KeyStore.#make(dir, source, entries, cex, access);
      if (coinbase !== undefined) {
        const sealer = store.#sealer;
        if (sealer === null) throw new SignerRefused("locked", "The key store is locked");
        try { await writeSealed(join(dir, COINBASE_FILE), sealer, Buffer.from(coinbase)); store.#coinbaseDisk = await readFile(join(dir, COINBASE_FILE)); store.#coinbasePlain?.fill(0); store.#coinbasePlain = Buffer.from(coinbase); store.#coinbaseRecordsKept = readRecords(coinbase); if (store.#coinbaseRecordsKept === null) store.#coinbaseUnreadable = "The Coinbase key file needs a newer goodcryptoX"; }
        finally { coinbase.fill(0); }
      }
      return { store, agents, aside };
    } catch (e) { wipe(exported); throw e; }
  }

  /**
   * Whether every key `dir` holds is byte for byte the imported file's of the same id, so writing the file's set over it loses none. A key file
   * this computer's secret does not open answers no; a secret that cannot be read throws. The values of access keys and of the home link
   * are not counted: an import runs only where no access key is, and the link makes its value again. Everything opened here is zeroed.
   */
  static async #holdsOnly(dir: string, source: UnlockSource, entries: ReadonlyMap<string, Entry>, cex: ReadonlyMap<string, CexEntry>, coinbase: Buffer | undefined, apiKeys: Buffer | undefined): Promise<boolean> {
    const service = apiKeysIn(await fileIn(dir, CEX_KEYS_FILE)), brought = apiKeysIn(apiKeys ?? null) ?? {};
    if (service === null || Object.entries(service).some(([id, value]) => value !== "" && brought[id] !== value)) return false;
    const files = new Map<string, Buffer>();
    for (const f of [KEYSTORE_FILE, CEX_FILE, COINBASE_FILE]) {
      const bytes = await fileIn(dir, f);
      if (bytes !== null) files.set(f, bytes);
    }
    if (files.size === 0) return true;
    const secret = await readSecret(source), opened: Buffer[] = [];
    const open = async (f: string): Promise<Buffer | null> => {
      const file = files.get(f);
      if (file === undefined) return null;
      const { plaintext, sealer } = await unseal(file, secret);
      sealer.key.fill(0);
      opened.push(plaintext);
      return plaintext;
    };
    try {
      const first = await open(KEYSTORE_FILE), second = await open(CEX_FILE), third = await open(COINBASE_FILE);
      const mine = first === null ? null : decodeEntries(first);
      opened.push(...[...mine?.entries.values() ?? []].flatMap((e) => e.pending === null ? [e.key] : [e.key, e.pending]), ...mine?.access.values() ?? []);
      const exchange = second === null ? new Map<string, CexEntry>() : decodeCex(second);
      opened.push(...[...exchange.values()].map((e) => e.key));
      return [...mine?.entries ?? []].every(([id, e]) => { const f = entries.get(id); return f !== undefined && same(e.key, f.key) && (e.pending === null || (f.pending !== null && same(e.pending, f.pending))); })
        && [...exchange].every(([id, e]) => { const f = cex.get(id); return f?.kind === e.kind && same(e.key, f.key); })
        && (third === null || (coinbase !== undefined && same(third, coinbase)));
    } catch (e) {
      if (e instanceof KeystoreError) return false;
      throw e;
    } finally {
      secret.fill(0);
      for (const b of opened) b.fill(0);
    }
  }

  #unlocked(): Map<string, Entry> {
    if (this.#sealer === null) throw new SignerRefused("locked", "the key store is locked");
    return this.#entries;
  }

  #entry(sourceId: string): Entry {
    return entryIn(this.#unlocked(), sourceId);
  }

  /**
   * Durable before visible: `change` edits a copy of the entries, the copy is written, and only then does it replace
   * the entries in memory. A failed write leaves memory equal to the disk: a step that fails once the new file has its name still
   * throws, and the entries are the new ones. Changes run one at a time, in call order, so
   * two writes never share the temp file and each change starts from the one before it.
   */
  #mutate<T>(change: (entries: Map<string, Entry>, access: Map<string, Buffer>) => T): Promise<T> {
    return this.#chain(() => this.#apply(change));
  }

  /** One write at a time, in call order, on the store's one chain (the first file, the second, the side files). */
  #chain<T>(f: () => Promise<T>): Promise<T> {
    const run = this.#queue.then(() => {
      if (this.#moved) throw new SignerRefused("moved", "this data folder was exported; its key store changes nothing more");
      return f();
    });
    this.#queue = run.catch(() => undefined);
    return run;
  }

  /**
   * The second file's change, durable before visible (the first file's recipe): a copy changed, sealed, written atomically and
   * read back, then it replaces the keys in memory. A file this build could not read (`#cexSealer` null) is never rewritten.
   */
  #mutateCex(change: ((cex: Map<string, CexEntry>) => void) | ((cex: Map<string, CexEntry>) => boolean)): Promise<void> {
    return this.#chain(async () => {
      const sealer = this.#cexWritable(), next = new Map(this.#cex);
      if (change(next) === false) return;
      await writeSealed(join(this.#dir, CEX_FILE), sealer, encodeCex(next), () => {
        this.#generation.cex++;
        this.#cex = next;
        this.#diagnosticValues = undefined;
      });
    });
  }

  /** The second file's sealer; refuses while the folder is moved, the store is locked, or either of the exchange keys' files could not be read. */
  #cexWritable(): Sealer {
    if (this.#moved) throw new SignerRefused("moved", "this data folder was exported; its key store changes nothing more");
    this.#unlocked();
    this.#readableApiKeys();
    if (this.#cexSealer === null) throw new KeystoreError("damaged", `the second key file (${CEX_FILE}) could not be read, so it is not written over`);
    return this.#cexSealer;
  }

  async #writeApiKeys(next: Record<string, string>): Promise<void> {
    this.#readableApiKeys();
    await writeAtomic(join(this.#dir, CEX_KEYS_FILE), Buffer.from(`${JSON.stringify(next, null, 2)}\n`, "utf8"), undefined, () => {
      this.#generation.apiKeys++;
      this.#apiKeys = next;
      this.#diagnosticValues = undefined;
    });
  }

  #readableApiKeys(): Record<string, string> {
    if (this.#apiKeys === null) throw new KeystoreError("damaged", `the second key file (${CEX_KEYS_FILE}) could not be read, so it is not written over`);
    return this.#apiKeys;
  }

  async #apply<T>(change: (entries: Map<string, Entry>, access: Map<string, Buffer>) => T): Promise<T> {
    if (this.#moved) throw new SignerRefused("moved", "this data folder was exported; its key store changes nothing more");
    const next = new Map([...this.#unlocked()].map(([id, e]) => [id, { ...e }]));
    const nextAccess = new Map(this.#access);
    const result = change(next, nextAccess);
    try { await this.#write(next, nextAccess); } finally { if (this.#entries === next) await this.#writeAddresses(); }
    return result;
  }

  /** The first file, written; `entries` and `access` are the store's own once it landed. */
  async #write(entries: Map<string, Entry>, access: Map<string, Buffer>): Promise<void> {
    const sealer = this.#sealer;
    if (sealer === null) throw new SignerRefused("locked", "the key store is locked");
    const plaintext = encodeEntries(entries, access);
    try {
      await writeAtomic(join(this.#dir, KEYSTORE_FILE), seal(sealer, plaintext), (written) => {
        const back = reopen(sealer, written);
        const same = back.equals(plaintext);
        back.fill(0);
        if (!same) throw new KeystoreError("damaged", "the new key store file did not read back; the previous one is kept");
      }, () => {
        this.#generation.agents++;
        this.#entries = entries;
        this.#access = access;
        this.#diagnosticValues = undefined;
      });
    } finally {
      plaintext.fill(0);
    }
  }

  /** Never throws: the side file is derived from the keys, so a failed write raises `addressesStale` for an alert. A moved folder writes none (amendment 3 d1). */
  async #writeAddresses(): Promise<void> {
    if (this.#moved) return;
    this.#addresses = Object.fromEntries([...this.#entries].map(([id, e]) => [id, agentAddress(e.key)]));
    try {
      await writeAtomic(join(this.#dir, ADDRESSES_FILE), Buffer.from(`${JSON.stringify(this.#addresses, null, 2)}\n`, "utf8"));
      this.#addressesStale = false;
    } catch {
      this.#addressesStale = true;
    }
  }
}
