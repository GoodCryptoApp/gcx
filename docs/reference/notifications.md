# Notifications

The runtime tells you what happened to your bots, your orders and your prices. This page says which events become a message, when, and in what words.

Link your bot in [Telegram alerts](../telegram.md#connect). With **Shortcut buttons** on, messages about bots and orders include the [actions available for them](../telegram.md#shortcut-buttons).

## Three kinds of message

- **Information**: something you planned happened (an order filled, a stop triggered). A switch can mute some of these.
- **Alert**: something went differently from what was planned, and the runtime is handling it. Alerts cannot be muted.
- **Needs you**: the runtime cannot go on without you. These end with "Needed from you: …" and cannot be muted.

Nothing you or a bot planned is ever sent as an alert.

## What is sent when

| Event | Template id | Kind | Switch |
|---|---|---|---|
| An account-percent bot’s unfilled orders resize after a leverage change | `grid.resized`, `dca.resized` | information | Grid: Range, follows, resizes; DCA: Bot stop or error |
| A Grid or DCA bot is still Stopping, or still Launching without waiting for anything you set, 5 minutes after it began, counted while goodcryptoX runs (once per stop or launch; not while an order of the bot's is already waiting for you, whose own message told you; an order's own message is always sent) | `bot.stuck-stopping`, `bot.stuck-launching`, `bot.stuck-entry` (a DCA's entry not filled); while the exchange has not confirmed the cancel of one of the bot's orders, `bot.stuck-canceling` (what the bot still holds, the exchange, goodcryptoX keeps trying) or `bot.stuck-canceling-flat` (the bot holds nothing) | needs you | none |

| A bot needs SOL for network fees | `bot.sol-required` | alert | none |
| An active Grid or DCA position comes within the selected distance of its liquidation price (once per approach: told again only after the price has been twice that distance away, or when the position grew) | `bot.liquidation-near` | alert | Alert when the price is … from liquidation (Trading) |
| A Grid follows the price, re-enters its range or changes new opening sizes through Reinvest/account sizing | `grid.range`, `grid.resized` | information | Range, follows, resizes |
| A Grid or DCA bot's settings change, made by an agent or a program (a Modify, a + level or − level, or its launch of another bot on the pair that turns **Only this bot trades this pair** off), or a change you made for the next cycle when that cycle starts. The message has one line for each setting that changed, named as the form names it, with its new value ("Reinvest: On", "Take Profit: 5%"), and nothing else | `grid.modified`, `dca.modified` | information | Grid: Starts, stops, changes; DCA: Bot stop or error |
| A Grid position is liquidated | `grid.finished` with its liquidation reason | information | none |
| A DCA bot's entry fills (in full; in part: "partially filled") | `dca.executed-enter`, `dca.executed-enter-partial` | information | fills, level 0 |
| A DCA bot's averaging order N fills (in full; in part: "partially filled") | `dca.executed-safety`, `dca.executed-safety-partial` | information | fills, from level |
| A DCA bot's take-profit or stop-loss fills (including **Profit in** the coin, and completing with kept coins when Repeat is off; in part: "partially filled") | `dca.executed-tp`, `dca.executed-tp-coin`, `dca.executed-sl`, `dca.stopped.tp-coin`, `dca.executed-tp-partial`, `dca.executed-tp-coin-partial`, `dca.executed-sl-partial` | information | take-profit and stop-loss (Stops for `dca.stopped.tp-coin`) |
| The exchange refuses a DCA bot's averaging order: one message while averaging orders remain failed, sent at the first refusal: which averaging order, who refused it and why (or that it was under the exchange's minimum order value), and the order itself ("DCA Avg. 7 not placed: ETH.USDC perp Main" / "Refused by Hyperliquid: not enough free margin" / "Order: buy 0.5 ETH at 3,038" / "The bot keeps trading"). That order's own "Needs repair" message is not sent beside it. A later refusal after **Fix failed** or **Retry** can send another message, as can a refusal in a new cycle; a refusal of what **Fix failed** sent, within 40 seconds of the press, is said on the pressed message instead | `dca.avg-not-placed`, `dca.avg-not-placed-min` (`dca.failed`, `dca.failed-min`: a message sent before this change, still shown as it was sent) | alert | none |
| The exchange cancels a DCA bot's averaging order (in full, in part, or the remainder after a partial fill); the bot keeps trading and offers **Fix failed** | `dca.avg-canceled`, `dca.avg-part-canceled`, `dca.executed-safety-canceled` | alert | none |
| A DCA bot puts back extra coins/position after a repair, or still has part left to put back | `dca.restored`, `dca.restore-unresolved` | information / needs you | none |
| A deposit or one or more incoming transfers arrive on a connected account or wallet | `transfer.deposit`, `transfer.incoming`, `transfer.incomingMany` | information | Incoming transfers and deposits |
| A Grid bot's orders are refused or canceled: one message for all of them, once the grid has put back what it can, with the count still failed; nothing more until you press **Fix failed** or the count is back at zero | `grid.failed`, `grid.failed-mixed` | alert | none |
| A manual order fills (in part, or in full) | `order.partial`, `order.fill` | information | Manual orders placed from goodcryptoX |
| A manual stop triggers; a trailing stop starts trailing | `order.open-stop`, `order.trail-active` | information | Manual orders placed from goodcryptoX |
| An order placed outside goodcryptoX fills: title "… fill (external)", the fill's size and price | `order.fill-outside` | information | Orders placed outside goodcryptoX |
| An order needs attention | `repair.order` | says what happened; a cancellation says where, without guessing who canceled it | applicable existing actions |
| An order alert: a bot's stop-loss or close not placed yet after a minute while goodcryptoX keeps trying (`what.stopped-try`; entries, averaging orders, Grid levels and take-profits waiting for a price or a retry send nothing), an exit or a triggered order retried, part of an order not filled, a stop crossed while prices were missing, a late fill, a fill over the size, an order never placed, a position that changed side so its exits were ended | `order.alert` | alert | none |
| A price feed is delayed: the price of a pair a bot or an order holds has been silent past the feed's own stale point (on Solana a held price older than a minute, or the provider's price not moving for a minute) and 30 s more in a row; a read that failed is not silence (L8, MH 2026-12-01); a feed whose silent connection goodcryptoX is reconnecting is told only if it is still silent 30 s after the reconnect began (NEXT-BUILD 23, MH 2026-12-09) | `md.stale` | alert | none |
| The price feed is live again (only after a "delayed" message) | `md.recovered` | information | none |
| No price at all (no longer sent since 2026-10-05; an older one still shows) | `md.absent` | needs you | none |
| The exchange halted trading on a market group | `md.halted` | information | none |
| Prices that could not be checked against your stops (no longer sent since 2026-10-05; an older one still shows) | `md.gap-overdue` | needs you | none |
| A Solana price feed is delayed or recovers (provider busy/silent/rate-limited, Helius plan near limit or paced, or no usable price) | `sol.incident.p-busy`, `sol.incident.p-silent`, `sol.incident.p-limit`, `sol.incident.p-reserve`, `sol.incident.p-paced`, `sol.incident.p-unknown`, `sol.incident.p-live` | alert / information | none |
| A Solana order is delayed by Jupiter limits, or a Solana provider key / custom RPC address is refused | `sol.incident.o1`, `sol.incident.o2`, `sol.incident.o3`, `sol.incident.v2-key`, `sol.incident.v2-address` | alert | none |

A canceled order says **Canceled on {venue}: {instrument} {type}**, its side, size and price, and **It wasn't canceled from goodcryptoX**. Its next line is “If you changed it on {venue}, the new order is already there”. **Place again** places the unfilled remainder using the order's current parameters; **Leave canceled** closes its record. Other causes have their own sentence and applicable actions. An unknown result still offers **Cancel order**; **Refresh** remains on the card. A later press on an old message says “Refused: this was already settled”; a repeated accepted Telegram press says Already done.

Not sent, only kept in the record: an order send whose outcome is not known yet (the runtime resolves it), and a change the exchange refused (you already see the refusal where you asked for it).

A bot's own orders never appear under Orders: their fills are told by the bot's messages. When one of them needs repair, the message is the bot's.

The DCA bot's own messages (its stops, a level not placed, its repairs, a liquidation) are in the bot's pages. "Waiting for funds" arrives with the part that produces it.

## The runtime's own messages

| Event | Template id | Kind | When |
|---|---|---|---|
| API wallet expires · In 30 days / In 7 days · Account · Replace API wallet | `account.agent-expires` | information | once per credential, verified deadline and threshold; runtime boundary schedule, independent of Telegram linkage |
| API wallet expires · Within 24 hours · Account · Replace API wallet | `account.agent-expires-day` | needs you | once per credential and verified deadline |
| API wallet expired · Account · Replace API wallet | `account.agent-expired` | needs you | once per credential and verified deadline |
| A date-bearing venue's API key expires / last day / expired | `account.key-expires`, `account.key-expires-day`, `account.key-expired` | information / needs you / needs you | same shared schedule; venue/account/days/action variables; no Binance reader |
| goodcryptoX started with its key store locked | `runtime.locked` | needs you | once until a start that unlocks: restarting while locked sends nothing more |
| goodcryptoX runs a new version, or a new build of the same version (L8, MH 2026-12-01) | `runtime.updated`, `runtime.updated-build`, `runtime.updated-build-internal` | information | once per install of a build, at the first start that runs it, whether or not an account is connected (a reinstall of a build after a put-back tells again); the build is named on Internal only; never for a plain restart, a first install or a put-back; the Dashboard's Since you were last here says the same words |
| goodcryptoX was away (asleep, not running, updating) and something happened meanwhile | `runtime.away` | information | once, when the exchange has been read again and the late fills' window (3 minutes) has passed; per bot and manual order in the order they came, a line per message of that time (`•`) and its state now (`↳`, `runtime.away-now`); a manual order closed with no message (`runtime.away-order`), a trailing stop's extreme from that time (`runtime.away-trail`) and a page of that time (`runtime.away-page`) are lines too; a time away with nothing in it sends nothing |
| goodcryptoX cannot reach an exchange (its accounts' reads, or the Hyperliquid socket down for a minute), or is too busy to keep up (row 734, MH 2026-12-01) | `runtime.reach-venue`, `runtime.reach-busy` | needs you | one per episode (busy takes precedence over no internet, which takes precedence over venue), ten seconds after the first report; no title; a key refused for one account is still that account's own page; an exchange the internet outage held, or that fails within a minute after it, is told only if it still fails a minute after the internet is back |
| goodcryptoX had no internet at all, and it is back (D436, MH 2026-12-09): "goodcryptoX had no internet for {duration}. It is back online", the duration from the outage's first failure to its first answer ("45 s", "1 min 8 s", "2 min", "1 h 5 min") | `runtime.reach-internet-had` | needs you | once per outage, when it ends; no title; nothing is sent while it lasts (`runtime.reach-internet` and `runtime.reach-internet-back` are only read from rows stored before) |
| The exchange answers again (the Hyperliquid socket: when it opens again), or goodcryptoX is keeping up again (row 734) | `runtime.reach-venue-back`, `runtime.reach-busy-back` | information | once, only after its alert went; no title |
| Something goodcryptoX cannot settle by itself (a fill on a position goodcryptoX does not manage was a liquidation, the disk is full, an order held for "Send now or cancel", an answer from the exchange it does not know) | `runtime.page` | needs you | once per text while goodcryptoX runs |
| Another copy of goodcryptoX reads the same bot | `runtime.poller-stopped` | needs you | once; goodcryptoX stops reading the bot and keeps sending |
| An agent's trading key met one of its limits (largest order, 24 hours, leverage; a bot's ladder counts as its orders) | `agent.limit` | alert | once per agent and limit, until a command of it that fits that limit is accepted; a restart of goodcryptoX starts afresh |
| An agent's trading key reached its 24h loss limit, total loss limit, or both (stopping the key and closing what it opened), or its loss cannot be counted because a currency rate is missing | `agent.loss-stop`, `agent.loss-stop-total`, `agent.loss-stop-both`, `agent.loss-unsure` | alert | once per stop episode (or while a needed rate stays missing) |
| A Solana wallet is low on SOL for network fees | `account.sol-low` | alert | once per low-SOL episode for that wallet |
| An automatic Solana swap (a bot's, an agent's, or a triggered order's) could not be prepared, or was sent with an unknown outcome | `runtime.swap-refused`, `runtime.swap-unresolved` | needs you | once for that swap |
| goodcryptoX could not read all balances for an account | `runtime.account-balances-unread` | alert | once per episode while balances stay unreadable |

## Price feed messages

When the prices goodcryptoX needs for your stops and bots stop coming, goodcryptoX says so, once per episode while goodcryptoX runs (it does not repeat while the trouble lasts). A restart of goodcryptoX or a wake from sleep starts a new episode, so "delayed" can come again, and a "live again" still owed then is not sent. They cannot be muted.

| Message | Kind | What it says |
|---|---|---|
| **Price feed delayed: BTC on Hyperliquid** | alert | After 30 seconds without a part of the feed: "Connection (or Trades, Orderbook, Mark price, ...) silent since 12:00:00 UTC. Your orders and bots that wait for a price may fire late." When the exchange holds your stop-losses on every pair in the alert, the second sentence is "Stop-losses on the exchange still fire there; those goodcryptoX fires itself may wait for the price." Also when there is no price at all: a silent feed is never paged and holds nothing. |
| **Price feed live: BTC on Hyperliquid** | information | Only after a "delayed" message: "Live again at 12:02:30 UTC (delayed 150 s)." |
| **Stops unchecked: BTC** | needs you | No longer sent since 2026-10-05 (after any gap the coin's first trade decides each stop; the prices of the time away are read for the report only); an older one still shows. |
| **Trading halted: xyz** | information | "The exchange halted trading on xyz." (nothing in goodcryptoX changes for it: the exchange refuses what it refuses) Not sent yet: nothing in goodcryptoX asks the exchange whether a market group is halted, so this message is written and waits for that check. |

Times are shown in your Telegram's own time zone. Several markets that fail in the same moment are one message.

## Switches per bot

Each bot has its own switches, copied from your defaults when the bot is created (Settings › Alerts › For new bots; the bot form shows them and you may change them for that bot):

- **Fills** and **from level N**: an entry or averaging fill at level L (the entry is level 0) is sent when fills are on and L is N or more. From level 3 means the entry and averaging orders 1 and 2 are not sent.
- **Take-profit and stop-loss**: their fills are sent when this is on.
- **Stops**: a bot's stop you or the bot planned (completed, stopped, closed, ended).

Repairs, alerts and market data messages are always sent. **Settings › Alerts** has three Telegram switches, all on at first: in **Orders**, **Orders from goodcryptoX** (fills and triggers of manual orders placed in goodcryptoX) and **External orders** (fills of orders and swaps placed outside goodcryptoX, sent as "… fill (external)"); in **Transfers**, **Incoming transfers and deposits** (deposits and incoming transfers when money arrives, on the accounts its drop-down chooses, All accounts at first; see [Telegram alerts](../telegram.md#what-you-get)).

## One message, not ten

- What one step of the engine says about one bot, one order or one market arrives as one message: the first event's title, then each event's lines in order, at the most serious kind among them. The exception is a fill: its title comes first, so a stop that triggers and fills within the wait is one message titled "filled" (or "partially filled" while the order is open), with the trigger line below the fill lines. A stop that was triggered and sent before it filled keeps its "triggered" message, and the fill is then its own message.
- Information waits a moment for more: it goes out 5 seconds after the last related event, and never more than 30 seconds after the first. A fill the exchange reports again, one the order already counted, changes nothing and sends nothing: not while the message waits, not after it went out, and not after "filled".
- An order tells you once per quiet minute. A fill that leaves the order open is "partially filled": its message waits until the order's fills have stopped for a minute, each new fill starting the minute again, and then says what filled since the order's previous message (its size and average price) and how much of the order is filled so far. When the order fills in full, or ends, you hear at once. So an order that fills in three parts within a minute is one message, "filled", sent when the last part fills it; an order that fills in two parts three minutes apart is two messages, "partially filled" with the first part, then "filled" with the second. This holds for manual orders, a DCA bot's entry, averaging orders and exits (take profit, stop loss, close), and a Grid bot's levels, on every exchange; each order waits for itself, so one order's minute never holds another's. The minute counts from the fill itself: a restart in between neither loses the message nor sends it twice. Only the message waits: the bot acts on each fill at once.
- An alert or a "needs you" message never waits, and sends any information waiting for the same bot or order at once.
- A message about a fill that does not complete its order says "partially filled" in its title, for a manual order ("Main ETH Limit order partially filled") and for a bot's ("DCA TP partially filled: ETH Main", "DCA Avg.2 partially filled: ETH Main", "Grid order partially filled: …"); its last line or second line says how much of the order is filled so far ("Filled so far: 0.6 of 1 ETH"). The message of the fill that completes the order says "filled" (a bot's: its usual title, "DCA TP: ETH Main"), with what filled since the order's previous message, or the whole when it had none. An order that is cancelled or ends part filled stays "partially filled", sent at once.

## Words and numbers

- Languages: the twenty of Settings › General › Language, the one you chose there (English until you choose). Messages, buttons, their confirmations and answers and the panel link follow it from the next message on; a text with no translation yet is shown in English, text by text. Numbers take the language's style (`3.150,5` in German), and in Arabic and Hebrew each value keeps its left-to-right order.
- Numbers are written by the one rule the whole product uses (`docs/reference/number-display.md`). Prices and sizes show the digits the market trades in, at most five significant, with a comma every three digits and no zeros at the end (`3,150.5`, `3,180`, `0.000012`, `25,000`); a market's own limits cap them. Profit and loss keeps its cents and full digits (`12.50`, `-24.05`, `123,456.70`). Percentages keep a minus on losses and drop trailing zeros (`0.4%`, `10%`, `1.97%`), keeping two significant digits below 1 (`0.012%`).
- Every percent beside a bot's PnL (Realized, Unrealized, TP, SL, Exit, PnL change) is a share of the bot's Invested, the figure on its page: a take profit of 1 USDT on a bot with 100 USDT invested reads 1%.
- Times are shown in your phone's own time zone; if Telegram cannot, in UTC (`14:02:10 UTC`).
- A message longer than 4,000 characters is cut at the end of a line and ends with "… cut; full text in the panel".
- A title is one bold line. Every order and bot title names the account (`{account}`, its name as the app shows it, at most 13 characters, a longer one cut in the middle): "Hyperliquid 2 ETH Limit order filled", "DCA Entry: ETH Hyperliquid 2", "Needs repair: ETH Stop Market Hyperliquid 2"; a liquidation title opens with it and the hourly reminder ends with it; a message stored before the name existed reads the exchange's. The price-feed and maintenance titles keep `{venue}`.

## Template ids and words

English lives in one file keyed by template id or word, its shape [`notify-templates.schema.json`](schemas/notify-templates.schema.json); each language's translation is `locales/<code>/telegram.json`, the same keys flat (a template's `<id>.title` and `<id>.body`); an event as the engine writes it is [`notify-event.schema.json`](schemas/notify-event.schema.json).

- Templates: the ids in the table above. Each has a title (shown bold) and a body, plain text; `{name}` is filled from the event, and a line whose values are all empty is left out (a repair without a detail has no detail line). goodcryptoX adds the formatting itself: `{orderCode}` (the order in code style), `{detailCode}`, and the times `{sinceTime}`, `{liveTime}`, `{fromTime}` (the time) and `{sinceDateTime}`, `{fromDateTime}`, `{toDateTime}` (date and time), shown in your own clock. `{type:gen}` is a word in a form a language needs (`type.limit:gen`); `{stops#locked.stops}` is a count with its phrase per plural category (`locked.stops#one`, `#other`; Russian `#few`, `#many`).
- Words: `dir.buy`, `dir.sell`, `dir.auto` (the bot's direction), `did.bought`, `did.sold`, `action.buy`, `action.sell`, `word.at`, `word.cut`; `type.limit`, `type.market`, `type.stop-market` (a Solana order of this kind reads `type.limit`: the person's Limit there), `type.stop-limit`, `type.trailing-stop`, `type.trailing-stop-limit`, `type.trailing-reverse`, `type.trailing-reverse-limit`, `type.take-profit`, `type.stop-loss`, `type.close` (a Market order placed with goodcryptoX's market algorithm reads `type.market`); `why.<reason>` for each repair reason, and `why.unrecognised` for one without wording; `what.<code>` for each order alert; `md.what.<reason>` for each price-feed reason; `link.open` (the panel link's label); `link.linked`, `link.expired`, `link.invalid`, `link.disconnected` (the replies in the chat); `away.cause.sleep`, `away.cause.down`, `away.cause.update`; `away.state.<state>` (an order's or a bot's state in the away report: `filled`, `partial`, `cancelled`, `expired`, `rejected`, `closed`, `missed`, `repair`, `pending`, `trigger`, `resting`, `waiting-start`, `waiting-entry`, `entering`, `in-position`, `closing`, `cooldown`, `done`); `expires.thirty-days`, `expires.seven-days`; the phrases `locked.stops#…`, `locked.positions#…`, `allowance.requests#…`, `allowance.left#…`, `away.levels#…`.

## Delivery

Unsent messages survive a restart, but delivery is not guaranteed; Telegram can refuse a message and retries eventually stop. Messages are sent at most one every 1.05 seconds, the ones that need you first. If Telegram does not answer, goodcryptoX tries again (after 2 seconds, then 4, 8, up to 5 minutes apart) for an hour for information and a day for the rest, then gives up; Settings counts what was given up, and goodcryptoX's log has one line for each (its id and Telegram's reason, never the text). A message Telegram refuses to format is sent once more as plain text when it is an alert or needs you. Nothing that happened before you linked Telegram is sent.

## Bot messages

Grid fills include the trade, position and PnL. Range messages distinguish an exit above or below the range, re-entry, and a completed Follow move. Starts include the actual start price and range; price-triggered starts also show the activation price. Stops include the configured stop value where one caused the stop. Reinvest, investment as a total or share of the account, adopted coins, changed next-order sizes and trailing exits add lines to the relevant message. DCA entry, resize and applied-change messages include its investment and Reinvest figures.

The four Grid Notify me choices stay in place. Range, follows, resizes includes Follow and size changes from Reinvest or account sizing. Starts, stops, changes includes applied changes.

**What you do yourself sends nothing.** Launching a bot that starts now (or pressing **Start now** on a bot with a market entry), and what that launch changes on the pair's other bots, stopping it, closing its position, changing it, a market order or a Close you place, a cancel, suspending an agent: done in the panel or with a Telegram button, the result is on the page at once and no message is sent. Launching an agent's proposal yourself counts as yours. What an agent or a program does through the API on its own is told, and so is everything that happens later by itself: a start at a price or a signal, a resting order's fill, a stop condition, a follow move, a liquidation warning. A failure is always told. An actual liquidation always arrives when Telegram is linked. **Alert when the price is … from liquidation** in Settings › General › Trading (also in the Trade cog) turns proximity alerts on or off and sets their distance, on at 10% by default. Proximity is measured from the liquidation price using the last trade: one alert per approach, rearmed once the distance exceeds your selected percentage. A saved change applies at the next price check. Turning off and on keeps an approach remembered until the price leaves the selected distance; it can rearm while alerts are off. It runs only while a running bot holds a perpetual position; stopping without closing releases the alert's trade stream demand, and the retained position no longer receives bot proximity alerts. Restarting keeps the approach remembered.
