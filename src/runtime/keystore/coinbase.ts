/** 0046 D8: the extra file's versioned records. Unknown records are carry-only, never re-encoded. */
import { createHash, createPrivateKey, createPublicKey, randomBytes, sign } from "node:crypto";
import { KeystoreError } from "./format.js";
import type { CoinbaseCredential, CoinbaseSignIntent } from "./signer.js";
import { walletHistoryPath } from "../../shared/coinbase-auth.js";
import { coinbaseKey } from "../../venues/coinbase/connect.js";
export { keyNameValid } from "../../shared/coinbase-auth.js";
/** The pasted key, checked and kept in its record's form: an ECDSA PEM as pasted, an Ed25519 key as PKCS#8 PEM (0046 C2). */
export function credential(input: CoinbaseCredential): CoinbaseCredential & { kind: RecordV1["kind"] } {
  if (!input.keyName.trim()) throw new KeystoreError("damaged", "Copy the complete API key name from Coinbase");
  const key = coinbaseKey(input.pem);
  if (key === null) throw new KeystoreError("damaged", "Copy the complete private key from Coinbase");
  return { keyName: input.keyName, pem: key.pem, kind: key.kind };
}
/** `kind` is the key's algorithm, ES256 (ECDSA P-256) or Ed25519; it always agrees with the key in `pem`. Added 2026-12-15: ed25519. */
export interface RecordV1 { version: 1; kind: "es256" | "ed25519"; keyName: string; pem: string }
export function readRecords(plain: Buffer): Map<string, RecordV1> | null {
  let root: unknown;
  try { root = JSON.parse(plain.toString("utf8")); } catch { throw new KeystoreError("damaged", "The Coinbase key file is damaged"); }
  if (typeof root !== "object" || root === null || !("version" in root) || !("records" in root)) throw new KeystoreError("damaged", "The Coinbase key file is damaged");
  if (root.version !== 1 || Object.keys(root).some(k => k !== "version" && k !== "records")) return null;
  if (typeof root.records !== "object" || root.records === null || Array.isArray(root.records)) throw new KeystoreError("damaged", "The Coinbase key file is damaged");
  const out = new Map<string, RecordV1>();
  for (const [id, value] of Object.entries(root.records as Record<string, unknown>)) {
    if (typeof value !== "object" || value === null || !("version" in value) || !("kind" in value)) throw new KeystoreError("damaged", "The Coinbase key file is damaged");
    if (value.version !== 1 || (value.kind !== "es256" && value.kind !== "ed25519")) return null; // OAuth reserved for CB6, never written here.
    if (!("keyName" in value) || typeof value.keyName !== "string" || !("pem" in value) || typeof value.pem !== "string") throw new KeystoreError("damaged", "The Coinbase key file is damaged");
    if (Object.keys(value).some(k => !["version", "kind", "keyName", "pem"].includes(k))) return null;
    const checked = credential({ keyName: value.keyName, pem: value.pem });
    if (checked.kind !== value.kind) throw new KeystoreError("damaged", "The Coinbase key file is damaged");
    out.set(id, { version: 1, ...checked });
  }
  return out;
}
export const encodeRecords = (records: ReadonlyMap<string, RecordV1>): Buffer => Buffer.from(JSON.stringify({ version: 1, records: Object.fromEntries(records) }));
/** Stable equality of the credential, never the key name or its private bytes in the journal. */
export function fingerprint(c: CoinbaseCredential): string {
  const publicDer = createPublicKey(createPrivateKey(c.pem)).export({ format: "der", type: "spki" });
  return createHash("sha256").update(c.keyName).update("\0").update(publicDer).digest("hex");
}
export function jwt(c: CoinbaseCredential, intent: CoinbaseSignIntent): Uint8Array {
  if (intent.transport === "gateway-request") throw new KeystoreError("damaged", "The Coinbase request needs its bound authority");
  const seconds = Math.floor(intent.at / 1000);
  if (!Number.isSafeInteger(seconds) || seconds < 0) throw new KeystoreError("damaged", "The signing time is invalid");
  let uri: string | undefined;
  if (intent.transport === "gateway-auth") {
    if (intent.method !== "POST" || intent.url !== "https://drb.coinbase.com/api/v2" || intent.grant !== "coinbase_cdp" || !/^[A-Za-z0-9:_-]+$/.test(intent.account)) throw new KeystoreError("damaged", "The Coinbase request has the wrong service");
    // CG1 assumption: CDP REST URI rule applied to the documented JSON-RPC POST host/path; no invented aud claim.
    uri = "POST drb.coinbase.com/api/v2";
  }
  if (intent.transport === "rest") {
    const u = new URL(intent.url);
    const brokerage = u.pathname.startsWith("/api/v3/brokerage/") && ["GET", "POST", "DELETE", "PUT"].includes(intent.method);
    const walletHistory = intent.method === "GET" && !u.search && walletHistoryPath(u.pathname);
    if (u.origin !== "https://api.coinbase.com" || (!brokerage && !walletHistory) || u.username || u.password || u.hash) throw new KeystoreError("damaged", "The Coinbase request has the wrong service");
    uri = `${intent.method} ${u.host}${u.pathname}`;
  }
  // The key's own algorithm (0046 C2): an Ed25519 key signs EdDSA with the same header fields and claims (coinbase-advanced-py 1.8.3 jwt_generator).
  const key = createPrivateKey(c.pem), ed = key.asymmetricKeyType === "ed25519";
  const b64 = (v: unknown) => Buffer.from(JSON.stringify(v)).toString("base64url");
  const head = b64({ alg: ed ? "EdDSA" : "ES256", typ: "JWT", kid: c.keyName, nonce: randomBytes(16).toString("hex") });
  const body = b64({ iss: "cdp", sub: c.keyName, nbf: seconds, exp: seconds + 120, ...(uri === undefined ? {} : { uri }) });
  const unsigned = `${head}.${body}`;
  const signature = ed ? sign(null, Buffer.from(unsigned), key) : sign("sha256", Buffer.from(unsigned), { key, dsaEncoding: "ieee-p1363" });
  return Buffer.from(`${unsigned}.${signature.toString("base64url")}`);
}
