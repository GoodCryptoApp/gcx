# Coins and coin lists

`GET /api/v1/coins?venue=solana` (read scope) defaults to Trending. `list` accepts
`holdings`, `top`, `trending`, `organic`, `gainers` (Top gainers), `meme`,
`stocks`, `bluechips`, `stable` and `lst` (Staked SOL). `top`, `meme`, `stocks`, `gainers` and `lst`
are cut from Jupiter's verified coins, read at most once an hour and kept on disk, 100 each: the coins people
trade (`organicScore` above 0) first, then by market cap (`top` starts with SOL) or, for the gainers,
by 24h change (risen, highest first). `organic` is Jupiter's top organic score of 24 hours,
read at most once an hour.
New is not served yet. A venue without a coin reader answers 404.

`q` searches names, tickers or mint addresses. It accepts at most 64 Unicode
characters, without control, format or line-separator characters. The coins the
runtime knows answer from memory; for two characters or more one Jupiter search
adds the coins they lack, unverified ones included, under Jupiter's verified
coins; at most 150 rows. `local=1` searches the coins the runtime knows only, with
no provider request; `prices=1` re-prices a search's first 100 rows when their
figures are over 30 seconds old. With `sourceId`, matching held coins come first,
with their amounts, followed by other matches without duplicates. With
`list=holdings`, `sourceId` is required and `q` searches **only held coins**, with
no provider request. This is the Sell selector's door. With no wallet the page's
Sell selector asks without `list=holdings`, so it receives every coin as Buy does.

The MCP tool is `coins`, **Read coin lists**. Its answer is `{rows, state, at}`.
`state` is `live` (possibly empty), `stale` (retained rows), `error` (no list),
`not-mint` (the pasted address is not a coin), or `read-failed` (the address could
not be checked). `at` is a Unix millisecond string, or null before a successful
read. Retry reads again; no raw provider error is served.

Pass `lines=24h` for the display series. An opt-in read shares the panel’s
hourly batch and per-coin cache, and waits for its lines up to about a minute,
then answers without them; the first read of a day takes about 15 seconds, with or without a CoinGecko key. A missing line leaves the field absent and the
list’s figures available.

Each row has:

| Field | Meaning |
|---|---|
| `id`, `mint` | Coin id (`solana:mainnet:<mint>`) and 32-byte base58 mint |
| `symbol`, `name` | Ticker, at most 16 characters; name, at most 64; controls, format characters and line separators stripped |
| `icon` | HTTPS URL without credentials, at most 2048 characters, or null |
| `usdPrice` | USD per coin, decimal string or null |
| `change24h` | 24-hour price change in **percent**, decimal string or null |
| `line24h` | With `lines=24h`, 12 to 24 hourly USD decimal strings, oldest first, each at most 72 characters. Absent without valid history. |
| `organicScore` | Jupiter's organic score, 0 to 100 (genuine trading activity), decimal string; absent when not stated |
| `token2022` | `true` when the coin is on the Token-2022 token program (Tokens v2's `tokenProgram`); absent for the classic program or when not stated |
| `honeypot` | `true` when Jupiter's record marks the coin suspicious (Tokens v2's `audit.isSus`): it might be a honeypot; absent otherwise |
| `liquidity` | Liquidity in USD, decimal string or null |
| `marketCap` | Market cap in USD, decimal string or null: the price times every coin that exists (Jupiter's `fdv`; its total supply is the mint's supply on the chain), the figure an order set by market cap fires on and Top and Meme sort by; the circulating figure when no total is stated |
| `marketCapCirculating` | Market cap in USD from the coins in circulation (Jupiter's `mcap`, else circulating supply × price), decimal string or null |
| `volume24h` | 24-hour buy plus sell volume in USD, decimal string or null |
| `verified`, `tags` | Provider's verification boolean and bounded tags; names never establish identity |
| `at` | This row's display receipt time, Unix millisecond string or null |
| `unknown` | True only when the name is unknown; empty name/ticker stay empty so the panel translates its label |
| `amount`, `valueUsd` | Holdings' units and USD value, decimal strings or null |
| `balanceState`, `balanceAt` | Holdings' availability (`live`, `stale`, `unavailable`) and balance receipt time |

A failed Holdings lookup retains the known identity, balance and price and marks
the response stale. With a previous display record, the row keeps the wallet's
balance state and time. Without a previous record, the row is unavailable and
keeps its known name. A successful provider answer without a held mint can mark
that coin unknown. A held coin is never dropped because it has no price.

## Read one coin

`GET /api/v1/coins/:venue/:mint` and MCP `coin`, **Read a coin**, have read scope.
The response contains the same coin fields above, plus `state` and `powers`.
Holdings-only fields and `line24h` are absent. The mint must decode to 32 base58 bytes; invalid
input is refused before a read. An unsupported venue answers 404.

`powers` comes from the existing catalogue RPC reader's jsonParsed mint account:

| Field | Meaning |
|---|---|
| `canMint` | A mint authority is present and can issue more coins |
| `canFreeze` | A freeze authority is present |
| `canTakeBack` | A permanent delegate is present |
| `hasTransferHook` | A transfer-hook program is present |
| `nonTransferable` | The non-transferable extension is present |
| `defaultFrozen` | New token accounts default to frozen |
| `pausable` | A pause authority is present, or transfers are already paused |

Each power is a boolean, or **null** when its mint field/read is unavailable.
An unavailable mint read does not remove price/name data; a failed display read
does not remove powers. Known display data keeps its receipt time. These powers
are facts, not a guarantee that a coin can be sold. The JSON schema's
[`detail` definition](schemas/coins.schema.json) is the complete contract.

## Demand and storage

Results are shared for 30 seconds. Orders go first, then the prices a bot or a
resting order waits on. A list, its prices, a search, a pasted address and the
first read of a coin come next, ahead of the prices only a page shows unless one
of those has waited 10 s. All of them stay within Jupiter's short window less
the slots kept for trading, counted as Jupiter counts it. A newer search
withdraws the one before it. A visible client may refresh; while the browser tab
is hidden it skips its next asks, and it withdraws them when the person leaves
the list or closes the selector: a call withdrawn before it reached Jupiter is
never sent, and one already sent is kept for the next ask. The reader never
polls.

Holdings refreshes only the 100 stalest mints per wallet per 30 seconds, never-read
first: 200 or 300 held coins still cost at most two calls per minute. Other rows
keep their last price and time. No balance read is started. A coin read uses at
most one Jupiter call and one mint RPC read; fresh cached parts cost no call.

`coinFavorites: Record<venue, string[]>` holds starred **coin ids**, separately
from pair `favorites`. Solana coin ids are chain-qualified full mints. A Solana list
that has never been saved starts with GOOD, SOL, USDC, USDT, Portal ETH and WBTC
in that order. An explicitly saved empty list stays empty. The `settings` MCP tool
and `GET /api/v1/settings` read the lists. The person writes them with
`POST /api/v1/settings`, the same route as for pair favourites.

The list is display data, never a price for sizing, a trigger or a fill, and never
an authority for mint program or decimals. Trade with the existing pair id
`solana:mainnet:<baseMint>:<quoteMint>` after resolving it through `instruments`.
The default pay coin is SOL, USDC for SOL, then the last chosen pay coin.

## Compatibility

The coin route/tool and coinFavorites setting are additive. Old settings without
a saved Solana list use the starting list above. `failures` and the `new` list were unreleased: the unused envelope
counter is removed, and New waits for the owner's ruling. No released field is
removed. List names/tickers are now bounded as design 0065 v2 specifies.
