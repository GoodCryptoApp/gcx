/** Local wallet decoding and derivation. Secrets stay behind the key-store boundary. */
import { createHmac, createPrivateKey, createPublicKey, sign, verify } from "node:crypto";
import { base58 } from "@scure/base";
import { HDKey } from "@scure/bip32";
import { mnemonicToSeedSync } from "@scure/bip39";
import { KeystoreError } from "./format.js";
import { solanaKeyBytes, SOLANA_SECRET_TEXT } from "../../shared/key-kinds.js";
import { readSolanaWalletSecret } from "../solana-secret.js";
import type { SolanaCandidateAsk, SolanaCandidates, SolanaFamily, SolanaInput, SolanaPhrase } from "../accounts.js";

const bad = (text: string = SOLANA_SECRET_TEXT.invalidKey): never => { throw new KeystoreError("damaged", text); };
const index = (n: number): void => { if (!Number.isInteger(n) || n < 0 || n > 0x7fffffff) bad(); };
const challenge = Buffer.from("goodcryptoX:Solana:wallet-import:v1");


export function phraseSeed(phrase: string, passphrase: string): Buffer {
  const read = readSolanaWalletSecret(phrase, "recovery-phrase");
  if (read.kind === "refused") return bad(read.text);
  const bytes = mnemonicToSeedSync(read.text, passphrase);
  try { return Buffer.from(bytes); } finally { bytes.fill(0); }
}

/** SLIP0010 Ed25519: every path component is hardened; no secp256k1 arithmetic here. */
export function slip10(seed: Buffer, path: readonly number[]): Buffer {
  let bytes = createHmac("sha512", "ed25519 seed").update(seed).digest();
  try {
    for (const n of path) {
      index(n);
      const data = Buffer.alloc(37); bytes.copy(data, 1, 0, 32); data.writeUInt32BE(n + 0x80000000, 33);
      try {
        const next = createHmac("sha512", bytes.subarray(32)).update(data).digest();
        bytes.fill(0); bytes = next;
      } finally { data.fill(0); }
    }
    return Buffer.from(bytes.subarray(0, 32));
  } finally { bytes.fill(0); }
}

function fromSeed(seed: Buffer): Buffer {
  const der = Buffer.concat([Buffer.from("302e020100300506032b657004220420", "hex"), seed]);
  try {
    const key = createPrivateKey({ key: der, format: "der", type: "pkcs8" });
    const pub = createPublicKey(key);
    if (!verify(null, challenge, pub, sign(null, challenge, key))) bad();
    return Buffer.concat([seed, pub.export({ format: "der", type: "spki" }).subarray(-32)]);
  } finally { der.fill(0); }
}

function pathOf(input: SolanaPhrase): string {
  index(input.accountNumber);
  const i = String(input.accountNumber);
  switch (input.family) {
    case "standard": return `m/44'/501'/${i}'/0'`;
    case "short": return `m/44'/501'/${i}'`;
    case "deprecated": return `m/501'/${i}'/0/0`;
    // Census 2026-12-11: Exodus (m/44'/501'/0'/0/0, its support article 1795, keychain "BIP32 + nacl", @exodus/solana-lib key-identifier: default BIP32
    // with accountIndex, chainIndex 0, addressIndex 0) and Magic Eden (m/44'/501'/X'/0/0, "Bip32").
    case "bip32": return `m/44'/501'/${i}'/0/0`;
    // Ledger Live's first Solana account ("solanaMain", ledger-live derivation.ts), and Phantom's "root-level Ledger path": no account number.
    case "root": return "m/44'/501'";
    default: return bad();
  }
}

function derived(seed: Buffer, input: SolanaPhrase): Buffer {
  const path = pathOf(input);
  let secret: Buffer;
  if (input.family === "deprecated" || input.family === "bip32") {
    let node = HDKey.fromMasterSeed(seed);
    try {
      // Old Sollet, Exodus, Magic Eden: BIP32 over secp256k1, then the child scalar's 32 bytes as the Ed25519 seed.
      for (const part of path.split("/").slice(1)) {
        const next = node.deriveChild(Number(part.replace("'", "")) + (part.endsWith("'") ? 0x80000000 : 0));
        node.wipePrivateData(); node = next;
      }
      if (node.privateKey === null) return bad();
      secret = Buffer.from(node.privateKey);
    } finally { node.wipePrivateData(); }
  } else secret = slip10(seed, input.family === "standard" ? [44, 501, input.accountNumber, 0] : input.family === "short" ? [44, 501, input.accountNumber] : [44, 501]);
  try { return fromSeed(secret); } finally { secret.fill(0); }
}

export function wallet(input: SolanaInput): Buffer {
  if ("privateKey" in input) {
    const read = readSolanaWalletSecret(input.privateKey, "private-key");
    if (read.kind === "refused") return bad();
    const bytes = solanaKeyBytes(read.text);
    if (bytes === null) return bad();
    const raw = Buffer.from(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    try {
      const checked = fromSeed(raw.subarray(0, 32));
      try { if (!checked.equals(raw)) return bad(); } finally { checked.fill(0); }
      return Buffer.from(raw);
    } catch { return bad(); } finally { raw.fill(0); }
  }
  const seed = phraseSeed(input.phrase, input.passphrase ?? "");
  try { return derived(seed, input); } finally { seed.fill(0); }
}

/** The formats a phrase is read in when none is named, the one Phantom, Solflare and MetaMask use first (build5-phrase-formats: Trust Wallet's is "short";
 *  the census of 2026-12-11 added "bip32" and "root"). */
const FAMILIES: readonly SolanaFamily[] = ["standard", "short", "deprecated", "bip32", "root"];

/** Five account numbers from `accountNumber`, of the format named or of every format (each in turn), from one seed; the root has no account number and is
 *  one address, on the page that starts at 0. */
export function candidates(input: SolanaCandidateAsk): SolanaCandidates {
  const seed = phraseSeed(input.phrase, input.passphrase ?? ""), found: SolanaCandidates["candidates"] = [];
  try {
    index(input.accountNumber);
    for (const family of input.family === undefined ? FAMILIES : [input.family])
      for (let i = input.accountNumber; i < input.accountNumber + (family !== "root" ? 5 : input.accountNumber === 0 ? 1 : 0) && i <= 0x7fffffff; i++) {
        const choice = { ...input, family, accountNumber: i }, key = derived(seed, choice);
        try {
          const address = base58.encode(key.subarray(32));
          if (!found.some(c => c.address === address)) found.push({ address, family, accountNumber: i, path: pathOf(choice), expected: address === input.expectedAddress });
        } finally { key.fill(0); }
      }
    return { candidates: found, nextAccountNumber: Math.min(input.accountNumber + 5, 0x80000000) };
  } finally { seed.fill(0); }
}
