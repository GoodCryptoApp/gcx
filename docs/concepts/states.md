# What the status words mean

Every word goodcryptoX shows about an order, a bot, a position or goodcryptoX itself, what it means, and what to press. The rule behind all of them: goodcryptoX never guesses. What the exchange confirms counts; a reply that never came is "unknown", not "not placed"; and anything goodcryptoX cannot settle by itself waits for you instead of being done late at a price you did not choose. A state goodcryptoX planned (checking an order, holding new orders during exchange maintenance) is never an alarm: you are told only when something went other than planned.

`{venue}` in an account or order sentence is filled with that account's exchange name (for example, Hyperliquid). Settings paths below use Hyperliquid as the example venue.

## Errors, three levels

An error reads the same everywhere (as goodcryptoX 2.0): first the word **Error** (something went wrong; a red badge in the lists, as goodcryptoX 2.0 drew it); under it, a sentence of ours saying what it was (in a list, the word's hover; in the order's details, a line under it); and, behind that sentence, the exchange's own words, unchanged: the sentence is underlined with dots; hover over it, or tap it on a phone, to see what the exchange replied ("Bybit replied: …", with its error code where it gave one). goodcryptoX 2.0 put them behind an (i) icon that nobody understood. When goodcryptoX refused the order itself, or the exchange said nothing, there is no dotted line. An order the exchange refused, an order goodcryptoX never placed and an order that filled nothing are errors in the lists, in the order's details and in a bot's orders list (which no longer hides them as cancelled); a bot that stopped on an error shows the same three levels in its status. A take-profit, stop-loss or fired stop that the exchange refused waits for you to Retry it and says the same: its sentence in the line, the exchange's words behind that sentence in the details.

## Orders

The Status column of **Open orders** and **History** on the Trade page, and an order's details. In the lists the column shows the first word only (Checking, Unknown, Waiting, Held, Left, Error); hover it, or open the order, for the whole line below.

| You see | It means | What to press |
|---|---|---|
| **Waiting** | A stop or trailing order that has not fired, whether goodcryptoX watches it (marked *Internal*; it works only while goodcryptoX runs, [why](../trading/manual-trading.md#resting-on-the-exchange-or-watched-by-goodcryptox)) or the exchange holds it; a send waiting its turn (hover it for why); and, in a bot's orders list, a level the bot has not sent yet. An order you set to be sent later reads **Open** until its time comes; nothing is on the exchange until then. | Nothing. |
| **Waiting for {cap} market cap** | A Solana stop or trailing order set by market cap whose coin has not reached that market cap yet. | Nothing, or **Cancel**. |
| **Waiting to try again** | A Solana swap that was not placed yet ("Not placed yet, still trying") and is waiting to retry automatically (for example while the network is busy or after a slippage retry). A bot's swap your wallet cannot pay for (in any coin but SOL itself), with the wallet's balance confirming it, ends with **Error**, "Not enough funds", as soon as a route quotes it at its price, rather than waiting here. Only a stop-loss or a close sends a "Not placed yet, still trying" alert after a minute; an entry, an averaging order, a Grid level or a take-profit waiting for a price or a retry stays silent. | Nothing, or **Cancel**. |
| **Sending** | Sent to the exchange, or to the network on Solana; its answer is on the way. | Nothing: the row changes when the answer arrives. |
| **Waiting: post-only after the exchange's upgrade** | Hyperliquid refused it in the minutes after its upgrade when it takes only post-only orders; nothing was placed. goodcryptoX sends it again every 10 seconds until Hyperliquid takes it; the other orders that are not post-only wait behind it, in the order they came. | Nothing, or **Cancel**: a waiting order ends at once, nothing rests on Hyperliquid. ([The minutes after an upgrade](../reference/hyperliquid.md#maintenance)) |
| **Held: maintenance**, **Held: goodcryptoX stopped**, **Held: disk full**, **Held: checking a liquidation** | goodcryptoX decided this order, which opens or adds to a position, but holds it unsent ("Not sent", below); the details' Reason says why. | **Send now** (asked first) or **Cancel**. A bot's order shows **Bot**: answer it in the bot. |
| **Open** | Resting on the exchange's orderbook. | **Cancel** or **Repeat** if you want. |
| **Partially filled 0.1 of 0.3** | Part of it filled and at least one size step of the rest is still working. A fill within one size step of the order's size reads **Filled**. | Nothing, or Cancel the rest. |
| **Cancel requested** | goodcryptoX sent your cancel; the exchange has not confirmed it yet. | Nothing: it cannot be canceled twice. |
| **Filled** | Done. | **Repeat** or **Reverse** fill the form with it again. |
| **Canceled**, **Canceled, filled 0.1 of 0.3** | Canceled, by you or by goodcryptoX (a take-profit no longer needed), with what had filled. The details' Reason says by whom: **Canceled by user** for an order you canceled (Cancel, Cancel all), **Canceled on the exchange** for a stop removed on the exchange before it fired; hover the word in the list for the same line. A bot's order has no such line: the bot's own status says why it ended. | Nothing. |
| **Error** and a sentence | The exchange refused it, goodcryptoX never placed it, it matched nothing, or a stop (Stop Market, Stop Limit, Trailing, a bot's take-profit or stop-loss) fired and its order then failed: "Not enough funds for this order", "The order was never placed", "Nothing on the Orderbook to fill it". Nothing rests. In the order's details the sentence is underlined with dots; hover over it, or tap it, to see the exchange's own words, unchanged (for example "Hyperliquid replied: Insufficient margin to place order."). [The three levels](#errors-three-levels). | Correct what the sentence says and send it again. |
| **Expired** | Its time in force ended and goodcryptoX cancelled it. | Nothing. |
| **Checking with Hyperliquid** | The exchange's answer to this order was lost (a dropped connection, a restart at the wrong moment). goodcryptoX looks the order up by its own id, and sends nothing for it meanwhile. Usually settled within two minutes, a swap within one. Not an alarm. In a DCA bot's orders list the word is **Checking**, then **Unknown** if the answer takes longer than that. On the chart the order's line is drawn as one being sent, with no word of it. | Nothing. Details: [When goodcryptoX gets no answer](../trading/lost-answer.md). |
| **Unknown:** and a sentence | The order needs repair: goodcryptoX could not finish it by itself and holds it, sending nothing more for it, and tells you once. The sentence says why (table below). On the chart its line is grey and dotted with a warning sign, and no text of the error. | **Retry** (asked first) or **Cancel**; see below. |
| **Error:** and a sentence ("The order was not placed after 6 attempts") | goodcryptoX proved that the order's sends never reached the exchange, so it holds the order and sends nothing more for it by itself; the number is how many times it was sent. Programs read it as `status: "unknown"` with `notPlaced: true`. | **Place again** or **Cancel** (each asks first); Cancel ends it for good and History shows it **Canceled**. A bot's order: its bot's actions. |
| **Left on Hyperliquid** | You removed its account from goodcryptoX; goodcryptoX left the order on the exchange as it was, not cancelled, and no longer watches it. | Manage it in the exchange's own app. |

### The reasons after "Unknown:"

The same sentence is in the order's details and in the message goodcryptoX sends you.

| Sentence | What happened |
|---|---|
| "The order's state on the exchange is unknown" | Still no answer from the exchange two minutes after the send, or one minute after it for a swap. goodcryptoX keeps checking; if the answer comes, the order carries on from it by itself. An entry gets a message only if there is still no answer after ten minutes. |
| "The outcome of the cancel is unknown" | Your cancel got no answer, or the exchange said there was nothing to cancel and a lookup found the order neither cancelled nor filled. |
| "The stop fired but its order could not be filled" | A stop goodcryptoX watched fired and the exchange refused the order it sent: your own stop order, or a bot's take-profit or stop-loss. A bot's averaging order refused this way is one of the bot's failed orders instead: the bot goes on and **Fix failed** places it again. |
| "The exit could not be completed within the price limits." | A protective exit (stop-loss, take-profit, Close) filled nothing even 10% through the best price. |
| "The exchange hasn't said if your stop filled" | The price crossed a stop the exchange holds for you, and for two minutes the exchange didn't answer when goodcryptoX asked about it. goodcryptoX keeps asking, and this clears by itself when the answer comes. |
| "The price reached your stop, but it didn't fill" | The price reached a stop the exchange holds for you, and the exchange says it hasn't filled. This clears by itself when the price comes back and the exchange says the stop is still there. goodcryptoX doesn't see index prices, so for a stop on the index it stays until you press **Retry** or cancel the order. |
| "Not enough USDC: Hyperliquid would have canceled your other orders for it" | A bot's order goodcryptoX did not send: your balance doesn't cover it, and on Hyperliquid spot sending it would cancel your other orders on that coin. |
| "Waiting to check your USDC balance on Hyperliquid" | A bot's order waits for goodcryptoX to read your balance before it goes, because another order holds that coin. It goes by itself once Hyperliquid answers; Cancel ends it. |
| "Canceled by Hyperliquid: a newer order needed the USDC" | On Hyperliquid spot, an order your free balance does not cover can be accepted while older orders holding that coin are canceled. The order form warns you before you send such an order, and Send anyway still sends it. |
| "Canceled on the exchange" | A bot's order, or one in the lists, was removed on the exchange without a fill, by you on the exchange's own site or by one of its rules (margin, liquidation, or another reason, which the details show). Your own order says "It wasn't canceled from goodcryptoX" instead. |
| "Not enough held: sent again at the next fill" | Your take-profit, stop-loss or exit tried to sell more than you hold. On spot goodcryptoX sells what you hold at once, so you see this only when nothing was left to sell or your balance couldn't be read. It goes again when a fill changes what you hold, and by itself after 1, 2, 5 and 15 minutes, then every hour. |
| "Not enough coins to fill the order" | The same refusal a second time. A stop, a trailing stop or a bot's exit on spot that has triggered goes again by itself once the coins are free: goodcryptoX looks after 1, 2, 5 and 15 minutes, then every hour. Any other order waits for you: press Retry once you hold the coins. |
| "The exchange rejected the order" | The exchange refused a protective order, or a stop-loss of its own. |
| "Reduce only, but it would have opened or increased a position" | The exchange answered "Reduce only order would increase position" while the position was not flat. |
| "The exchange refused the new size" | goodcryptoX re-sized a take-profit or stop-loss after a fill, twice, and the exchange refused it. |
| "The change and the restore were refused: nothing of this order rests" | A change to the order failed both ways: the change was refused, and putting the old order back was refused too, so nothing of this order rests on the exchange. |
| "A fill was reported but its details have not arrived" | The exchange said the order executed, usually a market order, and its fills did not arrive within 3 minutes, though goodcryptoX asked the exchange for them three times. The order waits: a later fill closes it, **Refresh** on its details asks the exchange again now, and **Retry** sends only the rest. |
| "Sent 4 times, never placed" (after **Error:**; the number is the order's own count of sends) | Earlier versions only: goodcryptoX sent this order that many times; each answer was lost and each send was proven never placed, so none reached the exchange. This version keeps sending such an order by itself and sends one an earlier version left here at its first start. |
| "The order was found on the exchange" | goodcryptoX had concluded this order was never placed, but it turned up after all; goodcryptoX treats the one found as the order. |
| "The exchange returned an unrecognized error" | An answer goodcryptoX has no rule for. |
| "The order was never placed" | The exchange proved it never received the order. Mostly goodcryptoX is already sending it again by itself; it waits for you only when a second send could double it (another send of the same order is still live). |
| "Needs a look (…)" | A reason that has no sentence yet; the word in brackets is goodcryptoX's own name for it. |

**What to press.** The order's details say what went wrong; point at the sentence to see what the exchange said. To ask us for help, press **Send to goodcryptoX** in Settings › General › Privacy & security › Reports to goodcryptoX ([Cases](../reference/cases/README.md)). On the order's row and in its details:

- **Retry** sends the order again as it stands (a cancel of it whose answer was lost is sent again instead, and the order goes on once the exchange confirms it). It is asked first. It is refused while a send of the order still has no answer ("goodcryptoX is still checking with the exchange; wait for the answer."), so an order whose sentence is "The order's state on the exchange is unknown" shows only Cancel. An order that opens or adds to a position is re-sent only while goodcryptoX may send new orders (not during exchange maintenance, a full disk, a start or a stop).
- **Cancel** cancels it: what rests on the exchange is cancelled there, and the order closes.

A bot's order in repair shows **Bot** and is answered in its bot (below). The same buttons are in the API: `POST /api/v1/orders/{id}/resend` and `/cancel` ([API](../reference/runtime/api.md)).

### "Not sent"

When goodcryptoX holds an order it decided but did not send, it tells you with one of these, and a bot's details show the same reason on a **Not sent** line:

Only an order that opens or adds to a position is ever held; exits and cancels go (during exchange maintenance they wait and go by themselves when it ends). After any gap nothing is held: what came due meanwhile is sent when goodcryptoX is back ([After goodcryptoX was off](../trading/missed-orders.md)).

- "Not sent: goodcryptoX stopped before sending it." It was decided while goodcryptoX was stopping (a quit, an update); the next start sends it by itself.
- "Not sent: the disk is full." Free space: it goes by itself once there is room, or cancel it. While the disk is full goodcryptoX sends nothing at all (a line on the page says so); everything that waited goes by itself once there is room.
- "Not sent: Hyperliquid was in maintenance when it was due." It goes by itself when the maintenance ends, however long it waited.
- A bot's order only, with no message: "A liquidation was being checked when it was due." The exchange liquidated part of the account's position in that coin, and goodcryptoX was still booking it. The order goes by itself once the liquidation is booked, unless the liquidation stopped the bot.

The message names the order: "The DCA Avg.1 on ETH perp was not sent: the disk is full. It goes by itself once there is room, or cancel it." The other messages end "Send now or cancel". The order's row reads **Held**, with the reason in short on hover (above), with **Send now** and **Cancel**. **Send now** sends it once, as it was written down, and is refused while goodcryptoX may not send new orders yet (the maintenance, the disk, a stop). **Cancel** ends it where it is: nothing is sent to Hyperliquid. For a bot's held order, use its **Stop** or **Close pos.**. In the API: `POST /api/v1/orders/{id}/send-now`.

## Bots

The Status column of the **Bots** list (the word, with its line under it on hover; the list and the details say the same word) and the top of a bot's details.

| You see | It means | What to press |
|---|---|---|
| **Waiting** · Waiting for entry order | A Manual bot about to send its entry. | Nothing. |
| **Waiting** · Waiting for entry signal | A Signal bot waits until every ticked period agrees; its details show each period's rating. | Nothing. |
| **Launching** · Starts 03 Oct, 14:00:00 | It starts at the time you set. | **Start now** to start at once. |
| **Running** · Buy (3/11 avg., iter.: 2) | In a cycle: averaging orders filled of planned, and the cycle's number. A warning look (a yellow dot in the list) means an averaging order failed; the word stays Running. | **Fix failed** sends the failed averaging orders again. |
| **Cooldown** | Between cycles, waiting out the cooldown you set. | Nothing. |
| **Stopping** · Closing the position | Stop or Close pos. is closing its position. | Nothing. |
| **Completed** · Take Profit triggered, Stop Loss triggered, Ended at its end time or cycle count | The bot ended as set (no Repeat after it). | **Copy** fills the form with its settings. |
| **Completed** · Ended: the fee in the coin left less than one size step, which cannot be sold | A spot bot whose last coins are below the smallest amount the exchange sells; they stay in your account. | Nothing. |
| **Stopped** · Manual cancel, Position closed | You stopped it, or closed its position. | **Copy** if you want it again. |
| **Error** · Liquidated by the exchange | The exchange liquidated its position; the bot stopped and what is left is yours, unprotected. | **Close pos.** sells what is left, or set a stop-loss. |
| **Error** · Auto-deleveraged by the exchange | The exchange auto-deleveraged the position (closed it against an account it liquidated); the bot was charged its share and stopped, its PnL with its own sign. | **Close pos.** sells what the bot still counts. |
| **Error** · "API wallet unknown to the exchange: expired, replaced or revoked" (the exchange's own words, "User or API Wallet … does not exist.", behind the sentence) | The exchange refused one of the bot's orders because the API wallet expired or is no longer approved; the bot stopped as goodcryptoX 2.0's did on an error: its orders cancelled, its position closed only if **Close position on stop** was on. | Use **Replace API wallet**, then start a new bot; **Close pos.** sells what is left. |
| **Needs repair** and a sentence | The bot keeps its take-profit and stop-loss working but takes no new risk (no entry, no new cycle) until you choose. | Its three choices, beside its usual buttons (below). |

A bot that needs repair says why:

| Sentence | What to press |
|---|---|
| "The exchange refused the entry order." | **Retry** tries the entry again (the same word in a Telegram message), or **Stop**. |
| "The account's {venue} request allowance is too low for this cycle." | **Retry** once the allowance allows it, or Stop. |
| "The exchange shows no position while the bot holds one." (on two checks 90 seconds apart) | **Accept the exchange's position** takes the exchange's word and ends the cycle; **Close position** closes the position. Its take-profit and stop-loss stay until you choose. |
| "Waiting for a new API wallet" / "Waiting for a new API key" | The signing API wallet or API key expires in under 24 hours. Use **Replace API wallet** or **Replace API key** in Settings › Accounts › the account’s exchange ([Safety and keys](safety.md#the-api-wallet)); the bot resumes once the replacement is usable. Or **Stop** the bot; a cycle under way keeps its take-profit and stop-loss. |
| "An order of this bot needs a decision." | One of its orders is in repair (the reasons above): **Retry** sends the stuck orders again, **Close position** closes. |

**Account held for a newer version.** If you roll back to an older build of goodcryptoX and an account carries records written by the newer version, launching or editing a bot on that account is refused with "Update goodcryptoX to trade on this account" until you update again ([Going back to the previous build](../updates.md#going-back-to-the-previous-build)).

**The position differs from the exchange's.** In a bot's details, the Position section shows the exchange's own position beside the bot's. When they differ (you traded the coin by hand, or another bot trades it), a red **Exchange** line says so, with "Bots 1.2 · they differ" under it. Nothing is changed. Nobody is paged, unless the bot has **Only this bot trades this pair** on: then you are told once, and its row in the list shows the yellow warning icon with **Mismatch** ([DCA bot](../bots/dca.md)). **I know why** hides the line until the difference grows; **It should not differ: report it** writes the difference into goodcryptoX's log (to send it to us, use **Send to goodcryptoX** in Settings › General › Privacy & security › Reports to goodcryptoX).

## Take-profit and stop-loss on a position or an order

*The My trades list comes to the panel in a later version.* Each block is a row of [My trades](../trading/trades.md): **Waiting** (on an order that has not filled), **Open**, **following position**, **Repair** (one of them needs you, or the exchange shows no position under them: cancel them if the position is really gone), and **Done** with how it ended.

## goodcryptoX itself

| You see | Where | It means | What to press |
|---|---|---|---|
| **Starting** | Settings › General › Installation | goodcryptoX is opening its records, rebuilding every order and bot from them, then checking with the exchange what happened while it was off. Nothing new is sent meanwhile; while it checks, your cancels and Close still go. | Nothing. |
| **Running** | the same | All is well. | Nothing. |
| **Stopping** | the same | goodcryptoX finishes what is under way before it stops or updates. | Nothing. |
| **Stopped** | the same | goodcryptoX is not running. | Open goodcryptoX from the menu bar. |
| "Hyperliquid maintenance since 08:02" | top of the Dashboard and the Trade page | Hyperliquid says it is in maintenance, and goodcryptoX sends it nothing until it ends. A new order that opens or adds to a position is refused, with the same sentence on the order form's button; what goodcryptoX itself would send (a stop entry that fires) waits; a Close, a cancel of an order of goodcryptoX's, a bot's Stop, a stop-loss or a take-profit is taken and waits too; margin, leverage and the cancel of an order placed outside goodcryptoX are refused until it ends; nothing resting is cancelled; you are not paged (except once for an order sent just before it with no answer yet, which shows in repair until the end settles it). Everything that waited goes by itself when it ends, in the order it came. | Nothing. ([Maintenance](../reference/hyperliquid.md#maintenance)) |
| **Hyperliquid maintenance**: "Since 08:02 · waiting: 3", then "Ending · waiting: 3", then "Ended at 08:14, after 12 min" | the Dashboard's "Needs your attention" | goodcryptoX checked 60 seconds after Hyperliquid's status named maintenance that it is real, and then that it really ended (5 seconds after the status cleared: the status, the prices, your resting orders). A line names what did not match: "Status says maintenance, trading goes on" (Hyperliquid trades; what waited goes), or "Orders being looked up: 2" (orders goodcryptoX left resting are missing from Hyperliquid's list; goodcryptoX looks them up). While it lasts, goodcryptoX sends nothing and the orders resting on Hyperliquid stay; the minutes after the end take only post-only orders, and the others go again every 10 seconds. Telegram says the start and the end when you have an open order or a bot on Hyperliquid. | Nothing, or **Done** to hide it. |
| "This computer's clock is 6.0 s behind {venue}'s." | the same | goodcryptoX uses the measured difference when signing orders. | Set this computer's clock to automatic (network) time, or sync it now if it already is. |
| "API wallet expired" / "API key expired" | under Buy, Sell and Launch on the Trade page | Expiry alone leaves the send available. The exchange answers the request; an actual refusal follows the ordinary order or bot error/repair path. Cancels, exits and Close continue. A bot already waiting for replacement keeps that wait until replacement or Retry. | **Replace API wallet** / **Replace API key** opens replacement for the affected account. |
| "Your API wallet for … is no longer approved on {venue}: renew it in Settings." | the Trade page, under Buy, Sell and Launch | The exchange no longer lists the API wallet: new sends stay disabled until approval is restored. This is distinct from an expired date. Other accounts’ keys stay independent. | **Replace API wallet** (Settings › Accounts › the account’s exchange; [Safety and keys](safety.md#the-api-wallet)); fund the main account first if the exchange no longer lists its wallet because it holds nothing. |
| **Allow builder fees to enable trading** (an order or bot refused: "Approve the builder fee on this account to trade.") | the Trade page, under Buy, Sell and Launch; the API and agents get the sentence | The account's builder fee is not approved, so goodcryptoX takes no new order or bot on it; cancels, Close, exits and Stop still work, and a running bot goes on. | **Fix**: approve it in Settings › Accounts › Hyperliquid (**Allow builder fees**). |
| "{venue}'s instrument list could not be read." | the same | A start-up check goodcryptoX repeats every 30 seconds; meanwhile a new order or bot is refused with "The market list has not arrived from {venue} yet; goodcryptoX keeps trying.". | Nothing; check the internet connection if it stays. |
| **goodcryptoX is locked** | every page | The key store waits for its passphrase; goodcryptoX signs nothing. | Type the passphrase, **Unlock** ([Safety and keys](safety.md#the-key-store)). |
| "Reconnecting", "Offline since 14:02", "No connection", "goodcryptoX has no internet", "Not signed in: …" | bottom right corner | The browser's link to goodcryptoX. | [Signing in and staying connected](../panel/signing-in.md). |
| "No data from Hyperliquid since 14:02" | orderbook, trades | The exchange's feed for that coin stopped; the last values are not shown as current. | Nothing; it comes back by itself. |
| "Price feed delayed", "Price feed live", "Trading halted" | Telegram | The prices goodcryptoX's stops and bots need: late, back; the exchange halted a market. ("No price" and "Stops unchecked" are no longer sent.) | Nothing. |
| **unavailable**, **as of 14:02**, "Not up to date" | lists, Dashboard, Settings | goodcryptoX could not read an account, or the last reading is late. It never shows "nothing" when it does not know. | Nothing. |
| A green, yellow or red dot on the goodcryptoX mark | Mac menu bar | Green: all is well. Yellow: something to look at, no rush. Red: something needs you now. | Open the menu: its first line says what ([Installing goodcryptoX](../install.md)). |

The words on an account's card in Settings (OK, Checking..., Key Error, the API wallet's expiry, the builder fee) are explained in [Safety and keys](safety.md) and [Connecting your Hyperliquid account](../panel/connect.md).
