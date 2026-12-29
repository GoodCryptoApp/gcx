# Running a Grid

<!-- Source: the monitoring and FAQ sections of https://docs.goodcrypto.app/perp-dexs/bots/grid-bot, rewritten for the 3.1 details page. No old funding, stop or spot-mode assumptions are carried over. -->

Once goodcryptoX's Grid bot runs, you follow it in the Bots list on the Trade page and in its details, and you can change its range, levels, sizing, Follow, trailing exits and stops while it trades.

On **Trade**, open **Bots**, choose **Grid**, then click your bot. The row shows its mode, position, realized and unrealized PnL, and APR. **Trades** counts completed round trips; the filled-order count below it also includes openings. Click a heading to sort. The row offers **Stop** while the bot runs and **Copy** once it has stopped, then **Chart**. **Copy** fills the form with this bot's settings.

<figure><img src="../pictures/grid/running-1-bots-list.webp" alt="The Bots list on Grid, the arrow at the Trades column" width="563"><figcaption></figcaption></figure>

The details show your account, pair, bot name, status, position and total PnL. To name the grid or add a note, press the pencil beside its title: the name and the note open together, with one Save. On a coin that taxes every buy and sell, a short line under the account and pair says so ("3% buy/sell tax"). Point at it to read it in full. Work down through Parameters, Profitability, Position, Progress, Notifications, Open and Activity.

An update restarts a trailing exit left stuck by an older build if every attempt is confirmed unfilled. The Grid starts a fresh trail from the current price. An unresolved or partly filled attempt stays in Needs attention.

## Change a setting

Open **Parameters**, choose a setting and edit it. Confirm with ✓ or Enter; × or Escape cancels. Use [Grid setup](grid-setup.md) for the meaning of each field.

<figure><img src="../pictures/grid/running-2-parameters.webp" alt="A Grid's Parameters with Levels being edited, the arrow at the tick" width="300"><figcaption></figcaption></figure>

You can change the range, levels, sizing, Follow, trailing exits and stops while the grid runs. For example, changing **Grid top** from 110 to 115 changes the upper bound. Check **Grid bottom**, **Levels**, **Between levels** and **PnL per level** together before saving: a new bound changes the trading range and may change the gaps or exposure.

The **+ level** and **− level** controls add or remove a level at that edge. Confirm the proposed change with the tick, or cancel with the cross. Review the new funds requirement before adding levels.

A change to **Grid top**, **Grid bottom**, **Levels** or **Between levels** keeps your **Investment** and changes the **Level size**. The **+ level** and **− level** controls keep the **Level size** and change the **Investment**.

A change that moves other figures asks first. **Grid top**, **Grid bottom**, **Levels**, **Between levels**, **Investment**, **Level size** and the **+ level** and **− level** controls each change the figures that depend on them and move orders. After the tick, a **Save changes?** window shows the figures that change, before and after, how many orders are new, resized or canceled alongside **Unchanged orders**, and the new **Approx. margin** (**Funds needed** on spot) and **PnL per level**. **Save** applies the change; **Cancel** returns the setting to its value. So does a lower entry price on a waiting Grid on a coin-margined contract with the size in USD: the same size takes more of the coin there. Every other setting saves when you confirm it.

For a Grid launched by market cap, edit **Grid top** and **Grid bottom** in market cap. The Grid keeps the unit it was launched with. Check the before-and-after orders and funds in **Save changes?** before applying the new range.

**Entry condition** and **Grid mode** record how the grid started. While waiting, you can edit the entry price or signal conditions. A range set in percent moves with the entry price: your **Investment** stays the same and the **Level size** changes. On a coin-margined contract with the size in USD it is the other way round: the **Level size** stays the same and the **Investment** changes, and an entry price that raises it asks first. Once it starts, use the live settings to adjust the trading plan.

A newly launched Grid that needs a starting trade waits for that trade before placing its levels. If it can start from coins you already hold, the levels go live once the Grid takes those coins into its position. If the starting trade ends with no fill and the Grid took in none of the coins you already held, the Grid stops before its levels go live.

Changes take effect immediately. A PnL target, PnL stop-loss, or drawdown limit already reached can stop the bot as soon as you save; a price stop (**Stop above** or **Stop below**) saved past the market is judged at the next trade. Changing **Max drawdown** starts its peak from total PnL at that time.

When an agent edits a running Grid it created (by Modify or the **+ level** / **− level** controls), goodcryptoX checks the key's limits against the openings the change actually creates or alters (and against **Max per bot** and the bots' **Max 24h volume** when the change raises Investment) in one step. If over, the whole change is refused before anything is canceled or saved; a stop-only change is never blocked for orders it does not send. See [Trading keys — Its bots](../agents/README.md#its-bots).

With Follow on, review **Up to** or **Down to** as well as the range. Without a Follow limit, that direction has no price stop. Turning Follow off leaves the grid trading in its current range.

## Profitability

**Total PnL** is **Realized PnL** plus **Unreal. PnL**. If you have 20 realized and −30 unrealized, the total is −10 before closing fees. Open Realized PnL for trading result, exchange fees and, where they apply, platform fees and funding. With [Profit in](grid-setup.md#profit-in) on the coin, Realized PnL and **Grid profit** read in the quote with the kept coins at their value when they were kept, and one row under Realized PnL, for example **SOL kept**, shows the coins with that value in brackets: "0.0909 SOL (10.00 USDC)". With nothing kept there is no row. The coins are yours: later changes in their value belong to your balance, not to the grid.

On tokens that charge a transfer tax, **Token tax** shows the tax from both buys and sells in the bot's quote currency. It is split out of the fee total and is already included in Realized PnL. Zero tax adds no row. A tax without a known value reads **Unknown**; a partially valued total carries **≈**.

<figure><img src="../pictures/grid/running-3-profitability.webp" alt="Profitability with Realized PnL opened, the arrow at its chevron" width="430"><figcaption></figcaption></figure>

**Trailing exits** shows what completed trailing exits earned compared with Limit exits at their levels, after fees. 4 means four more in the quote currency; a negative figure means trailing earned less. On a grid that keeps its profit in the coin it reads in the coin, with its value in brackets: "0.0045 SOL (0.45 USDC) against limit exits". On Solana, where exits swap at market rather than resting as limit orders, the label reads **against plain exits**.

Choose a base under **Invested** or **Own funds**:

- **Initial** — investment when the grid started.
- **Current** — what it is set to use now.
- **Average** — funds used on average over running time.

Own funds, on perpetuals, is what the bot needs from your account to reach its stop loss, worked out as **Approx. margin** is on the form. **APR** projects the realized return on Invested over a year; **ROE** does the same on Own funds. PnL percentages use Current. The chart shows realized PnL bars and an APR line.

The chart opens on All, which starts with the bot: hours on its first day, then days up to 30, weeks up to 13, thirty-day months up to 13, then years.

7D, 30D, 90D and 1Y show up once your bot has run longer than each period.

The 7D and 30D ranges use 24-hour days, 90D uses seven-day weeks, and 1Y uses thirty-day months. Each bar shows the date it ends on, including the days inside an opened week or month. The 90D and 1Y tooltips show both ends of each span, with a year on each date outside the current year. While the bot runs, range boundaries move once a minute and the newest bar takes bookings made in that minute. A stopped bot's ranges count back from its exact stop time. The oldest bar takes the remaining time. All counts from the bot's start. W1 is its first seven days, M1 its first thirty days, and Y1 its first 365 days. Press a week or month to see the days counted from the start of that bar, or a year to see its thirty-day months. Press the arrow to go back. Treat APR as a comparison, not promised earnings.

The bot's result covers its trades; your exchange's position figures cover the account position. Compare total results and the position still open when assessing performance.

Reinvest or account sizing can change future openings while older orders keep their sizes. The reinvested line shows profit included in current quote-sized openings, including losses; it is absent with % of account.

### Outside round trips

**Outside round trips** is the trading result from sales and purchases that did not belong to a completed Grid round trip. It is separate from the profit on matched opening and closing levels. Read it alongside the other Realized PnL components, fees and funding; completed round trips alone do not describe the grid's whole result.

## Position and Progress

**Bot position** is this grid's share: it could hold 0.1 ETH within your account's 1 ETH. **Account position** shows the whole size when it differs. **Average** is the account's average entry on perpetuals, the bot's on spot.

<figure><img src="../pictures/grid/running-4-position-progress.webp" alt="A Grid's Position and Progress" width="430"><figcaption></figcaption></figure>

Check **Liquidation**, **Leverage** and **Margin** on perpetuals. A leverage change affects the whole position and resizes unfilled account-percent openings; positions and closing orders keep their sizes.

**Progress** shows trades, filled orders, runtime and start or ending time. It also names a price or signal the grid is waiting for.

### Levels before liquidation

**No level between the price and liquidation** means the current price can reach the account position's liquidation price without first reaching another grid level. Check the position, its margin and your stops. A level before liquidation is not a guarantee against it: fills, funding and the rest of the account can change the outcome.

## The trading chart

Press **Chart** to see the grid on the price chart and fit its range, stops and open orders into view.

<figure><img src="../pictures/grid/running-7-chart.webp" alt="A Grid on the chart, the arrow at Chart" width="563"><figcaption></figcaption></figure>

- Level lines mark the prices in the range.
- Buy and sell order lines use their side's colours.
- Fills mark where orders traded; filled order lines end at those points.
- A live trailing exit shows its solid path to the current candle and its dotted trigger line from there. After it ends, its level is dotted from placement until trailing started, followed by its path to the fill.
- Stops and Follow limits show where the plan can end or move.

A size label shows a level whose size changed. Use it to see differences after Reinvest, account sizing or an edit. Watch the range's edges as well as completed trades: a growing position there may matter more than frequent small profits.

## Orders and notifications

**Open** shows active orders and starts expanded. Select **Open** to fold the list and bring **Activity** closer. Select it again to see your open orders. goodcryptoX remembers your choice in this browser. A bot launched before 3.2.1 places the orders it had held back for the exchange's minimum when it first runs on 3.2.1 or later. Use **Show all** to see the rest. **Activity** shows filled orders and limit orders the exchange confirms it canceled for margin, liquidation or auto-deleveraging. A canceled order shows the quantity filled so far. **Show funding** includes the bot's funding payments and **Show more** opens more history.

<figure><img src="../pictures/grid/running-5-orders.webp" alt="Notifications, Open and Activity of a Grid, the arrow at Show funding" width="300"><figcaption></figcaption></figure>

A row can read **Sell 1 SOL × 101.00 · 0.91 USDC**. Open its order card for fills, fees and times. **Closed** or **Closed by** links the paired orders; open one to inspect the other half of the trade. Liquidation and auto-deleveraging appear as **Liquidation** and **ADL** in red.

On Solana, a level's swap may land with less input spent or output received than planned. When it receives coins, the swap shows **Filled** and the Grid counts the actual spend and receipt. There is no resting remainder. With **Profit in the coin**, each completed exit counts what it kept at the time of the swap. Those kept coins belong to you and sit outside the Grid's position.

<figure><img src="../pictures/grid/running-6-order-card.webp" alt="An order's card, the arrow at the link to the order it closed" width="430"><figcaption></figcaption></figure>

On Hyperliquid spot, while you have other orders on the same coin, the bot places its limit orders as post-only, so one your balance doesn't cover is refused instead of canceling your other orders. One that would fill at once goes again as an ordinary order after goodcryptoX checks your balance.

Choose your four notification switches here. **Stop** offers the position-close choice. **Copy** fills a new form without launching. A finished grid keeps Copy and Chart; close a remaining position from **Positions**.

## What goodcryptoX tells you

Use **Every order**, **Every PnL change**, **Range, follows, resizes** and **Starts, stops, changes** to choose routine messages. Automatic fills, Follow moves and stops can reach you on Telegram. Errors and problems needing a decision always arrive.

If **Count the open position** is on and goodcryptoX has no price yet for the position the grid holds, it can't work out total PnL, so Take profit, Stop loss and Max drawdown on total PnL can't fire. If any of them is on, you get one message when that starts. They work again by themselves once the price arrives. Price stops are not affected.

## When the bot needs you

A failed order does not stop the grid: the rest keeps trading, and the level is free for the grid's next order there. [When an order fails](../trading/order-errors.md) explains each refusal.

### Failed orders

When an order is refused or canceled for money, the grid puts it back by itself once its own trades free the money: nearest the price first, at most three times a level an hour. Money from anywhere else (a deposit, another bot) is used only when you press **Fix failed**.

When an exchange refuses a new order because your position limit at this leverage is reached, the grid keeps the rest trading, its exits too, and that order waits. Close a position or lower the leverage, then press **Fix failed**. An order goes by itself only when the money the grid freed with its own sales covers it, and something changed on that market: one of its sales, a position you close (on the exchange too), an order you cancel in goodcryptoX, or a new leverage. Every other one waits for **Fix failed**: an order of a new grid that has sold nothing yet, or one that costs more than the grid freed, as after a lower leverage. By itself one order goes first, and the next follows once the exchange takes it, at most three times a level an hour. You get one message for the bot, and another if an order is then refused for a different reason. goodcryptoX never changes the leverage by itself.

The bot's card and the Bots list count the grid's failed orders. They don't go into **Needs your attention**: the bot keeps running. Add money and press **Fix failed** on the bot: it places the failed orders nearest the price first, as far as your free balance goes, and says what the rest needs. What still doesn't fit stays failed; press again later. An order the price has already passed goes at once, at the market.

A failed order says **Error**; open it to see why. Press the wrench on its row, or **Retry** on the order, to place that one order again.

A Solana swap that lands with zero output also shows **Error**, even if it spent some input. Open the order card and check the recorded amounts and transaction result before using **Retry** or **Fix failed**. If the result is still unknown, use **Refresh** and read the order again before deciding. [When a trade's answer is lost](../trading/lost-answer.md)

If the bot needs a decision about its position, its status says so. Existing exits keep working while it takes no new risk. A notice about other resting orders alone leaves it running.

**Make the exchange match the bot** shows the order's side, size, cost and fee before you confirm. Where there is no orderbook, as on Solana, the cost is worked out from the current price and has no maximum: the swap spends a set amount, so what can change is how much you receive. The fee shown is goodcryptoX's fee on the swap.

## Questions

### Can I change a running Grid bot?

Yes: open **Parameters** and edit the range, levels, sizing, Follow, trailing exits or stops; changes take effect immediately.

### Which Grid mode should I choose?

Use Neutral on perpetuals when you want to trade a range without an initial directional position. Long expresses a bullish view; Short a bearish one. Both can build more exposure when price moves against them. Spot has one mode and trades coins you own or buy. Review the [mode examples](grid.md#grid-mode) and the maximum Position before choosing sizes.

### Should I use more levels or wider gaps?

With the same **Investment**, more **levels** make smaller orders with tighter gaps. Fewer levels give larger orders and wider gaps. A tighter grid needs a smaller price move to complete a trade, but leaves less room for fees. Compare **PnL per level** after fees, and make sure the orders meet the exchange minimum. [Grid setup](grid-setup.md#levels-and-between-levels) shows price and percentage spacing examples.

### What happens when price leaves the range?

With Follow off, the grid adds no opening levels beyond its bounds and holds the position it accumulated. Trading can resume when price returns; a trailing exit can still fill outside the range. Follow lets the range move, up to your chosen limit or without a limit. It can realise a loss, so review the estimated loss before turning it on.

### Can the bot lose money while completed trades show a profit?

Yes. The open position can lose more than completed round trips earned. Look at **Total PnL**, which includes unrealized PnL, rather than only trade count or Realized PnL. On perpetuals, liquidation can close the position before your outer levels or stop. Lower leverage and a suitable stop can reduce that risk; check the [margin estimate](grid.md#margin-and-liquidation) before launching.

### Does Take profit count the open position?

Yes. **Take profit**, **Stop loss** and **Max drawdown** all use total PnL, including the open position. With **Stop in Neutral position**, Take profit needs its target and a flat bot position at the same time. Hitting the target once does not reserve it for a later flat moment. Stop loss and Max drawdown close immediately when triggered. See [When to stop](grid-setup.md#when-to-stop).

### When does Stop in Neutral position stop a Long or Short grid?

When the bot's position is flat, which on a Long grid happens only once its top sell has filled (the level the chart marks **Neutral pos.**) and on a Short grid once its bottom buy has.

### Will Stop leave me holding a position?

Check the position-close choice when you stop. **Close position on stop** decides whether price stops and errors also close the remaining position at market. If it is off, stopping cancels the grid's orders and leaves the position for you to manage. PnL stops close the position themselves. After the grid finishes, inspect **Positions** for any remaining exposure before starting a replacement.

While the grid stops it reads **Stopping**, with what it waits for: "Canceling the bot's orders", or "Closing the position" when the stop closes it. **Bot stopped** shows once it has. If the exchange never answers the cancel of one of its orders, the line reads "An order may still be open. Press Stop again" and Needs attention shows the bot: pressing **Stop** again sends that cancel again. **Refresh** on an order's details asks the exchange about that order.

A grid still stopping, or still launching, 5 minutes after it began sends you one message and shows in Needs attention with **Stop**; a grid waiting for a signal or an activation price is not launching.

### Is funding included in the result?

Yes. On perpetuals, funding paid or received is included in **Realized PnL**. Open that figure to see Funding beside trading result, exchange fees and, where they apply, platform fees. Use **Show funding** in **Activity** to inspect the payments alongside trades. Funding can change the result even when no round trip has just completed; include it when comparing a long-running grid with a shorter one.

### Can I use coins I already hold on spot?

Yes. **Use them** lets free coins replace part of the grid's starting purchase. Check **You hold**, the purchase and **Funds needed** before launching. Spot has no short mode or leverage. [Profit in](grid-setup.md#profit-in) can keep earnings in the coin; the coins it kept show in their own row under Realized PnL. The bot can still sell and buy within the range, so choose it for ongoing trading.

### What happens to my bot when a stock splits?

The bot adjusts itself. After a 4-for-1 split it holds four times the shares at a quarter of the price, and its range, levels and stops move with it. The money you put in stays the same, and so does the money at risk. A reverse split works the same way the other way round, and so does a dividend that Kraken pays in shares. If the bot had already stopped, **Copy** uses today's share units when it can read the bot's updated settings. On Hyperliquid the exchange closes the position at a split. The bot doesn't stop by itself: stop it and launch a new one.

### Why did my bot's profit change overnight?

Once a day, at 00:00 UTC, Hyperliquid sells any coin balance too small to trade (worth 1 USD or less). If some of those coins were your bot's leftovers, the sale counts in the bot's realized PnL.

### Why did my grid's profit and buy size change after the update?

At this update, a Grid that keeps its profit in the coin counts those coins in Total at their value when it kept them. Later changes in their value belong to your balance. Any Target or Loss that was on was adjusted once to preserve its distance from the profit figure it watches, so the update alone triggers neither. With Count open position off, that figure is realized profit.

What you may notice: Total moves by the kept coins' value then, less their value now, which on a grid that kept coins through a large rise can be a large fall; **Grid profit** rises by what they gained between their purchase and the moment they were kept, and Unrealized falls by what they gained up to the price now. Reinvest shows off and greyed, because the engine does not use it while the coin is picked. The next openings go back to the plain level size, and openings already resting keep theirs. **Stop** with **Close position** no longer sells the kept coins. No alert is sent: the update is not a deviation from your settings.

### Do fees matter with a small gap?

Yes. PnL per level previews the return after exchange and platform fees, on a DEX after two network fees too, and on coins with a transfer tax (Token-2022) after each coin's transfer tax on the buy and sell; a narrow gap can leave little after those fees. **Trailing exits** close at market, and their actual result depends on the fill. The Trailing exits figure compares completed exits with Limit exits (on Solana, plain exits) after fees. Review both the expected gap in setup and the fees on actual order cards as the grid runs.

### Do the stops work if goodcryptoX is off?

Keep goodcryptoX running for the grid to react to price, move its range, manage trailing exits and apply its stop rules. Orders already resting on the exchange can still fill while the app is off. Those fills can change the position you hold. If you want to end the strategy before shutting down, use **Stop** and review its position-close choice and result first.


On an inverse contract, sizes read in USD with the settlement coin under them; profit, fees, funding, Investment and Own funds are in the settlement coin. Average entry is harmonic. A hedge-mode Neutral grid shows its Long and Short positions separately, and its total PnL includes both even when their contract counts cancel.

Launching on the API key’s last day asks for **Launch anyway**. The bot is created, but its new automatic openings wait; existing orders and exits continue. After it expires, the grid stops waiting and sends its openings; any the exchange refuses become failed orders, and **Fix failed** places them again once you renew the key.
