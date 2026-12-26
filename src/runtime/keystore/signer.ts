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
/**
 * 0095 §D: a Kraken spot REST request (https://docs.kraken.com/api/docs/guides/spot-rest-auth): the path and the exact form body,
 * which starts with the nonce it is signed with. The store returns the `API-Sign` header's base64.
 */
export interface KrakenSignIntent {
  venue: "kraken";
  keyId: string;
  path: string;
  nonce: number;
  body: string;
  request: { account: string };
}
/**
 * 0095 d11, §K: an order frame for a Kraken account's private socket (`add_order`, `cancel_order`, `batch_cancel`). It carries the
 * socket's token, which the port adds as it leaves, and no signature: the store uses no secret and returns the frame as it is.
 */
export interface KrakenFrameIntent {
  venue: "kraken";
  keyId: string;
  frame: string;
  request: { account: string };
}
/**
 * 0094 d22, d23: an OKX request to sign. The store builds `timestamp + method + requestPath + body`, signs it with the key's secret
 * (HMAC-SHA256, Base64) and answers the four `OK-ACCESS-*` headers as UTF-8 JSON: the key, the signature, the timestamp and the
 * passphrase kept with the secret ([G] "REST Authentication"). The private socket's login is the same with `GET`, `/users/self/verify`,
 * no body and its timestamp in seconds ([G] "WebSocket Login"). Never journal the answer.
 */
export interface OkxSignIntent {
  venue: "okx" | "okx-eu" | "okx-us";
  keyId: string;
  /** REST: ISO-8601 with milliseconds (`2020-12-08T09:08:57.715Z`); the socket login: Unix seconds. */
  timestamp: string;
  method: "GET" | "POST";
  /** The path with its query, exactly as sent (`/api/v5/account/balance?ccy=BTC`). */
  requestPath: string;
  body: string;
  /** The registration and account the request is for: the account id (`okx:<uid>`) or `connect:<entity>` before it is known. */
  request: { entity: "okx" | "okx-eu" | "okx-us"; account: string; /** OKX's own close of a whole position, whose body names neither side nor size: what was asked, for the journal's row. */ order?: import("../../venues/wire.js").SendRequest["order"] };
}
export type CexSignIntent = KeySignIntent | BybitSignIntent | KrakenSignIntent | KrakenFrameIntent | OkxSignIntent;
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
/** The store supplies the agent address and issues the nonce after admission, across both products. */
export interface AsterSignIntent {
  venue: "asterdex";
  /** The account's owner: a 0x address or a Solana key. */
  user: string;
  isTestnet: boolean;
  serverNowMs: number;
  nonceWindow?: number;
  params: Readonly<Record<string, string>>;
}
/** Lighter L2 write intent carried between `LighterWire` and `LighterPort.exchange` (0103 §2.5). */
export interface LighterSignIntent {
  venue: "lighter";
  deployment: "core" | "core-testnet";
  accountIndex: string;
  action:
    | {
        type: "createOrder";
        orderId: string;
        attempt: number;
        /** Original engine Id16 hex cloid bound bidirectionally to `clientOrderIndex`. */
        clientId?: `0x${string}`;
        clientOrderIndex: string;
        instrumentId: string;
        marketIndex: number;
        sizeDecimals: number;
        priceDecimals?: number;
        side: "buy" | "sell";
        orderType: "market" | "limit" | "stop";
        size: string;
        price: string;
        trigger?: string;
        reduceOnly: boolean;
        postOnly: boolean;
        builderFeePct?: string;
        /** Worst-case reserve notional USD (matching `send.ts` bid-based sell notional) so restart hold reconstruction never understates initial holds. */
        reserveNotionalUsd?: string;
      }
    | {
        type: "cancelOrder";
        clientId?: `0x${string}`;
        clientOrderIndex?: string;
        /** Venue orderIndex/OID when cancelling by exchange order id (NEVER overwrites clientOrderIndex!). */
        orderIndex?: string;
        instrumentId: string;
        marketIndex: number;
      }
    | {
        type: "cancelBatch";
        targets: readonly { clientId?: `0x${string}`; clientOrderIndex?: string; orderIndex?: string; instrumentId: string; marketIndex: number }[];
      }
    | {
        type: "updateLeverage";
        instrumentId: string;
        marketIndex: number;
        leverage: number;
        marginMode: "cross" | "isolated";
      };
  nonce: number;
  expiresAfter: number;
}
export type SignIntent = HlSignIntent | AsterSignIntent | CexSignIntent | CoinbaseSignIntent | SolanaSignIntent | LighterSignIntent;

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
