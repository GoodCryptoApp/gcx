# AI agents

goodcryptoX has a built-in MCP server and API: Claude Desktop, Claude Code, Codex, Cursor or any MCP app can read your positions, propose orders and trade on the exchanges you connect within limits you set, on your own installation, with no account at goodcryptoX. A program uses the [API](api.md). Your goodcryptoX is a private installation on your computer, NAS or server, and the goodcryptoX MCP server and the API connect to that installation; we run no public trading API or MCP server for you to connect to.

Our relay is the default way to reach your installation from another device. It cannot read your access key, requests or replies. A computer can instead use an [SSH tunnel](#use-an-ssh-tunnel-instead), bypassing the relay; a [phone](../phone.md) can also connect through the relay.


Demo accounts and the Bybit developer view, including read-only-key Send examples and recovery, are for people signed in to the panel. Access keys and MCP cannot use `demoBybitView` or `demo=1`.

## What an agent can do

These actions are available through both MCP and the API. The key sets what goodcryptoX allows; the AI agent's own rules may allow less. A payment from your wallet, such as buying credits, stays yours: the agent can tell you how to make it.

With any key, it can:

- **Accounts and holdings**: read your accounts, balances, positions, open orders and bots, confirmed futures position modes (`position_mode`), local TradFi and stock agreement receipts (`account_agreements`), the take-profit and stop-loss on them, the Dashboard's Worth a look and Since you were last here, plus account and goodcryptoX status, the version it runs and whether an update is waiting (`updates`). The `portfolio` tool identifies known coins across accounts and unmatched exchange assets, with each holding's own price and any missing prices ([API](api.md#portfolio-identities)).
- **Collateral settings**: read each account's collateral settings in the `balances` snapshot (`perCoinCollateral`), or read one coin fresh from the exchange with `collateral`. It names the wallet, whether the exchange accepts each coin and whether it is used as collateral; a missing value doesn't mean Off. Only the person can change collateral settings in goodcryptoX; API keys and MCP tools can read them. Demo accounts and their settings are available only in a person session.
- **Transfer history** shows deposits, withdrawals and transfers for accounts your key can read. Use `transfers` to list movements by account, asset or date, then pass an ID from that list to `transfer` for the details.
- **Trading volume**: read how much you traded since you connected each account, your filled trades, fees and closed P&L, by account and who placed the order, all time or by UTC day. The answer tells you where history or prices are missing ([API](api.md#trading-volume)).
- **Hidden coins.** A holding's `hidden` reason in `portfolio` can be `you`, `scam`, `lookalike`, `lowLiquidity`, `frozen`, `noPrice`, `dust` or `unjudged`. The `factor` and `pending` fields describe valuation, and the `coin` tool gives a Solana coin's `verdict`. Wallet-scoped `coins` lists and searches omit hidden look-alikes. Wallet-scoped reads in `coin`, `transfers` and `transfer` retain look-alike rows with `hidden: true` and `hiddenReason: "lookalike"`. The person can use **Show** from the wallet's **Hidden** fold.
- **Portfolio over time**: read what your portfolio was worth over a day, a week, a month, the year to date, the last 1, 2, 5 or 10 years, or all time, including points goodcryptoX can rebuild after being offline, and the coins you held at a point in the series. The year to date and the years are there once your history goes back further than them; ask which periods apply.
- **Orders and history**: read order details, finished orders, paginated and filtered list pages (`lists` across positions, orders, bots and history) and your notes on orders and positions, and ask the exchange about one order now, as the order card's Refresh does (nothing changes at the exchange). Read [position exit sizes, adoption offers and order events](api.md#how-are-personal-position-quantities-reported).
- **Bot details**: read plans, orders, results, profit by day, week, month or year (`bot_profit`), funding payments and the **Make the exchange match the bot** repair market-order estimate (`bot_restore_estimate`). A Grid can [trail just its outer exit or all closing levels](api.md#how-does-a-program-trail-only-a-grids-outer-level).
- **Funding payments**: read what an account paid or received on a market, the payment coin and each bot's share.
- **Markets**: read available markets, their trading rules, an account's fee rates on a market, candle prices and volumes, and each market's 24h line. For OKX, Kraken and AsterDEX, start with the connected account and [check its markets before previewing an order](api.md#what-a-key-reads).
- **Coins**: find Solana coins in the coin lists, in a wallet's holdings, or by name, ticker or mint, and read one coin's price, 24-hour change, liquidity, market cap, volume and creator powers.
- **Base currency**: read the currency you chose for goodcryptoX and its rate to the dollar, with the `rates` tool.
- **Credits**: read your credits, the starter CEX volume left (`remaining`; add what `balance` buys at `rate` for the panel’s total CEX volume left), the fee, which of your exchanges pay with credits, whether they run low or new orders and bots are paused, and how to add more. On Solana, credits can also be paid in $GOOD, held or bought from any coin in the same payment, at the $GOOD discount; a program can quote a payment with `POST /api/v1/credits/pay` (`input`, the coin amount, or `amount`, with `build: false`); the payment itself stays yours, from your wallet. The same `credits` tool returns `totals`: lifetime paid USD, payment credits, grants, CEX volume and fees; average daily and 30-day monthly volume and fees; the date window, whether cash is estimated, and the balance difference. Per-day reads with `before` remain available. Use `credits_solana_status` with `{body: {id}}` to read a Solana payment signature's chain status. The `credits` tool provides the independently booked credits and any reversal.
- **Loyalty program**: read your loyalty level and lifetime points (`loyalty`; CEX and Perp DEX volume earn points at 1×, AMM DEX volume at 10×), whether goodcryptoX is still counting your earlier trades, the referral code's discount, the linked Ultimate NFT and how much of this month's USD 1,000 of fees goodcryptoX's server has verified; how the fees stop at USD 1,000 is on the [loyalty page](../loyalty-program.md). A 404 means the program is unavailable here. Linking the NFT stays yours, signed by your wallet in the app.
- **Referral code**: read the code you joined with and your fee, your own three codes (`referral_codes`), what they earned, how many friends joined and how many of them traded, your saved payout address (`referral_destination`), your payout, weekly partner figures (`partner_figures`), and who joined with one of your codes, by their goodcryptoX ID, with when they joined and whether they traded (`referral_joins`).
- **Its own key**: read its scope, accounts, markets and limits, how much of the 24 hours it has used, its proposals still waiting for you and whether your Telegram is connected, with the `my_key` tool.
- **Exchange API keys**: check an account's API key again after you changed its permissions on the exchange, and read what it can do now.
- **Previews and reports**: preview orders and bots without trading, and investigate what happened.
- **Portfolio**: Read each account's recorded values at the start of each period. Read realized profit after fees over the last 24 hours, week and month, the year to date, the last 1, 2, 5 or 10 years, and all time. Use balances and token prices for current values. Use rates to convert USD to your display currency.
- **Preferences**: Read `solanaAutoTopUp` and `solanaTopUpSol` with `GET /api/v1/settings` or MCP `settings`. The switch defaults to On and the amount to `"0.02"` SOL. Only you change them, in Settings › Trading; your agent can tell you where. A wallet can still raise a low-SOL alert with automatic top-up off. Read global swap settings with `dex_settings`.
- **Wallet tools**: preview the SOL needed for fees and read SOL top-up orders. Check whether wallet keys need to be set up or unlocked, and whether Helius, Jupiter and Titan API keys are saved and have passed their checks. With access to all accounts and markets, an agent can read active Solana provider incidents and incidents that closed in the past 30 days.
- **Blockchain nodes**: read the nodes goodcryptoX uses for each blockchain, yours and the public ones, each one's state, which one your trades go through, and a warning when they go through free public nodes or your trading node is at its limit or has refused access. A node's address is never shown. Only you add, remove or choose nodes, in Settings; your agent can tell you where.
- **Stock data**: check whether a Finnhub API key is saved and has passed its check (`stock_data_providers`), never the key itself; Finnhub stock prices stay on your own panel screen, while SEC filings figures for US stock tokens are read through `coin` with `company: true`.
- **Storage and usage**: read disk usage by folder part, account and month (`runtime_storage`), and daily usage records (`usage`).
- **By API only**: a program also reads, with no MCP tool, the chart library's resolutions and symbol metadata (`GET /api/v1/chart/config`, `GET /api/v1/chart/symbol/{id}`) and quotes unsigned credits payments (`POST /api/v1/credits/pay`, [Local API](../reference/runtime/api.md#endpoints)).

With a **Trade** key, it can also:

- **Orders**: place orders with take-profit and stop-loss, change its own orders and cancel eligible non-bot orders on permitted accounts. On an order it placed, it can add, change or cancel the take-profit and stop-loss while they belong to the order, and press Retry or Send now when the order failed or waits (`retry_order`, `send_order_now`, `attach_exits`, `edit_exits`, `cancel_exits`). On a position it can close, a Trade key can attach TP/SL and edit or cancel only the position exits it attached. You take control of the set when you edit it or adopt an order into it. To adopt a working order or the exits of a filled order, open the position. Only you can use **Adopt as TP** or **Adopt as SL** there: the `adopt_order` tool refuses access keys. When an answer is lost, it can learn for certain what became of an order, a Close or a bot launch it sent with a ticket: done, still under way, not sent, or unknown (`press_ticket`, `request_verdict`, `recent_presses`).
- **Leverage**: set leverage and margin mode.
- **Solana**: use `solana_wrap` to wrap SOL or unwrap wrapped SOL in a permitted Solana wallet. The wallet pays the network fee and any rent needed to open the wrapped SOL account. Repeat the same request to refresh an unknown result. [API reference](../reference/runtime/api.md#solana-wallet-tools)
- **Reclaim SOL**: call `solana_cleanup` with the Solana account’s `sourceId` to read reclaim inventory and recorded outcomes. Only a signed-in person can check a selected balance, review actions or confirm a request. For the wallet steps, see [Reclaim SOL](../panel/solana-wallets.md#reclaim-sol).
- **Keep the API key alive**: it sees whether Keep my API key alive is on for a Binance or Binance.US account; only you can turn it on or off.
- **Pay fees in BNB**: it sees whether a Binance account pays its fees in BNB; only you can turn it on or off.
- **Isolated margin**: add or remove margin on an isolated position.
- **Bots**: create and launch bots; change, stop or close bots it created, start one now, move its take-profit to breakeven, retry a failed order, add or remove a Grid's top and bottom levels, and turn the bot's notifications on or off.
- **Bulk actions**: cancel eligible orders, stop its own bots or close positions matching a filter, including yours. Bot holdings stay unless it also stops its own bots with their positions closed.

Trading follows your [accounts, markets and limits](#keys-and-limits). The key can cancel ordinary non-bot orders on permitted accounts regardless of market. Both single-order and bulk cancellation of position exits require Close permission on that position and control of the set. You pause and resume its bots through the key's **Suspend** and **Resume** in goodcryptoX; the agent cannot do that directly.

A **Propose** or **Trade** key can prepare orders and bots for you to review and launch in goodcryptoX. [Proposals](#proposals) do not trade until you launch them. It can take back a proposal of its own while it waits.

No key can withdraw or transfer funds, change your settings or create another key. Within its limits, a Trade key can change its own orders and bots and the position exits it controls. When a bot needs an answer from you, only you can give it. The key manages its bots' orders through the bot commands. You can cancel a stopped bot's leftover order yourself.

A key's **Order proposal** and **Bot proposal**, and the moment it is **at its limit**, reach you in Telegram, named after the key. **Order accepted**, **Cancel accepted** and **Bot created** come too unless you turn off **Notify me in Telegram** in the key's details; it starts on. What you do yourself in the panel sends none. goodcryptoX puts the key's name on its orders and bots, in **History** too, and **Agents** in the lists shows what your keys placed. The **Dashboard** shows what each key last did with an order, leverage or margin. Its whole list, bots included, is in the API for you, signed in (`GET /api/v1/keys/{keyId}/activity`); the agent reads its own last three with `my_key`.


Use `q` with `instruments` to find a product by its own ticker or name or by what it tracks when that link is known. For example, `q: "Tesla"` can return both TSLA and TSLL.

### Solana

List your Solana wallet records and their public addresses. Two records may name the same wallet after the person adds it as a second account. Select by `sourceId`: each has its own key readiness, removal state, portfolio inclusion, bots and history. Both included records count that wallet twice on the Dashboard; pending claims still cover one physical balance. Check whether each wallet's key is ready. Use `snapshot` to read balances, tokens and the time of the last successful read.

Add or repair wallet keys and export a private key yourself in goodcryptoX. Your agent can explain the steps.

Your wallet keys and exchange API secrets stay encrypted on the computer running goodcryptoX. No access key can read, add or export them. See [Security](../security.md).

Check whether your Helius, Jupiter and Titan API keys are saved and have passed their checks. Add, replace or remove them in Settings › Accounts › Solana › Power up Solana.

Call `case` with `id` set to `solana-reports` to read Solana errors waiting to be reported and when the oldest was recorded. If a swap's result is unknown, check it before trying again. Send reports yourself in goodcryptoX.

On Solana, use `solana:mainnet:<baseMint>:<quoteMint>` with the full mint addresses. Call instruments with venue set to solana and instrumentId set to the pair ID.

For a pair with SOL on one side, `wrappedNative: true` selects wrapped SOL in an order command or the bot's `settings.wrappedNative`. By default the trade uses native SOL. The pair ID stays the same and network fees are paid in native SOL. A wrapped-SOL Holdings row can carry its holding ID in `mint`. For an exact `coin` lookup, use the bare mint.

Solana offers `market` (the panel reads Swap), `stop-market` (the panel reads Limit: a swap sent at the market price once your price is reached), `trailing-stop` (Trailing) and `trailing-reverse` (Reverse Trailing: buy the dip, sell the pump). A reverse trailing's swap is checked against its stop as a take profit's is: a buy goes through no more than your Max slippage above the stop, a sell no more than that below it, and Price protection applies. `trailing-reverse-limit` is refused there, as every type that rests on a book. Only the panel, the lists, the alerts and the messages say Limit there. goodcryptoX watches the price and sends the order when its stop or trailing condition is met. A `triggerTimeout` on a `stop-market`, and on `bracket.sl`, works as on every exchange: after the price first crosses, goodcryptoX waits that long, and if the price is still across it asks for a quote at your size and swaps. A sent swap cannot be changed or canceled. A resting limit order at a price is not offered.

A swap spends its input coin. With Buy Value, you choose how much of the quote coin to spend. With Sell Size, you choose how much of the base coin to sell. Buy Size and Sell Value are estimates. The input is calculated when the swap is sent, including when a stop fires. Set Max slippage with `amm.slippage`.

Set `amm.broadcast` to `priority` or `jito`. Priority uses `amm.priority` and `amm.maximumPrioritySol`. Jito uses `amm.tipSol` and sends as a bundle. When Titan routes a Jito swap, it uses Jito's ordinary send with 70% of `amm.tipSol` as a priority fee and 30% as the tip. If that swap fails on-chain, it costs the network fee and the 70% priority fee. Jupiter's managed route is unavailable in Jito mode. A Jito swap that does not land is sent again through Jito, with the same tip and at the price of that moment, until Jito takes it or you cancel it. After the fourth miss goodcryptoX tells you once: "Not placed yet, still trying".

Use `amm.titan` to allow Titan as the second router. A saved key enables Titan Portal. With no saved key, eligible swaps on DART-supported pairs can use keyless DART. `GET /api/v1/settings/dex/solana:mainnet` reports saved key presence as `titanKey`. Jupiter's managed route is the last resort where the broadcast mode and routing rules allow it. The legacy `amm.fallback` field is accepted as a no-op.

Price protection applies to orders that run by themselves. A market preview carries `priceImpactPct` as a fraction for you to review. A coin's own transfer tax is never part of it, and it is absent when there is no figure. The form warns over 1% and asks over 5%.

Leave a field out to follow the person's saved settings for manual orders (`manual`), DCA bots (`dca`) or Grid bots (`grid`). Read each set's defaults under `sets.<name>.values` from `GET /api/v1/settings/dex/solana:mainnet`. To change a set as the owner, send `POST` with its `scope`, for example `{"set": {"slippage": "1"}, "scope": "dca"}`. An omitted `scope` applies the update to all three sets. `titan` and `priceProtection` are shared by all three sets. Clear a take-profit or stop-loss setting to follow its parent order's setting again. The legacy `ammFallbackConsent` field is accepted as a no-op. After acknowledging a simulation warning, copy its returned handle into `ammSimulationConsent`. See the [swap settings limits](api.md#solana-wallet-and-trading-reads) for a key’s slippage, priority fee cap, tip and Price protection.

To use the displayed quote on a market swap, send `ammExpected` and `ammExpectedInput` from the preview's `amm.output.amount` and `amm.input.amount`. Include the preview's `amm.minimum` as `ammExpectedMinimum` when present. Each route and rebuild uses the shown minimum with a 1% tolerance. If the price moves beyond the allowed tolerance, `amm.priceChanged` carries the new figures for review.

If the preview shows `solanaGas.code: "top-up-first"`, use `ammStep: "buySol"` to buy just the SOL for network fees. The 422 `amm.solFirst` reply includes the purchase's order ID in `topUp`. Check that order before buying again if its outcome is unknown. Once it fills, read a fresh preview and send `ammStep: "swap"` with a new `requestId`. The swap step buys no SOL and returns `amm.solRequired` if a purchase is still needed. Older clients that omit `ammStep` can still get a purchase-only reply from an ordinary market command. The legacy `ammTopUpOnly: true` explicitly requests the purchase.

When a quote is available, preview shows expected output, fees and route. A quote may omit minimum output. Check `ammState` to see whether no quote was found or the quote could not be read. In `preview_order`, `solanaGas.code: "top-up-first"` means the wallet needs to buy SOL before the swap. `topUp` gives the SOL amount in `lamports`, the spending coin in `coin`, its amount in `spend`, and the estimated network fee recovery in `networkRecoveredLamports`. `sol-required` means no top-up can cover the fees and the swap will be refused for lack of SOL. An absent `solanaGas` means the check is unknown.

In `preview_order` on a spot pair, `available` is what the account can spend now of the coin the order spends (`asset`: `base` on a sell, `quote` on a buy): its balance less its pending spends. On Solana it also carries `atoms` and `decimals`, and for SOL it takes off what a swap needs to go through (the network fee, the priority fee or tip, the rent of an account the swap opens and the wallet's own minimum): a wallet with 2 SOL and a cost of 0.00289 SOL has `available` 1.99711 SOL, `atoms` `"1997110000"`. The cost taken off is the one of the wallet's latest read: an answer without `solanaGas` may carry another pair's cost, or none before the wallet's first read. When `solanaGas.aside.coin` is the coin you spend, leave `aside.spend` aside too: the SOL purchase that comes first is paid from it. A larger amount is still sent, and the chain refuses what it cannot pay.

Read `solanaFee` with `GET /api/v1/referral` or MCP `referral` for the discounted Solana fee in percent, such as `"0.28"` for a 5/5 code. A swap no other router can make, sent through Jupiter's own route as a last resort, charges 0.5% with no referral discount; read the order's fee lines for the amount charged. A payment from a wallet is the person's, never an agent's.

For an unsent swap order you placed, use `changes.amm.set` to change settings. Use `changes.amm.unset` to follow the person's set for orders again, or, on a take-profit or stop-loss, the parent order's settings. On an order it placed, a Trade key also adds, changes or cancels the take-profit and stop-loss later, alone (`attach_exits`, `edit_exits`, `cancel_exits`) or together with a change of the order (`exits`).

Read a swap's fees, route and transaction signature. Open `https://solscan.io/tx/<signature>` to view it. `feeWaived` means goodcryptoX waived its swap fee. A triggered exit can go ahead without that fee if a route with it is unavailable and a route without it works.

Run DCA and Grid bots on a Solana pair with the same tools. Set their swap settings in `settings.amm`, including Fallback routing (`titan`) and Price protection. Leave a field out to use the person's set for that kind of bot (`dca` or `grid`). Clear a setting on Modify to use that set again. New settings apply to swaps that have not been signed yet. Price protection applies to entries, averaging orders, take-profits and Grid orders. It does not apply to sell stop orders.


### Public Solana catalogue and pool statistics

`instruments` with `venue: "solana"` works without a connected wallet and serves `caps.defaultMarket` (canonical SOL/USDC). A browser's valid remembered pair wins; optional `instrumentId` resolves another exact pair without saving a wallet selection. `baseId`/`quoteId` are mints; `baseHolding`/`quoteHolding` also bind the token program. `baseIcon`/`quoteIcon` are the exact-mint Tokens v2 artwork, absent when unavailable. Equal symbols are not equal assets. Head and full catalogue reads return without optional pool reads. Connected order/bot commands preserve their exact pair for restart with the panel closed.

`snapshot` with `topic: "instrument-stats/solana"` returns the known pairs' selected-pool statistics. `stats24h` gives pool, base/quote mints, `volumeUnit` (`usd` or `quote`), local `receivedAt` and nullable provider `asOf`/`windowStart`/`windowEnd` in UTC milliseconds. Missing scope on older rows means unknown scope. The current GeckoTerminal pool read supports `volume_usd.h24`; it does not establish the required quote-token last-trade baseline, so `change24h` is null. Null figures named in `invalidate` clear older values; served zero remains zero. Token-wide Jupiter volume is not selected-pool volume. Snapshot demand is released after its answer or timeout; a cached reply retains its original receipt time.

`snapshot` with `topic: "ticks"` or `"md-state"` and the exact `instrumentId` reads the current reference/pool price or freshness through the existing demand-owned topic. Reads release demand on answer or timeout; an unavailable answer is unknown. The direct APIs are `/api/v1/instruments?venue=solana`, `/api/v1/topics/instrument-stats%2Fsolana` and `/api/v1/topics/ticks?instrumentId=…` (or `md-state`). [Solana guide](../venues/solana.md).

The `order` tool shows SOL that an emptied coin account returned in the swap as a `rent-returned` cost entry. A separate close returns SOL directly to the wallet balance.

See the [Solana API field mapping](api.md#solana-wallet-and-trading-reads) for balances, provider state, prices, trading costs, credits, referral receipts and error-report state. All these reads use the same connection.

## Connect any MCP app or program

Open **Settings › MCP & API**. Press **Create key**, give it a name and choose what it may do:

- **Read** reads your orders, positions and bots. It changes nothing.
- **Propose** reads and proposes orders and bots for you to launch in the panel. Nothing trades without you.
- **Trade** reads, places and cancels orders and runs its own bots within your [accounts, markets and limits](#keys-and-limits).

Press **Create key** again, then **Copy** and **Done**. To see the key again later, open its row: **Key** shows it hidden, with **Show** and **Copy**. Give each app or program its own key so you can revoke one independently.

<!-- Picture placeholder: ../pictures/agents/01-mcp-api.webp — the keys, then the connect block: AI agents | API with the key at the right, the four app rows. -->

Under the keys, the connect block has two sides, **AI agents** and **API**, and at its top right the key it fills in: the key you made last is already chosen; pick another from the list. Each app has one row that says where its setup goes: copy it and paste it there. Your key, your installation's address and the way to reach it from another computer are already inside, so there is nothing to fill in. Copied through our relay, the same line works on the computer running goodcryptoX and on any other ([From another computer](#from-another-computer)). The lines are for the system of the browser you copy them in: copy them on the computer where the app runs.

Claude Code, Codex and Cursor start the connector with Node.js 18 or newer on the computer where they run; Claude Desktop brings its own. If your app says it cannot find `npx`, install Node.js for your system from [nodejs.org](https://nodejs.org/) and start the app again. The first start fetches the connector, which can take a few seconds.

### Claude Desktop

On Mac and Windows.

1. Press **Download** beside **Claude Desktop** and open the file, named after your key (double-click it). Claude Desktop opens its install window.
   <!-- Picture placeholder: ../pictures/agents/claude-desktop-1-install.webp — the install card with goodcryptoX's icon and Install. -->
2. Press **Install**. Claude Desktop shows this for every connector outside its directory. Ours talks only to goodcryptoX, with the key you give it, and reads nothing else on your computer.
   <!-- Picture placeholder: ../pictures/agents/claude-desktop-2-confirm.webp — the warning and its Install. -->
3. Claude Desktop asks for your **goodcryptoX access key**. Press **Copy** beside **Download** in goodcryptoX, paste the key and press **Save**.
   <!-- Picture placeholder: ../pictures/agents/claude-desktop-3-key.webp — Configure with the masked key field and Save. -->
4. Enable the extension: Claude Desktop installs it disabled until its key is saved.
   <!-- Picture placeholder: ../pictures/agents/claude-desktop-4-switch.webp — the extension's Disabled / Enabled switch. -->
5. Every goodcryptoX tool starts as **Ask**: Claude Desktop asks you before it uses one. On goodcryptoX's row press **Configure**, then set the tools you want it to use without asking from **Ask** to **Allow**; at least the read tools (the ones titled **Read …**), so it can look without asking every time.
   <!-- Picture placeholder: ../pictures/agents/claude-desktop-5-permissions.webp — Configure, the tools with Ask / Allow. -->
6. Ask “What orders do I have open?”. Your key sets the most the agent can do in goodcryptoX; Claude Desktop's permissions decide what it asks you about.

### Claude Code

In the terminal, the IDE and the Code tab.

1. Press **Copy** beside **Claude Code**.
2. Open a terminal on the computer where you use Claude Code (Terminal on Mac and Linux, PowerShell on Windows; the terminal inside your IDE works too), paste the line and press Return. Claude Code answers `Added stdio MCP server gcx … to user config`. Once is enough: its terminal, IDE and Code tab all use it. To replace it later (another key, a new line), first run `claude mcp remove <name>` with the name that follows `--scope user` in the line: Claude Code refuses a second line with the same name.
   <!-- Picture placeholder: ../pictures/agents/claude-code-1-added.webp — the pasted line and Claude Code's answer. -->
3. Run `claude mcp list`: goodcryptoX's entry reads `✓ Connected`. In a Claude Code session, `/mcp` lists it with its tools.
   <!-- Picture placeholder: ../pictures/agents/claude-code-2-connected.webp — claude mcp list with ✓ Connected. -->
4. Ask about your orders. Claude Code asks before it uses a tool the first time: answer **Yes**, or **Yes, and don't ask again** for that tool; `/permissions` shows and changes what it may use without asking.

### Codex

1. Press **Copy** beside **Codex**.
2. The easy way: paste the lines into Codex and ask it to add them to its config. Codex does it and tells you to restart; start it again.
   <!-- Picture placeholder: ../pictures/agents/codex-1-chat.webp — the lines pasted into Codex and its answer. -->
3. Or add them yourself: open Codex's config file in any text editor, and create it if it is not there: `~/.codex/config.toml` on Mac and Linux, `%USERPROFILE%\.codex\config.toml` on Windows. Its folder, `.codex`, is hidden: in the editor's **Open** dialog, on Mac press Cmd+Shift+G and type `~/.codex`; on Windows type the path above in the file name field. Paste the lines at the end, keeping what is already there, and save. Then start Codex again: a new `codex` in the terminal, or quit and reopen the Codex app.
4. `codex mcp list` shows goodcryptoX as `enabled`; in a session, `/mcp` lists its tools.
   <!-- Picture placeholder: ../pictures/agents/codex-2-list.webp — codex mcp list with goodcryptoX enabled. -->
5. Ask about your orders. Whether Codex asks before a tool depends on its approval setting (`/approvals` in a session).

### Cursor and other apps

1. Press **Copy** beside **Cursor and other apps**.
2. The easy way: paste the lines into Cursor's chat and ask it to add them to its MCP settings.
3. Or add them yourself: in Cursor, open **Cursor Settings** (Cmd+Shift+J on Mac, Ctrl+Shift+J on Windows and Linux), then **Tools & MCPs**, and press **Add Custom MCP**: Cursor opens its `mcp.json`. If the file is empty, paste the lines; if it already lists servers, paste only goodcryptoX's entry inside its `"mcpServers"`. Save.
   <!-- Picture placeholder: ../pictures/agents/cursor-1-mcp-json.webp — mcp.json with the pasted entry. -->
4. Back in **Tools & MCPs**, goodcryptoX is listed with its tools and a switch that turns it on or off.
   <!-- Picture placeholder: ../pictures/agents/cursor-2-tools.webp — Tools & MCPs with goodcryptoX switched on. -->
5. Ask the agent about your orders. Cursor asks before it runs a tool unless you let it run tools by itself in its settings.

Any other app that runs MCP servers over standard input and output takes the same entry: its command, its arguments and its environment. The connector is not a web address for a hosted chat service.

## From another computer

The line copied through our relay works from any computer. When goodcryptoX does not run on the computer where your app runs, the connector reaches your installation through our relay, which cannot read your access key, requests or replies. Open goodcryptoX from that computer through our relay, copy your app's line and paste it as above.

The first time an app starts the connector, it pairs that computer with your installation, with a one-use code the line carries. The code works until it is used, for a day at most, whether or not goodcryptoX's page stays open; restarting goodcryptoX also ends it. From then on every app on that computer connects by itself. The computer appears in **Settings › General › Devices** as **Programs on …**, with **Remove**.

If your app says **This connector has expired. Download it again from goodcryptoX**, a day has not always passed: restarting goodcryptoX or using the code on another computer also makes the old line unusable. Copy a new line from **Settings › MCP & API** and replace your app's entry, following its steps above (in Claude Code, `claude mcp remove` the old one first); for Claude Desktop, download its file again. If the saved connection cannot be opened, use the steps below.

The connector uses your installation's address when it can confirm that your goodcryptoX answers there. Otherwise, it connects through our relay. On another computer, using the relay is normal.

If your app says **Can't open or save the connection on this computer**, first check that you are signed in as the computer user who first connected it. The message can also mean a file is damaged, access is denied, or Windows cannot open or save it. Copying a new line alone does not repair the saved files.

If the saved files need replacing, follow these steps. They replace the saved connections of your current computer user; they do not fix blocked PowerShell or folder permissions.

1. Close the AI apps that use goodcryptoX and stop any running `gcx connect`.
2. Open the folder that holds them: on Windows, enter `%LOCALAPPDATA%\goodcryptoX` in File Explorer's address bar; on a Mac, use Finder's **Go to Folder** with `~/Library/Application Support/goodcryptoX`; on Linux, open `~/.local/share/goodcryptoX` in your file manager.
3. Rename `connect` to an unused name, such as `connect-old`. If you cannot rename it, fix the folder's access first.
4. Copy a new line from **Settings › MCP & API**, replace one app's entry using its steps above, and start that app. For Claude Desktop, download its file again.
5. Repeat for each goodcryptoX installation you use. Other apps of the same computer user and installation then reuse that saved connection.

If your app says **The connection took too long. Try again in a minute**, try again in a minute. A running connector tries again by itself; if your AI app stopped the connector, restart the app. If it keeps happening, it needs a closer look.

Keep the copied lines private: they hold your key and, for a day, the code that pairs a computer. Claude Desktop's file holds the code but not the key: Claude Desktop asks for it. The code alone reads and trades nothing; an access key is still needed.

A running connector reconnects after sleep or a network interruption; your installation keeps trading while it runs and is connected to the exchange. To connect without our relay, use [an SSH tunnel](#use-an-ssh-tunnel-instead).

From a [home address](../install/mac.md#your-home-network), the line you copy connects your AI app or program directly to the installation that made it, with your chosen key, and never through our relay. Use it on a network you trust, or through your own trusted HTTPS address: over HTTP, someone who can read the traffic can copy the key.

## Use an SSH tunnel instead

Instead of the relay you can use an SSH tunnel; if you do not know what that is, you do not need it. This alternative connects your computer directly to the computer running goodcryptoX.

<details>
<summary>Connect through SSH</summary>

1. On your computer, open Terminal (PowerShell on Windows) and forward a local port to goodcryptoX's port on the other computer. For example, if goodcryptoX uses port 8128:

   ```sh
   ssh -N -L 8128:127.0.0.1:8128 <user>@<server-address>
   ```

   Use your SSH user and address, adding `-i <private-key-file>` if needed. Use goodcryptoX’s actual port on both sides of the line and in the address below. Keep this command running.
2. Open `http://127.0.0.1:8128/gcx` through the tunnel, using goodcryptoX’s port. To sign in, run `gcx open --print` on the installation (`docker exec gcx gcx open --print` in Docker) and open its link within 60 seconds. See the [server](../install/server.md#sign-in) or [NAS](../install/nas.md#sign-in) guide for sign-in details.
3. In **Settings › MCP & API**, copy your app's line as above. While the tunnel runs, the connector finds goodcryptoX at that local address and talks to it directly.

Programs use that same local address and their own key. Closing the SSH command ends access from this computer; bots and orders keep running at the installation.

</details>

## Devices and removal

<!-- Picture placeholder: ../pictures/agents/05-program-devices.webp — separate browser and Programs on … rows, Rename and Remove. -->

**Settings › General › Devices** lists paired browsers and computers. Each **Programs on …** row covers the apps and programs sharing one computer login; you can rename or **Remove** it. Browser connections have separate rows.

**Remove** ends that computer's program connections, not its access keys. Pair it again to reconnect. Other computers remain connected. Orders already sent may finish; removal does not cancel orders, stop bots or close positions. Revoke a key separately to take away its access everywhere it is used.

## Key statistics

Each key shows its own activity in Settings and on the Dashboard. **Active** counts its open orders and running bots. **Volume** is the value traded by its orders and bots, not its account balance.

**Real PnL** is the realized profit or loss from that key's trades and its bots' funding, after fees. It excludes the changing unrealized PnL of positions still open. For example, 20 of closed trading profit, less 2 in fees and 1 in funding paid, contributes 17. Funding received adds to the result instead.

The figures show a total and the last 24 hours. When a key trades in several currencies, their results stay separate; a profit in one currency is not silently added to a profit in another.

## Keys and limits

Each key's row in **Settings › MCP & API** shows its open orders and bots, trading volume and PnL; open the row to see its limits and press **Edit** to change what it may do or its limits. Its proposals wait in the Trade page's **Proposals** tab ([Proposals](#proposals)).

<!-- Picture placeholder: ../pictures/agents/02-trade-key.webp — Trade scope, accounts, markets and the limits. -->

For a **Trade** key, choose **Accounts** and **Markets** (**All**, **Spot**, **Perps**, or **Custom**: a search and the markets you tick from its matches), then the limits you want. **All**, **Spot** and **Perps** include markets listed later. Accounts restrict which connected account records it can read and trade on. Markets further restrict trading. It can still propose trades for you to review. With no accounts or markets set, it cannot trade.

Every money limit starts off and reads **No limit**: turn on the ones you want and type their value. Limits are in your base currency (**Settings › General › Base currency**, US dollar until you choose another): a key keeps the currency its limits were set in. A market quoted in a stablecoin counts one to one with the dollar; a market quoted in a coin such as BTC is valued at that coin's price. When goodcryptoX holds no recent price for that coin, it gets one first, so the answer can take up to five seconds; only when no source has a price is the order refused ("No TUSD rate yet to check this against the key's limits. You can propose it instead."), and the agent can propose it for you to launch. A limit bounds the size of what the agent trades, its value, never the margin it uses: at 5x, a 1,000 USD order uses about 200 USD of margin.

Picking another base currency converts each key's limits once, at that day's rate, and they stay amounts in the new currency: a 1,000 USD limit becomes 900 EUR at 0.9, and what is enforced is 900 EUR whatever the rate does afterwards. The 24-hour limits add the key's orders and bots across markets quoted in different currencies, each valued in the limits' currency when the order is checked; nothing in the last 24 hours is rewritten by a switch. A bot sized near its limit can be held by a move of the rate; **Retry** runs it once it fits. Over a limit, the refusal names both amounts in the limits' currency ("Order value 945.00 EUR is over this key's limit of 900.00 EUR"). With BTC or ETH as the base, limits are coin amounts and the dollars they allow move with the coin's price.

| Section | Limit | What you allow |
|---|---|---|
| **Loss** | **Max 24h loss** | The most the key may lose in the last 24 hours: what it lost on trades that ended, after fees, plus what its open positions are down now, its bots' included. A profit on a position it still holds offsets it. At the limit it stops ([below](#when-a-key-reaches-its-loss-limit)). |
| | **Max total loss** | The same, counted from when you set it, or turn the key back on after this limit stopped it. |
| **Orders** | **Max per order** | The value of one order the agent places, including after a change. Exits from its own trades are not counted. |
| | **Max 24h volume** | The key's counted fills from the last 24 hours and the remaining value of its open orders. Exits from its own trades and its bots' orders are not counted. |
| **Bots** | **May run bots** | On (the default): all kinds of bots, or only the kinds you tick. Off: orders only. |
| | **Max per bot** | One bot's money: a DCA bot's entry and all its averaging orders, a Grid bot's total investment. |
| | **Max 24h volume** | The money of the bots it started in the last 24 hours. A DCA cycle counts when it starts; a Grid bot when launched and when its investment grows. |
| **Perps** | **Max per position** | The value of its position on one market after the order. Shown when its markets include perpetuals. |
| | **Max total positions** | The value of all its positions together after the order. |
| | **Margin** | **Isolated only** (the default) or **Any**. Isolated only keeps each position's loss to its own margin; cross margin can lose the whole account. |
| | **Highest leverage** | Starts at 5x: the most leverage it may set or use. For bots, checked at launch and when the key changes them. Shown, with Margin, when its markets include perpetuals. |

Order checks use the market's sizing price where the exchange supplies one. A sell can count at the higher of its order price and the market price. Position limits include the remaining size of resting entries alongside what the key already holds. Reducing a position is allowed by its position limits. The same key shares its limits across all apps and devices using it.

A Trade key can place orders and run bots on the accounts and markets you allow, within its limits. Bybit supports spot, USDT and USDC futures and inverse futures; Binance.US and Bybit EU support spot only. On Binance and Bybit, the key can set futures leverage within **Highest leverage** and change margin mode within **Margin** where the exchange allows it. Change a Bybit Unified Trading Account's margin mode on Bybit. Coinbase supports Spot, US and European futures, and Global Derivatives perpetuals (`coinbase:spot:*`, `coinbase:cfm:*`, `coinbase:gateway-perp:*`); leverage and margin are read-only, and stops run in goodcryptoX across all three families. Linear MULT sizes use contracts × multiplier. Trades on Coinbase, Binance, Binance.US, Bybit and Bybit EU pay goodcryptoX’s fee with [credits](../credits.md); new orders and bots need credits as yours do. On coin-margined markets the API and the MCP tools give sizes in contracts, with the contract's value beside them; the panel shows the same sizes in USD and in the coin.

For the agent in this guide, Max 24h volume for orders is 10,000 USD and 9,800 USD is already used. Another 400 would take it to 10,200, so goodcryptoX refuses that order. Choose limits for the trading you intend, then copy the key and [connect your agent or program](#connect-any-mcp-app-or-program).

Treat the key like a password: anyone holding it can use its permissions wherever they can reach your installation.

- **Suspend** stops the key from trading and cancels its resting orders that would open or add to a position. Its bots pause: entry and averaging orders or Grid opening orders are cancelled, and no new cycle starts. Existing exits and positions remain, with take-profits and stop-losses still working. The key can still read.
- **Resume** lets it trade again and continues its bots, restoring the opening or averaging orders cancelled by the pause. Cancelled standalone orders stay canceled; no new key or pairing is needed. Review the market and the bot before resuming.
- **Revoke** stops the key working for good, including reads, and applies the same pause and cancellations. Its bots remain paused until you stop them. Make a new key to give access again. A revoked key that never did anything (no order, no bot, no proposal) is deleted; one with a record stays under **Revoked** with its history; **Active** lists the keys in use.

### What a trading key can do

It can place market, limit, stop and trailing orders, with take-profit and stop-loss, on its allowed accounts and markets. A change to one of its orders must fit its limits at the changed value.

The agent writes its reason in the note of every order and bot it places or proposes. You read it on the card: an order's note shows on its take-profits and stop-loss too. You can change it on any of them; the agent can change it only on its own orders and bots.

It can cancel ordinary non-bot orders on its allowed accounts, including yours, another key's and orders placed outside goodcryptoX. For position exits, it needs Close permission and can cancel only exits it attached and still controls. The key uses the permitted commands on its own bots; you can cancel a stopped bot's leftover order yourself.

It may sell coins you already own or trade against your position within its limits. If this agent sells 0.1 ETH against your 1 ETH long on an account where positions are combined, your long becomes 0.9 ETH. Keep unrelated trading on another account if you want to avoid this.

### What the limits do not bound

The order, bot and position limits bound exposure, not loss; the loss limits stop the key once its loss reaches them, and the final loss can end a little over the figure, as the closes fill at market. No limit prevents a badly timed trade or stops a key from moving or cancelling its own stop-loss. Several keys sharing an account add their exposure together. goodcryptoX's own stops, trails, a key's loss limit and waiting bot orders work only while it runs with working keys and market data; at a start the loss is counted before the key trades again.

Use a separate sub-account with only the funds you are prepared to risk. This separates the funds available to the agent from your other trading; it does not make its strategy safe.

### Its bots

A bot is bounded by its own limits, never by the order limits: its entry, averaging and grid orders are its plan. **Max per bot** is checked when the agent launches or changes a bot, and again when each DCA cycle starts. A launch over it is refused and no bot is created.

The bots' **Max 24h volume** counts each DCA cycle's money when the cycle starts, and a Grid bot's investment when it is launched and whenever it grows. A Grid's sells below the market count at the market's price, so a Short Grid can count for a little more than the total investment on its page. If this agent launches three DCA bots with an entry of 500 USD and four averaging orders of 300 USD each, every cycle is 1,700 USD. Under a 5,000 USD limit the first two start; the third is created and waits, and you receive a Telegram message. It starts by itself once the first start is 24 hours old. Existing take-profits and stop-losses keep working meanwhile.

When a trading key saves a change to a **running DCA bot** that applies to the open cycle (`modify`, `modify-clear`), **Max per bot** is checked against what that cycle then comes to: what it has bought and what it still buys. The bots' **Max 24h volume** counts only the rise. For example, a cycle counted at 300 USD whose averaging orders are saved bigger, to 500 USD in all, uses 200 USD more. Over either limit, the whole change is refused (`422` `key.perBot` or `key.bot24h`) and nothing is saved or canceled. An order of that bot already on the exchange can still fill while the change is being saved, so the day's total, or the bot's largest order, can end a little above its limit. A key made before the bot limits is checked order by order, as it was.

When a trading key changes a **running Grid** (`modify`, `levelButtons`, or any of `add-top`, `add-low`, `remove-top`, `remove-low`), goodcryptoX checks the change as one step against the key's current limits:

- **Max per bot** and the bots' **Max 24h volume** are checked when the change raises the Grid's investment. If over, the whole change is refused (`422` `key.perBot` or `key.bot24h`) before anything is canceled or saved. Automatic rises from Reinvest or account sizing still wait at the key's limit without consuming 24h volume while held.
- A change that does not raise investment and creates or alters no opening orders (such as a stop-only edit or a rename) is never refused for order size; account, market, margin mode and leverage ceiling permissions still apply. A change that names no size does not carry a newly changed exchange leverage into the edit, so a stop saves and any leverage resize waits on its own step.
- On a **stored key** (a key made before the bot limits, without **May run bots**), per-order and 24-hour limits apply only to the openings the change actually creates or alters, at their real sizes and prices (including queued replacements and openings waiting for a wallet read). Over: the whole change is refused (`422` `key.botOrder` naming the side and price, e.g. `The sell at 120: value 120 USDC is over this key's limit of 115 USDC per order`, or `key.bot24h`) with nothing canceled or saved. On Solana, a Grid swap's executable input is checked again right before signing; if the live quote puts it over the limit, it is not signed and waits at the key's limit until the limit or quote fits.
- A **waiting Grid** (waiting for its start signal or activation price) keeps the launch-style check.

Preview the bot to check its plan. If leverage or margin mode matters to your strategy, specify it where the market supports it. If you leave out `leverage` or `marginMode`, the bot uses the settings the market has. The settings depend on the exchange, the market and any open position. If the exchange refuses the leverage or margin mode, the create is refused and no bot starts.

The key can change only bots it created directly. Use a strategy sheet (the example at the end of [Proposals](#proposals)) to prepare and review a complete plan before allowing it to launch.

A key made before these limits keeps its old rule until you save its limits again: each bot order must fit its largest order, and each cycle counts up front against the one 24-hour allowance it shares with its orders.

### When a key reaches its loss limit

Its loss counts the key's own trades and the bots it started, never yours, another key's or a proposal you launched. When it reaches **Max 24h loss** or **Max total loss**:

- The key stops trading; it can still read and propose.
- The bots it started stop and close their positions.
- Its resting orders are cancelled; its stop-losses stay until its positions are closed.
- What it opened is closed at market: only its own part, never yours. If the exchange doesn't answer or there's no price yet, it tries again every 5 seconds until the close is placed or the position is gone.
- You get one Telegram message with what was closed and the loss.
- It stays off until you press **Resume** (its full limit again) or raise the limit in **Settings › MCP & API**.

If the stop still owes a close, the key's row in **Settings › MCP & API** and on the **Dashboard** can read **Hit its 24h loss limit · Still open: BTC.USDC perp**. It names one market and counts any others, once per market across accounts. The row updates as the closes finish. When none are owed, the reason stands alone. A close still owed is tried again as soon as the account's position or balance there changes, and otherwise at growing waits of up to an hour. Revoking the key or removing the account ends it.

A profit on a position it still holds counts too: a key up 500 there can lose 600 on other trades before a 100 limit stops it. If you trade a coin the agent holds, its part of that coin becomes yours from your trade: its loss so far stays counted; after that the limit does not watch it and the stop leaves it to you; if the agent later sells that coin, that is a sale of yours, counted only if it buys it back; what the agent buys after your trade is its own again. What a bot it started still held when that bot stopped stays the agent's the same way: counted, and closed at the limit, until you trade that coin yourself. What it sells of yours, by any order, is its own trade: its loss counts when it buys them back, never the coin's rise while they are sold; at the limit nothing is bought back. On futures in one-way mode a plain order is always the agent's own trade, also when it reduced a position of yours.

The funding of its standalone orders is not counted (its bots' is). If the exchange refuses a spot sale at the stop because it still holds the coins for an order that was just cancelled, goodcryptoX asks every 5 seconds and sells what is free of the agent's part; if some of it is still on hold after 90 seconds, the message names the coin as still open. If it refuses the sale for another reason, that coin has no stop-loss of its own and the message names it as still open. What goodcryptoX cannot see (a transfer, Earn, a trade before this version kept its record, a Solana swap it does not read) can leave a part of the key's that is not there: its stop then sells only what the exchange holds. If goodcryptoX can't read how much of a coin the account holds, the stop sends the agent's whole part; if the account holds less than that, the exchange refuses the sale, and it goes the same way.

### When a key meets a limit

The Dashboard shows **At its limit**, and Telegram names the agent and the limit reached. Open the key in **Settings › MCP & API** to see its limits. Reduce the request, wait for allowance to free up, or change the limits yourself; the agent cannot raise them. Lowering them does not close existing exposure. Review **Orders → Open**, **Positions** and **Bots** when you need to reduce what is already running.

### Checking an order first

Ask for a preview before placing an order. It shows the proposed size, price, value and warnings without sending anything. The key's limits are checked on placement. A preview is a check of the plan, not approval of the trade.

A DCA bot's preview has, for each side, `liquidation.price`: where the exchange would liquidate the position as the bot's orders fill. On Cross it is an estimate that assumes nothing else in the account changes. `"0"` means there is no liquidation price (the account fully covers the position); `liquidation` is `null` where the exchange gives a position none (portfolio margin, except on Hyperliquid).

A DCA bot's preview also has `margin`: `survive` is what the account needs for the bot to reach its stop loss, and `toLast` what it needs to fill its last averaging order, both fees included and in the currency the market settles in, as the form's **Approx. margin** shows them. Each order's size rounds to the exchange's step, so `margin.range`, `position.range` and `stop.range` give the bounds the figure moves between with the price; the figure on the page is what would be sent now. They are absent when both bounds are alike.

A Grid bot's preview returns the form's **Est. liquidation** in `liquidation`. It gives a `side` (`buy` for long, `sell` for short) and a decimal-string `price`. On Cross it uses Available and assumes nothing else in the account changes as the planned orders fill. With Available unread, Cross uses the planned orders' margin. On Isolated it follows the planned openings. A Neutral grid shows the side selected by the form. A price of `"0"` means there is no liquidation price. The field is `null` for spot, portfolio margin (except on Hyperliquid) or no planned position. When the estimate is unavailable, the field is omitted.

On Solana, a Grid preview can also return `amm` with the start-swap quote. For a launch you confirm yourself, including from a proposal, goodcryptoX checks funds, the start and full-exit quotes against the 10% impact threshold, a route for one level and native SOL for fees. Review any returned warnings before confirming.

A Grid bot's preview also has `maxLoss`, the Grid form's **Max loss** line: for Stop below and Stop above, the most the grid can lose when that stop fires, fees included (`loss` in money; `lossPct` a percent of the Investment (the orders' value), as the form shows it; `by` says whether the stop, a Stop loss, Max drawdown or a liquidation ends it first). `by: none` with a `reason` means there is no most, for example with both follows on. It is an estimate at the price now; see [Max loss at a stop](../bots/grid-setup.md#max-loss-at-a-stop).

A trading key's orders go through with the form's warnings; the exchange may still refuse them. Ask the agent to explain those warnings before trading. A Propose key keeps that decision in your hands.

### Reading a bot's signal

Ask your agent to read the same period rating you see in a waiting bot's details. It uses `snapshot` with a topic such as `ta/ETH/15m`. Send the topic as plain text in MCP, or percent-encode it as one path segment in HTTP, for example `/api/v1/topics/ta%2FETH%2F15m`. The connector accepts the same forms. For an order ID such as `x1/tp1`, use the same rule with `order` or `/api/v1/orders/x1%2Ftp1`. Use a period the exchange serves when asking the agent to propose, launch, copy or modify a bot's start signal. [Signals in the API](api.md#a-bots-start)

DCA bots can use trailing averaging orders and pump-and-dump protection. Set `averagingOrderType: "trailing"`, `averagingTrailingDistancePct`, `averagingProtection` and `averagingMinIntervalMs` with one-at-a-time averaging. They all change immediately, with a cycle open too. See [settings and JSON examples](api.md#dca-trailing-averaging-orders-and-pump-and-dump-protection).

## Proposals

A proposal is an order or a bot that a **Propose** or **Trade** key prepared for you. It waits until you launch or discard it; nothing trades before, and only you can launch it.

It reaches you in Telegram, with an **Open** link once you have paired a device, and waits at the top of the Dashboard in **Needs your attention**. To act on it:

1. Press **Launch** in the Telegram message to place an order as proposed (it reads it again first, see [Telegram buttons](../notifications/telegram.md#buttons)), or press **Open** there or on the Dashboard row. The Trade page opens on its **Proposals** tab (it also lists every proposal waiting).
2. The order or bot form is filled with what the agent proposed, with a line saying who proposed it. Change what you like.
3. Launch it with the button that line names, or press **Discard** (also on the Dashboard row).

A proposal launches once. What you launch is yours: the key cannot change it. A key set to **Read** discards its waiting proposals, and so does revoking it.

A program can also take back a proposal of its own while it waits, with the `withdraw_proposal` tool or [the API](api.md#withdrawing-a-proposal). It leaves your list and **Needs your attention** at once and nothing is sent to you. It cannot withdraw another key's proposal, or one you have launched.

<details>
<summary>Example: a strategy sheet turned into a DCA bot</summary>

Here an AI agent turns a strategy sheet, a description of the bots you want to run, into a DCA bot in goodcryptoX.

1. **Choose how to approve.** Make a **Propose** key to review and launch each bot in goodcryptoX. Choose **Trade** to let the agent create bots itself, with the accounts, markets and limits you allow. Start with Propose if you want to check how it reads your sheet.
2. **Connect it** using [Connect any MCP app or program](#connect-any-mcp-app-or-program). For goodcryptoX on another computer, use [From another computer](#from-another-computer) to pair through the relay; an SSH tunnel is an alternative.
3. **Give it the sheet and your choice.** Start with one profile: “Prepare this ETH profile on my trading sub-account. Show me the settings before creating it.” Say which profiles you want; several profiles on the same market add their exposure.
4. **Compare the preview with the sheet.** Ask for goodcryptoX's bot preview. Check the entry, every averaging order, total investment, exits and repeat choices. With Propose, [open the proposal](#proposals) and check the filled form before **Launch**. With Trade, tell the agent when to create it. The preview's stop loss (`stop.loss`) has the fees included: every order's and the stop's. A DCA bot's Max loss is `slMaxLossPct`, a percent of its Investment. A bot made before 3.2.1 may hold `slLossPct` instead, a percent of the margin: show it as `slLossPct ÷` the row's `leverage`, rounded down to 0.01 (20 at 10x is 2), and send `slMaxLossPct` to change it.
5. **Check the result.** Open **Bots** and the bot's details: they name the key it came from.

Here is one ETH DCA profile. Its entry and four averaging orders are each 359.35 USDC: five orders total 1,796.75 USDC for one cycle. The Take Profit is 1.61% above the average entry price. That target does not guarantee a profit after every cost or a fill at the target price.

| Sheet setting | What to check in goodcryptoX |
|---|---|
| Buy signal, 15-minute candles | **Entry condition: Signal**; under **Start when**, TA rating Buy on 15m; Buy includes Strong Buy |
| Long, following the signal | **Entry mode: Direct** |
| Market entry | **Entry type: Market** |
| 359.35 USDC per order | **Entry size: 359.35**, in USDC |
| Four equal averaging orders | **Averaging orders: 4**, **1st avg order: Manual**, **1st avg size: 359.35**, **Avg size multiplier: 1** |
| First gap 0.96%; subsequent gap 1.1712%, multiplied by 1.22 | **1st avg step: 0.96%**, **Avg price step: 1.1712%**, **Avg step multiplier: 1.22** |
| Activate each averaging order when price reaches the preceding planned level. | **On exchange: One at a time**, **Post only** off |
| Take Profit 1.61% from average entry | **Take Profit** on at 1.61%, **TP type: Limit**, **Fix TP as % from entry order price** off |
| Stop 2.197609% below the last planned averaging order | **Stop Loss** on at 2.197609%; **Stop Loss as: From last avg. order, %**. |
| One cycle | **Repeat after:** both **TP** and **SL** off |

A sheet's decimal comma means the same number: 0,96% becomes 0.96%. Compare the preview's prices and amounts with the sheet. With these settings, the averaging orders are about 0.960%, 2.120%, 3.519% and 5.200% below the entry. Choose leverage and margin deliberately before launch.

<figure><img src="../pictures/agents/strategy-sheet-form-entry.webp" alt="The DCA form filled with the sheet's entry and averaging settings, the arrow at Investment" width="300"><figcaption></figcaption></figure>

<figure><img src="../pictures/agents/strategy-sheet-form-exits.webp" alt="The same form's exits and Orders list, the arrow at the Total" width="300"><figcaption></figcaption></figure>

Ask the agent to flag unsupported rules. Another platform's indicator settings, a modelled loss bound, a breakeven stop move or a time limit from the first fill may have no matching setting. It should explain the difference before you trade.

[Permissions](#keys-and-limits) decide whether the agent reads, proposes or trades; it cannot withdraw funds or raise its own allowance. For a direct **Trade** launch, the key's [bot limits](#its-bots) cover the bot's whole money: this profile's 1,796.75 USDC cycle is over a 1,000 USD **Max per bot**, so the bot is not created; revise the profile or the limit yourself. A proposal can still be prepared for you to review and launch.

</details>

## Questions

### Can Claude place trades for me?

Yes, with a **Trade** key: it reads, places and cancels orders and runs its own bots within your accounts, markets and limits. With a **Propose** key, nothing trades without you.

### Does goodcryptoX have an MCP server?

Yes: the goodcryptoX MCP server connects Claude Desktop, Claude Code, Codex, Cursor and other MCP apps to your own installation, with a key from **Settings › MCP & API**. We run no public MCP server for you to connect to.

### Does my key or my trading go through goodcryptoX's servers?

Only from another device, through our relay, which cannot read your access key, requests or replies. An [SSH tunnel](#use-an-ssh-tunnel-instead) bypasses the relay.

### Can the agent withdraw funds?

No: no key can withdraw or transfer funds, change your settings or create another key.

### Which apps work: Claude, Codex, Cursor, others?

Claude Desktop, Claude Code, Codex and Cursor each have their own row in **Settings › MCP & API**, with nothing to fill in. Any other app that runs MCP servers over standard input and output takes the same entry.

### Is there an API?

Yes: your own program reads and trades through goodcryptoX's API, with the same keys, permissions and limits as an AI agent ([API](api.md)).

The `accounts` tool also reads tracked wallets. Rows add `role` (`trading` or `read-only`; absent on older runtimes means trading); Solana rows add `notifyIncoming` (the wallet's older incoming-coins preference, on by default, for both roles; it no longer decides alerts: the `settings` tool's `notifyArrivals` and `notifyArrivalsOff` do) and omit `walletKey` for a tracked wallet. A keyless wallet can be read but cannot sign: order and bot commands return `read-only`. A Kraken row adds `country`, the country the person set for the account: `instruments` with its `sourceId` marks the pairs Kraken doesn't offer there as `accountProducts.unlisted`, and an order on one still goes to Kraken. An exchange key reported read-only still accepts commands for the exchange to decide. Adding a wallet, attaching its key, setting a Kraken account's country and changing its notification preference remain the person's actions: an agent cannot do them.

### How does a percentage Investment size the orders?

For a buying spot DCA or a spot Grid, `investment: {unit: "account", amount: "50"}` uses 50% of the trading account's total quote-coin balance, including exchange holds. Unrelated coins do not count: 0.5 BTC on ETH/BTC gives a 0.25 BTC budget. A spot Grid sizes each new opening from the account as it is then: the quote coin held, read from the exchange when an exit fills, plus the coins this grid bought, at cost (coins lent through Use them excluded); deposits and withdrawals change its next opening. Use them controls held coins for the opening sells. Perpetuals target Approx. margin. A DCA reads the balance of the coin it spends (the quote coin buying, the base coin selling) from the exchange as each cycle starts and sizes that cycle once. Existing orders keep their amounts. An unread balance waits, a read coin not held is zero, and a failed read uses the last balance. The direct bot preview uses the same native coin basis.

Keep decimal strings intact when proposing or creating a bot. The forms show derived amounts at their box's precision while preserving every digit for sizing. Each order is rounded down to the exchange's size step, or one step up where that would take it below the exchange's minimum, however the ladder was entered; the remainder stays in the account. A sell-first spot DCA's share is of the coin it sells: 50% of 2 ETH sells 1 ETH across its ladder. On Solana, a bot on % of account that spends SOL keeps the SOL its own network fees need: the wallet's low line once, plus every swap a DCA cycle can make (two for each Grid level). So 100% of 1 SOL plans about 0.993 SOL. `preview_order`'s `solanaGas` gives the two figures as `lineLamports` and `swapLamports`. When nothing is left, a DCA waits in repair with `entry-no-sol` (Retry after adding SOL), and a Grid's opening joins its failed orders. A typed Investment is sent as typed.

### How does an agent find Solana coins?

Use `coins` (**Read coin lists**, read scope) with `venue: "solana"`. It defaults
to Trending; `list` selects another preset or Holdings (`sourceId` required).
`q` searches by name, ticker or mint address. Read `state` and `at`: a failed list
keeps its last rows, and the next successful read clears the failure. Prices and
percentages are decimal strings; null is unknown. Rows identify coins by mint,
never by name or ticker. List figures are for display, not sizing or triggers.
Trade using the existing pair id and tools; the default pay coin is SOL (USDC for
SOL), then the last used pay coin. [API contract](../reference/coins.md).


To inspect a particular listing, pass its exact `instrumentId` to `coin` (**Read a coin**, read scope). For example, `{"instrumentId":"binance:spot:BTCUSDT","side":"quote"}` reads the USDT side of that spot market. Use the HTTP v2 representation when you need source progress or a cache-only follow-up. [Coin card API](api.md#coin-card)

Use `coin` (**Read a coin**, read scope) with `venue` and a valid mint to read
that coin's price, 24-hour change, liquidity, market cap, volume and creator
powers. Each power is a boolean or null when unread; a missing part does not
hide the other figures. `coins` with `sourceId` puts held matches first, and
`list: "holdings"` confines search to the selected wallet. `settings` reads
`coinFavorites`, separate from pair favourites. A Solana list you have never
saved starts with GOOD, SOL, USDC, USDT, Portal ETH and WBTC. An explicitly saved empty list stays empty.
Change it yourself in goodcryptoX. [Fields and limits](../reference/coins.md).

See [First-swap previews for DCA and Grid](api.md#preview-a-solana-bots-first-swap), [planned cap exit edits](api.md#edit-planned-solana-exits-by-market-cap) and [buying SOL before a swap](api.md#solana-wallet-and-trading-reads).

