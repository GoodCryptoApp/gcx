/**
 * The only part of the key store the engine and the rest of the runtime may import (0008 §7.4, ruling 5): an agent
 * address, and signed bytes for an intent. No key ever crosses this line. In v1 the signer is a module in the one process;
 * a separate OS user later sits behind this same interface. The import boundary is a lint rule (eslint.config.js),
 * pinned by tests/runtime/keystore/boundary.test.ts.
 */

export type Address = `0x${string}`;

/** One Hyperliquid L1 action to sign, built by its wire (src/venues/hyperliquid), with the nonce and deadline journaled with it. */
export interface HlSignIntent {
  venue?: "hyperliquid";
  action: { type: string };
  nonce: number;
  expiresAfter: number;
  isTestnet: boolean;
}
/**
 * A key venue's request to sign (0037 §3 d2, §10 d1): its query bytes, signed with the account's own key of its kind (HMAC,
 * RSA or Ed25519; the key store's second file, keystore.cex.enc). Declared by the seam; the build that adds the venue signs it.
 */
export interface KeySignIntent {
  /** The Binance connector's entity (0037 amendment 7 d3): Binance or Binance.US, each signing with its own keys. */
  venue: "binance" | "binance-us";
  /** The key's id in the key store's second file. */
  keyId: string;
  /** The request's query, exactly as it is sent. */
  query: string;
  /** Routing and account binding carried beside the query; never part of the signature or a secret. */
  request?: { endpoint: string; account: string };
}
/** Bybit's API-key-containing preimage is assembled only inside the store. Never journal it. */
export interface BybitSignIntent {
  venue: "bybit" | "bybit-eu";
  keyId: string;
  timestamp: number;
  recvWindow: number;
  payload: string;
  request: { entity: "bybit" | "bybit-eu"; account: string;
    /** Routing is outside the signed payload. Absent for BY2's connection reads. GET `/realtime` with an empty payload is the private socket's auth: `timestamp` is its expiry. */
    method?: "GET" | "POST"; path?: string; category?: string; symbol?: string; positionIdx?: 0 | 1 | 2;
    orderFilter?: string; orderLinkId?: string; broker?: string;
  };
}
export type CexSignIntent = KeySignIntent | BybitSignIntent;
/** What the signer signs: a union by venue behind the one boundary (0008 §7.4). */
export interface CoinbaseCredential { keyName: string; pem: string }
/** JWTs are ephemeral: only these unsigned inputs may leave a caller's evidence boundary. */
export type CoinbaseSignIntent = { venue: "coinbase"; keyId: string; at: number } & (
  | {
    transport: "rest"; method: "GET" | "POST" | "PUT" | "DELETE"; url: string;
    /** 0046 D13: a write's account binding and exact JSON body, carried beside the token; never part of the signature. */
    request?: { account: string; body: string; order?: import("../../venues/wire.js").SendRequest["order"]; execution?: import("../../venues/wire.js").SendRequest["execution"]; pricing?: { from: "book"; reserve?: string } };
  }
  | { transport: "gateway-request"; account: string; body: string; evidence: import("../../venues/wire.js").SendRequest }
  | { transport: "ws" }
  | { transport: "gateway-auth"; method: "POST"; url: "https://drb.coinbase.com/api/v2"; account: string; grant: "coinbase_cdp" }
);
/** Bound to the same sealed CB2 record. Invalidation clears ephemeral authority synchronously. */
export interface CoinbaseGatewayAuthority {
  readonly keyId: string;
  readonly account: string;
  generation(): number;
  available(): boolean;
  onInvalidate(f: () => void): () => void;
  sign(intent: CoinbaseSignIntent): Promise<Uint8Array>;
}
export interface SolanaSignIntent {
  venue: "solana"; keyId: string; transaction: string;
  tables?: import("../../venues/solana/transaction.js").Tables;
  policy: import("../../venues/solana/transaction.js").Policy;
}
export type SignIntent = HlSignIntent | CexSignIntent | CoinbaseSignIntent | SolanaSignIntent;

/** One source's agent. `sign` returns the `/exchange` request body as UTF-8 JSON bytes, journaled and re-sent as is. */
export interface Signer<A extends string = Address> {
  /** The agent address. Public: a locked store answers it from a plain side file. */
  address(): A;
  sign(intent: SignIntent, ready?: () => boolean): Promise<Uint8Array>;
}

/** `locked`: no unlock source has opened the store yet. `moved`: this folder was exported and never signs again by itself. */
export class SignerRefused extends Error {
  constructor(readonly code: "locked" | "moved", message: string) {
    super(message);
    this.name = "SignerRefused";
  }
}
