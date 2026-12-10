# Take-profit and stop-loss on what you hold

Use **Modify** to attach a take-profit and a stop-loss to an order you placed in goodcryptoX, before or after it fills; on an order that has filled and has no take-profit or stop-loss, the same button reads **Attach TP/SL**. To attach exits directly to a futures position you already hold, however you opened it, use the [API](#for-developers-and-agents). See [Where a stop rests](take-profit-stop-loss.md#where-a-stop-rests) to choose who holds each exit.

The form shows **Stop Loss** first. **SL type** offers **Market** and **Trailing**. With both exits on and a market stop-loss, **Follow TPs** is the last Stop Loss row, after **SL timeout** and above the **Take Profit** switch. **TP type** offers **Market**, **Limit** and **Trailing**.

The DCA form uses the same take-profit types. See [the bot's stop-loss](../bots/dca-setup.md#stop-loss) for how it follows the bot's position.

The take-profit and stop-loss block is the order form's, field for field ([how it reads](take-profit-stop-loss.md)): several targets with their shares, market, limit or trailing take-profit, a stop-loss by percent, by distance, at a price or as the loss you accept, Follow TPs, a trigger timeout. How each part behaves (sizes, levels, rounding, trailing, Edit) is in [Order primitives](../reference/orders/primitives.md#take-profit-and-stop-loss-tpsl).

## On a futures position

- **One per coin and account.** A second is refused and names the first ("ETH has a take-profit and stop-loss on the position already (x1): use Edit TP/SL"). On orders you can have as many as you like.
- **Sized from the position as the exchange reports it** when you set them: goodcryptoX reads your position and its entry price fresh. If the read fails you are told the position is unknown; it is never taken as zero.
- **Measured from your entry.** If you bought ETH at 3,000, a 5% take-profit is at 3,150. If the price is already 3,300, the API warns you. To proceed, send the request again with the warning in `overrides`.
- **Reduce only is on by default.** To choose otherwise for these exits, set `bracket.reduceOnly` in the request.
- **They follow the position while goodcryptoX runs.** Say you're long 1 BTC at 100 with a take-profit of 10% and a stop-loss of 5%. Buy 1 BTC more at 120 and you hold 2 BTC at an average of 110. The take-profit is now for 2 BTC at 121 and the stop-loss is for 2 BTC at 104.50. Trailing levels and a stop-loss set as an expected loss also follow the new average.
- **A DCA bot on the coin** prompts a warning when you set exits for the position. The exits can close the bot's coins, including coins the bot buys later, and distort its PnL. To proceed, send the request again with the warning in `overrides`.

### When they end

This table covers exits held in goodcryptoX.

| What happens | They | You hear |
|---|---|---|
| A goodcryptoX order closes the position (Close, your sell, the take-profit or the stop-loss itself) | end | nothing |
| The position is closed outside goodcryptoX (the exchange's app, another tool) | end | one alert: "ETH position closed outside goodcryptoX (x1); its take-profit and stop-loss ended" |
| The position changes side (long to short) | end, nothing is sent | one alert: "ETH position reversed (x1); …" |
| A liquidation, even of part of it | end | a page: "ETH position liquidated (x1); …" |

A later position on the coin does not bring them back; set new ones. Cancel ends them yourself.

### What goodcryptoX checks against the exchange

For exits held in goodcryptoX, the app compares your position with the exchange when it starts. If the difference persists, goodcryptoX tells you and leaves the exits for you to review. To size them to what you hold now, cancel them and set them again.

## On an order

**Attach TP/SL** (in the panel, the order's **Modify** with a switch turned on, or **Attach TP/SL** on a filled order that has none; for the API and agents, `POST /api/v1/exits`) on an order goodcryptoX placed that is open, partly filled or filled. On an order, the take-profit and stop-loss are placed **only once the order has filled in full**, sized from all its fills and levelled at their average price; nothing is placed for a part. **The consequence:** an order that fills only in part and then ends (you cancel it, its time in force ends, a market order's rest is cancelled) leaves what filled **without a take-profit and stop-loss**, and you are told once: "0.4 ETH filled, the order cancelled; no take-profit or stop-loss was placed." Set them on the position then if you want them (above). Refused, as goodcryptoX 2.0 refused them: an order of a bot (its take-profit and stop-loss are the bot's), a take-profit or stop-loss itself or a Close, an order that ended without a fill, and an order placed outside goodcryptoX (goodcryptoX 2.0 refused those too). An order that has them already: change them in its Modify (the API: Edit).

## Their own time in force

The block has its own **Time in force**, one for both (goodcryptoX 2.0 had none). The form uses the Settings › General › Trading default, one year unless you choose another finite duration or **Custom**. A preset duration counts from the moment the order filled in full (on a position, from when you set them), never from when you placed the order. Custom keeps its exact calendar deadline. The form and the API refuse a Custom date before the order’s own expiry (a market order’s is when it is sent); equality is allowed. A Custom date more than one year after it (on a position, or an order already filled, more than one year from now) is a warning: the form keeps its line red and offers Send anyway, and the API answers 422 until the warning is named in `overrides`. When it ends, every take-profit and stop-loss of the block still working is cancelled and you are told once ("Its take-profit and stop-loss reached their time in force and were cancelled."). The order's own time in force never applies to them. In the API: `bracket.timeInForce`, in milliseconds, or `bracket.cancelAt`, UTC milliseconds, never both. An older reader ignores `cancelAt`; new API and MCP submissions with neither field use one year, independent of the panel’s Settings value. Received durations or dates override that default. The API and MCP refuse a TP/SL duration over one year with HTTP 400 and the limit message; nothing is silently cut. Old journal rows without either keep their meaning and still live until cancelled.

## When one fires

The flow below is for an exit that rests in goodcryptoX. For an exit held by the exchange, see [If the exchange refuses or cancels an exit](take-profit-stop-loss.md#if-the-exchange-refuses-or-cancels-an-exit).

A stop-loss or a market take-profit that fires is a market order, priced from the book when it is sent, at most 25% from the best price (see [Market orders](market-orders.md)). **If the book fills only part of it, goodcryptoX sends the same stop-loss or take-profit again for the rest, and again, until nothing is left or the exchange refuses**; each send is priced from the book at its own moment, at most 25% away, with no total limit. Each send for the rest shows as one more Stop Loss (or Take Profit) row under your order, "For the rest", and the order's mark counts it: "+2 SL", "+2 TP". While any of its orders is being sent it cannot be cancelled ("This stop has triggered; its order is being sent."): each ends within moments by itself. If the exchange refuses the sale because the account **holds less than it sells** ("Reduce only order would increase position" on futures; "Insufficient spot balance" on spot: a fill not reported yet, coins sold by hand, or held by another resting order of yours), the order does not end: it waits in **repair** with the exchange's words and you are paged once. When a fill changes what is held (a take-profit's fill reported late, any of the order's exits filling), goodcryptoX sends it once more by itself, for what is held now; if that is refused too, it waits for you. **Retry** checks your coins (or your position) and sells what is there, or, when there is nothing, ends the order refused with a **Not fully closed** row on the Dashboard. A part below 10 USDC beside a larger position **cannot be closed**: the order ends refused with the exchange's words, you are told, and a **Not fully closed** row appears on the Dashboard. Any other refusal (no liquidity within the bound, the price moved, an error goodcryptoX does not know) puts the order in **repair**, with the same Dashboard row: **Retry** sends the rest again when you choose. TP/SL set before this version keep the old rule: one order, the rest reported.

## On spot: a stop-loss beside a Limit take-profit

If your spot limit take-profit holds the coins and your stop-loss rests in goodcryptoX, the app cancels the take-profit before the stop-loss can sell. goodcryptoX sizes the sale from the fills the exchange has reported.

- **A small delay:** the stop-loss's sale leaves one request after the cancel, so its price may be a little worse.
- **In unlikely cases it may not execute:** if the exchange's answer to the cancel is lost, nothing is sold, the take-profit is shown in repair and you are paged; **Retry** on it sends the cancel again, and the sale follows its confirmation.
- **A fill reported after the cancel:** if the take-profit sold part at the last moment and the exchange reports that fill only after it confirmed the cancel, the sale goes out for the whole and is refused ("Insufficient spot balance"); the stop-loss waits in repair and you are paged once. When the fill is reported, goodcryptoX retries for the rest by itself, once, and the stop-loss ends with what it sold; under your order it shows as two Stop Loss rows, the refused one with its size and the exchange's words, then the one for the rest ("+2 SL"). If no fill comes (the coins were sold by hand), **Retry** checks your coins and sells what is there, or ends the stop-loss refused when there are none.

## From the order's page

The order's take-profit and stop-loss change in its **Modify**, the order form itself filled in with the order as it is now (see [Change an order](manual-trading.md#change-an-order)): the form's own take-profit and stop-loss block shows what is set now (a take-profit or stop-loss you cancelled is gone from it and never comes back), both switches off when there is none. Switch either on or off, change a type, add or remove a target with **+1 TP** and **−1 TP**, move a level or a size, tick **Reduce only** on or off for all of them (on futures; a new order takes Settings' default), and change the order itself in the same Save: both are applied or neither. The block changes while the order is open, and once it has filled until one of them fills, fires or a trailing take-profit starts to trail; after that each one still working changes on its own page, in its **Modify**: its type (with its level or distance in the same change), its level, a trailing take-profit's or stop-loss's distance, a trailing take-profit's minimum profit while it waits, a stop-loss's trigger timeout and Follow TPs, and the time in force of all of them; never its size, which is the order's, nor Reduce only, which is one setting for all of them. Pressing **Chart** on a take-profit or stop-loss, from its row or its page, draws its lines (a trailing take-profit's **Activate**, a stop's trigger) and brings them into view. **Save** asks once, "Apply these changes to the order?", with a line for each change, each level in its own unit ("Take profit 2 to 11%"); **Do not ask again** turns the question off (Settings › General › Trading › Confirmation dialogs › Changing an order). A warning (a level already crossed, a date more than a year away) shows under the form, and **Save** sends it anyway. While the order is open nothing goes to the exchange: the take-profit and stop-loss are a plan used at the fill; if the exchange refuses the order's change, the plan before the Save comes back with the old order.

## Edit and Cancel

A change of the block sends it whole again, on a position or an order, at any time: what is still working is re-sized from what is held, a target that filled is never sent again (targets are positional: list every target still set, filled ones included, in their order; one you cancelled is no longer among them). A change of a take-profit's or stop-loss's kind (its type, trailing distance, minimum profit, trigger timeout or reduce-only) is one edit, as in goodcryptoX 2.0: the old one is cancelled, and the new one goes to the exchange once the cancel is confirmed. A trailing take-profit or stop-loss whose **distance alone** changes keeps trailing from where it got to: a stop that trailed up to 80 at 3% (77.60) moves to 78.40 at 2%, from the extreme it reached, not from the entry; one still waiting starts its wait again from its entry. A narrower distance can put the stop past the price: it then fires at the next price. A distance changed together with the minimum profit or reduce-only is a change of kind (above). Refused: once they have ended; and adding back one of the same kind that is still being cancelled on the exchange, which names it. **Cancel** ends every take-profit and stop-loss of the block still working.

## My trades

Every take-profit and stop-loss block is a row of [My trades](trades.md), with its profit and loss.

## For developers and agents

`POST /api/v1/exits` with `{requestId, subject, bracket, overrides}`, `subject` either `{order}` or `{position: {sourceId, instrumentId}}`; `POST /api/v1/exits/{id}/edit`; `POST /api/v1/exits/{id}/cancel`. Schema [exits-command](../reference/schemas/exits-command.schema.json); answers and refusals in [Local API](../reference/runtime/api.md). The `my-trades` topic carries the rows ([schema](../reference/schemas/my-trade-row.schema.json)).
