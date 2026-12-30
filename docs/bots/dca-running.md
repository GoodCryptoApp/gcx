# Running the bot

<!-- Base: the 2026-10-21 running-page rewrite. The published old running page is video-only: https://docs.goodcrypto.app/dex-trading-spot/bots/dca-bot/running-the-bot. -->

Once goodcryptoX's DCA bot runs, you follow it in the Bots list on the Trade page and in its details: position, orders, profitability and progress. You can change its settings while it runs, stop it, or copy it to start another.

## The Bots list

On **Trade**, open **Bots** under the chart and choose **DCA**:

<figure><img src="../pictures/dca/running-1-bots-list.webp" alt="The Trade page with the Bots list under the chart, the arrow at a bot" width="563"><figcaption></figcaption></figure>

| Column | What it shows |
|---|---|
| Status dot and **Time** | Point at the dot for status. Time is creation while active, ending when done. |
| **Instrument** | Pair and account. |
| **Bot** | Your name for the DCA bot. |
| **Progress** | **avg 2/8**: the deepest averaging order filled so far is the 2nd of 8. An order too small to send keeps its number, so with the first two not sent and the next five filled it reads **avg 7/10**. **cycle 3** is the current cycle. Failed orders appear in red. Between cycles (in the cooldown, or while the bot waits for its next signal) it shows the next cycle: after cycle 18 it reads **avg 0/10 · cycle 19**. |
| **Position** | Coin amount and dollar value. |
| **R · U · APR** | Realized PnL, unrealized PnL and yearly rate so far. |

**Progress** sorts by the share of averaging orders shown as filled; at the same share, the bot with more filled comes first. Descending puts the largest share first and bots with no averaging orders last; ascending puts them first. A failed-order count has no effect on the sort.

Click a heading to sort, or a row for details. A bot's row has **Stop** while it runs and **Copy** once it has stopped, then **Chart**; **Copy** fills the form with this bot's settings. **Stop all** stops the running bots the filtered list shows, after confirmation, and says how many stopped and how many are stopping. A bot whose order's cancel the exchange never answered reads "An order of this bot needs a decision" while it stops: **Retry** on its item sends that cancel again; **Refresh** on the order's details asks the exchange about it. A bot still stopping, or still launching with a market entry, 5 minutes after it began sends you one message and shows in Needs attention: **Refresh** on its close order asks the exchange; a launch has **Stop** beside it.

## The bot's details

The details open in the right column, from the top down.

### The header

<figure><img src="../pictures/dca/running-2-header.webp" alt="The bot's details, the arrow at Chart" width="300"><figcaption></figcaption></figure>

The header names the account, pair and bot, with status, cycle, position and total PnL. On a coin that taxes every buy and sell, a short line under the account and pair says so ("3% buy/sell tax"). Point at it to read it in full. To name the bot or add a note, press the pencil beside its title: the name and the note open together, with one Save. A note you have already written also has its own pencil at its end. Next to the bot's status, a red count such as **3 errors** tells you how many averaging orders failed.

- **Stop** cancels all the bot's orders, including Take Profit and Stop Loss. With **Close pos. on stop** on, it also closes the position, unless the exchange has refused the bot's sale; otherwise you keep it.
- **Close pos.** closes at market and ends the cycle. Another cycle needs **Repeat after** with **TP** selected, subject to Run, cooldown and entry conditions.
- **Close** at the right end of **Unrealized PnL** in Profitability does the same while the bot holds a position. Where the row is narrow it shows only its cross; where not even the cross fits beside the figure, use **Close pos.** above.
- **Chart** shows the bot on the chart.
- **Fix failed** is available for failed orders on a Place all ladder or one-at-a-time Limit ladder with protection off. It sends those orders again at their prices. The wrench sends just that order.
- **Start now** starts a scheduled bot's entry process immediately. If an entry fails because it's below the exchange minimum, choose **Edit**, save the new **Entry size** or **Investment**, then press **Retry** on the entry.
- **Copy** fills the form with these settings. Change what you like and press Launch to start another bot.

### Parameters

<figure><img src="../pictures/dca/running-3-parameters.webp" alt="Parameters open, the arrow at the Investment value that applies from the next cycle" width="300"><figcaption></figcaption></figure>

Open **Parameters** to edit settings. Related settings share a single ✓ confirmation. Enter also confirms; × or Escape cancels.

**Reinvest**, **Profit in**, the signals in **Entry condition**, **Close pos. on stop**, **Repeat after**, **Cooldown**, **TP from**, **Run**, **finish the cycle** and **Only this bot trades this pair** apply at once. Reinvest affects the next cycle's order sizes. Signal changes apply while the bot waits for an entry; this cycle's orders stay as they are. **Avg orders post only** applies at once, from the next averaging order the bot sends. Save changes the take-profit and the stop-loss for this cycle and later cycles. Switching an exit off removes it; switching it back on places it again. A take-profit that has started trailing keeps the best price it has reached and trails at the new distance. On a trailing take-profit on the exchange, changing the distance replaces the exchange order: the new order starts trailing when the exchange places it. A new Trailing start saved while the take-profit trails applies from the next cycle. **Max loss** moves only the stop-loss. Its price uses the open position and the averaging orders that can fill before the stop; those orders stay as they are, and the ones this cycle left out stay out until the next cycle. After **Move to BE**, saving a new take-profit percentage, type or trailing distance replaces the break-even price: this cycle's take profit moves to the new setting. Until the entry starts to fill, every setting applies to this cycle too, the bot's side included. An entry order that is waiting on the exchange is cancelled, and a new one is placed with your new settings. If the exchange refused the entry, **Retry** sends it with the new settings. For example, change Entry size from 100 to 150 before the entry fills, and the bot buys for 150. If part of the entry has filled, the bot keeps what it bought, and the rest goes out with your new entry settings. The averaging orders' settings apply at once with a position open too: how many there are, their sizes, steps and multipliers, how many are on the exchange, and their order type. Orders that no longer fit are cancelled, and new ones are placed for what is left to buy. The position stays, and nothing is sold. For example, if 3 of 8 averaging orders have filled and you change the count to 3, the other 5 are cancelled. Once the take-profit trails or the stop-loss has triggered, they apply next cycle. The stop-loss moves to fit them, unless the price is already past where it would go. If it is on the exchange, the old stop is cancelled, the new one is placed, and only then do the new averaging orders go out. Averaging orders at or past the stop-loss are left out of this cycle, and the stop-loss row in **Parameters** says which. Changing **Investment** changes the averaging orders' sizes at once and the entry's size next cycle. Once the entry has filled, changes to the entry and the bot's side, and an investment that is a share of your account, apply next cycle. The next cycle's value appears below the current one; enter the current value again to cancel the change. On a Solana swap pair, saving changes to the entry, ladder or swap settings checks funds, swap price impact across the ladder and SOL network fees first just as Launch does; if anything warns, the warning appears on the row and **Save anyway** applies the change. See [Features & setup](dca-setup.md) for field meanings.

Use **Avg order type**, **Avg trailing distance** and the direction-specific protection switch in **Parameters › Averaging orders**. Enabling pump & dump protection and setting its interval share one ✓, as do switching to trailing and setting its distance. Protection and interval changes apply immediately to a running cycle. So do changes to the order type and the trailing distance: the averaging orders still waiting are cancelled and placed again. An outstanding averaging order keeps its slot; enabling protection or lengthening its interval cancels and rearms an unfilled order when the wait ends. A partially filled order stays in place. Turning protection off leaves your order type as chosen. Changing **Avg order type** keeps **Avg orders post only** where it is offered. [Averaging settings and examples](dca-setup.md#averaging-order-type)

**Move to BE** on the **Take Profit** line (**→BE** where the line is narrow) sets this cycle's take profit at a price that covers the position's cost and the fees paid so far, not the closing fee. With the take profit off, it adds one there. Later averaging orders don't move it.

For a bot set up with Max loss, % before 3.2.1, the percentage now refers to the Investment: 20% of margin at 10x is shown as 2%. The stop price stays the same.

A bot launched before 3.2.1 sends the orders it had held back for the exchange's minimum when it first runs on 3.2.1 or later.

An update restarts a trailing take-profit left stuck by an older build if every attempt is confirmed unfilled. It waits at its level again, with the stop-loss back. Averaging levels canceled when trailing began return in either averaging mode; filled levels and other cancels stay as they are. A level already passed by the price follows the usual placement rule. This also applies if an earlier update already restarted the exit. An unresolved or partly filled attempt stays in Needs attention.

A stopped bot allows only its name and note to change. Use Copy to prepare another trading plan.

On a futures bot, **Reduce-only on TP / SL** under the Stop Loss says whether its take profit and stop loss are sent reduce-only. It is set when the bot starts, from Settings or by the program that made the bot, and it doesn't change while the bot runs.

### Orders list

<figure><img src="../pictures/dca/running-4-orders-list.webp" alt="The bot's Orders list, the arrow at its title" width="300"><figcaption></figcaption></figure>

This is the planned ladder for the selected cycle: entry, averaging orders, Stop Loss and Take Profit, with size, value, distance and price. Failed orders are red; an order too small to send at all is grey. Use it to check which averaging levels remain before your stop.

On Solana, a swap that lands with some output shows **Filled**, even if it used less input than planned. The bot counts the actual spend and receipt. There is no resting remainder. After an averaging swap lands this way, the bot can move on to the next eligible averaging level.

Before the entry fills, planned prices assume that it fills at the current market price. The actual fill can change the ladder.

### Profitability

<figure><img src="../pictures/dca/running-5-profitability.webp" alt="Profitability with Realized PnL opened, the arrow at its chevron" width="300"><figcaption></figcaption></figure>

**Total PnL** combines **Realized PnL** and **Unreal. PnL**: 20 realized and −30 unrealized means −10 total, before closing fees. Open Realized PnL to see trading result, exchange fees and, where they apply, platform fees and funding. Unrealized values the open position at the last traded price. With [Profit in](dca-setup.md#profit-in) on the coin, Realized PnL reads in the quote with the kept coins at their value when they were kept, and one row under Realized PnL, for example **BTC kept**, shows the coins with that value in brackets: "0.0890 BTC (9.30 USDT)". With nothing kept there is no row. The coins are yours: later changes in their value belong to your balance, not to the bot.

On tokens that charge a transfer tax, **Token tax** shows the tax from both buys and sells in the bot's quote currency. It is split out of the fee total and is already included in Realized PnL. Zero tax adds no row. A tax without a known value reads **Unknown**; a partially valued total carries **≈**.

**Invested** is the bot's investment; **Own funds**, on perpetuals, is what the bot needs from your account to reach its stop loss, the figure **Approx. margin** showed on the form. Choose a base:

- **Max planned** — the largest planned entry-and-averaging total of a cycle so far, at the top of its range when the exchange's step is coarse.
- **Max reached** — the most funds used at one time.
- **Average** — the funds used on average over running time.

PnL percentages use Max planned. **APR** projects the realized return on Invested over a year; **ROE** does the same on Own funds. Neither promises future earnings. The chart shows realized PnL bars and an APR line; historical APR is estimated, and older history may show only the current point.

The chart opens on All, which starts with the bot: hours on its first day, then days up to 30, weeks up to 13, thirty-day months up to 13, then years.

7D, 30D, 90D and 1Y show up once your bot has run longer than each period.

The 7D and 30D ranges use 24-hour days, 90D uses seven-day weeks, and 1Y uses thirty-day months. Each bar shows the date it ends on, including the days inside an opened week or month. The 90D and 1Y tooltips show both ends of each span, with a year on each date outside the current year. While the bot runs, range boundaries move once a minute and the newest bar takes bookings made in that minute. A stopped bot's ranges count back from its exact stop time. The oldest bar takes the remaining time. All counts from the bot's start. W1 is its first seven days, M1 its first thirty days, and Y1 its first 365 days. Press a week or month to see the days counted from the start of that bar, or a year to see its thirty-day months. Press the arrow to go back.

When a cycle was sized with Reinvest, **incl. … reinvested** shows profit included in this cycle's sizes, or a negative amount after losses. Account-percent sizing has no separate line.

### Position

**Bot position** is this bot's share. For example, it may hold 0.1 ETH within your account's 1 ETH. **Account position** shows the whole position when it differs. **Average** is the account's average on perpetuals, the bot's on spot.

<figure><img src="../pictures/dca/running-6-position.webp" alt="The bot's Position, the arrow at Average" width="430"><figcaption></figcaption></figure>

**Liquidation** is the exchange's liquidation price. **Leverage** and **Margin** belong to the account position. Changing leverage affects that whole position and resizes unfilled account-percent averaging orders; the bot's position and exits keep their sizes.

### Averaging before liquidation

**No avg order before liquidation** means there is no remaining averaging order between the current price and the account position's liquidation price. An averaging level beyond liquidation cannot help before the exchange liquidates the position. Compare the remaining ladder, Stop Loss and liquidation price; the warning does not promise that an order before liquidation will prevent it.

### Progress, Notifications and the cycle's orders

<figure><img src="../pictures/dca/running-7-progress-activity.webp" alt="Progress and the cycle's orders, the arrow at the next-cycle arrow" width="430"><figcaption></figcaption></figure>

**Progress** shows the cycle and runtime; between cycles, the next cycle's number. Use the cycle arrows to review another cycle's orders. The order that ended a cycle is the top row of its list, with the cycle's PnL: **Take Profit**, **Stop Loss**, or **Exit** when you closed the position with **Close pos.** or **Close pos. on stop** closed it (each followed by Sell, or Buy on a short). The orders still open or waiting come first, the lowest price first; then the ones that ended, newest first, the averaging orders among them by level, the highest first. The name of an order that is open or waiting is in its side's colour; once it has ended, or reads **Error**, it is not. An averaging order the bot hasn't placed yet reads **Waiting** at its price; click it to see its size, its value and its price. An averaging order too small to send stays in the list, grey, as **Not sent**; hover over or tap the word to see why. Click an order for its fills, fees and times; **Show more** opens more activity. **Show funding** includes funding payments. Liquidation and auto-deleveraging appear as **Liquidation** and **ADL** in red. An open order of a stopped or errored bot offers **Cancel**; Cancel all leaves bot orders alone.

Open a waiting averaging level to see its plan. If its order appears in the visible list, the card follows that order. If the level disappears before a matching row is visible, the card closes.

If both the take-profit and stop-loss fill, the cycle uses the take-profit repeat setting when the take-profit filled in full; when it filled only in part and the stop-loss ended the cycle, it uses the stop-loss repeat setting. The bot waits for both exits to settle, then buys back what they sold beyond its position (sells back for a short). Look for **Put back** in the cycle’s orders. On futures that order goes without reduce-only, whatever the bot’s reduce-only setting, so it can buy the excess back: it is the one order of the bot that can open or add to a position. The exchange can still refuse it, and it can fill only in part. A late trade can leave more to put back. The bot settles that amount before starting another cycle. A trade the bot hears of only after you stop it, after its next cycle has begun, or after you choose **Leave the exchange position as it is**, is reported to you and not bought back. So is a trade of one exit beyond the bot's position when the other exit never trades. The fee of the put-back order counts in the cycle’s fees, and the bot does not buy it again; so does the fee of an exit that sells and pays its fee in the coin it sells. Any amount the bot can no longer put back appears under **Needs your attention**. After you stop the bot, that item can still go down if the exchange reports a late trade of the put-back order.

On Hyperliquid spot, while you have other orders on the same coin, the bot places its limit orders as post-only, so one your balance doesn't cover is refused instead of canceling your other orders. One that would fill at once, and a market entry, go after goodcryptoX checks your balance. Its stop-loss goes as it is.

## What goodcryptoX tells you

Choose **Stop/error**, **TP/SL** and **Entry/avg orders** in Notifications; From level 0 includes entry. Messages report later fills, automatic changes and stops. Errors and problems needing your decision arrive regardless of these switches.

## When the bot needs you

<figure><img src="../pictures/dca/running-8-needs-you.webp" alt="A bot that needs a decision, the arrow at Retry" width="300"><figcaption></figcaption></figure>

**Needs repair** names the problem and offers actions such as **Retry**, **Close position** or **Stop bot**. The bot takes no new risk while existing exits keep working. Read what each choice will do before confirming. Where the exchange refused the entry order for its minimum, **Edit** opens the bot's order size. When a choice closes the bot's position, you get the same message as with **Close position**, such as **Position closed · +12.40 USDC**.

**An averaging order that was not placed** shows **Error** in the cycle's orders, with **Retry** and **Close position** on its row. The bot keeps running: its other averaging orders and its exits carry on.

**Ends this cycle.** An exit has already sold the whole position, so there is nothing left to close. Retry ends the cycle and the bot carries on.

If you cancel a bot exit on the exchange, the bot asks what to do. Review the orders listed before you choose **Retry**. It sends every stuck order on that bot again.

With Only this bot trades on, an unexpected position difference may need a decision: **Exchange is right** accepts the exchange position; **Bot is right** keeps the bot's count. A notice about other resting orders offers **Accept** or **Stop bot**; the bot keeps running meanwhile.

A failed averaging order does not stop the bot. Its row says **Error**; open it to see why, and press **Retry** to send it again. [When an order fails](../trading/order-errors.md) explains each refusal. When the bot ends, **Copy** prepares another.

On Solana, a swap that lands with zero output shows **Error**. Check the actual spend and receipt on the order before trying again. An entry that spent funds but received nothing waits for repair. If a transaction's result is still unknown, use **Refresh** and then read the order again before retrying. [When a trade's answer is lost](../trading/lost-answer.md)

### Accepting the exchange position

**Exchange is right** previews the position the bot will count: size, average price and realized PnL. A zero position has no average price; its realized PnL still remains. Read these figures before accepting.

If the known trades do not explain the whole difference, the preview also shows a **Correction**. This changes the bot's count without inventing a trade or profit: the correction itself has zero PnL. The preview can show a remaining position or zero, with or without a correction.

### A refused sale

The choices depend on why the exchange refused the sale. **Retry** sends the displayed size again at market. If fewer coins are available than the bot counted, **Exchange is right** sells what is available to the bot; the cycle ends if nothing remains.

On spot, if the coins the bot bought are no longer in your account, the bot stops with **Position closed** and doesn't start another cycle. Press **Copy** when you want to start again.

If the rest is below the exchange's minimum, accepting it removes that rest from the bot's count as a zero-PnL **Correction**. The coins stay in your account and the cycle ends as that exit would have ended it.

When your other orders hold the coins the bot needs to sell, **Cancel that order** cancels enough of those orders and retries the sale. Review the orders named before choosing it.

If the exchange refused the bot's Close and you want to stop the bot and keep the position, send Stop with `close: false` through the [API](../agents/api.md), or ask the agent that created the bot to stop it without closing.

### Matching the account to the bot

**Make the exchange match the bot** cancels every other order resting on the coin in this account, your own included, and buys or sells at market to restore the position the bot counts. Before confirming, read the side, size, target position, approximate cost, maximum cost and estimated fee. Only the fee affects the bot's profit; the repair trade does not become strategy profit.

Where there is no orderbook, as on Solana, the cost is worked out from the current price and has no maximum: the swap spends a set amount, so what can change is how much you receive. The fee shown is goodcryptoX's fee on the swap.

A thin-orderbook warning means the price may move more than 25%. The cost is an estimate, not a promised fill. This choice changes the account, so it can affect trading outside this bot too.

## Two bots on one Solana wallet

On a shared Solana wallet, each bot owns its swaps and actual net inventory. If 100 USDC buys 10 CAT with a 0.03 CAT output fee, the bot holds and can close 9.97 CAT; its average is 100 / 9.97. That fee is shown as Token tax and is already included in the received amount. Network fees, priority fees and tips belong to the bot that sent the swap. Wallet top-ups and returned rent stay with the wallet; rent is principal, not trading profit. If the wallet has no SOL and nothing else to buy it with, the bot first sells a little of the coin it's selling for SOL. That shows in the bot's **Exchange fees**, and its sell is that much smaller. Stopping one bot closes only its own share when Close position on stop is selected; the other bot continues.

## Questions

### Can I change a running bot?

Yes: open **Parameters** and edit a setting. Most changes apply at once, the averaging orders' settings included. Once the entry has filled, changes to the entry and the bot's side apply from the next cycle.

### What happens when I stop the bot?

**Stop** cancels all the bot's orders, including Take Profit and Stop Loss. With **Close pos. on stop** on, it also closes the position, unless the exchange has refused the bot's sale; otherwise you keep it.

### What if an averaging order fails?

The bot keeps running. On a Place all ladder or a one-at-a-time Limit ladder with protection off, the Bots list counts failed averaging orders. **Fix failed** sends failed averaging orders again at their prices; the wrench on a failed row, or **Retry** when you open it, sends just that one. You get one Telegram message while averaging orders remain failed. A later refusal after you send them again can send another message, as can a refusal in a new cycle. Immediate retry failures are shown in the bot.

The planned orders table shows **Skipped**, **Error** or **Partially filled** for a level with that recorded outcome. With protection on, a confirmed failure or deliberate skip starts the next wait and sets the next gap from the market price at that time. A partial fill remains in the position. An order with an unknown result keeps the slot while goodcryptoX confirms what happened, including after a restart. [Timed averaging protection](dca-setup.md#timed-averaging-protection)

If Solana corrects an execution, the bot updates the recorded fill and any waiting level that depends on its price. A level already submitted keeps its order.

With Limit and protection off, a failed one-at-a-time level leaves the next level free to wait for its own price once the failure is confirmed. On Solana, goodcryptoX automatically resends an averaging order that the exchange never received while its price still holds. Between two sends its row says **Error**, and **Fix failed** or **Retry** sends it at once; while a send has no answer yet the row says **Checking**.

On those same ladders, an averaging order also fails when the exchange cancels it by itself, for example for lack of free margin. What filled before the cancel stays in the position. **Fix failed** places only the rest. While the orders are being sent again, **Fix failed** and **Retry** show a loader. Each order being sent appears in the list with a spinning status. The message says how much the exchange canceled and why. If a complete fill message is still waiting, it can go with the cancel. If trades are missing, the cancel comes first. The fill message follows when the remaining trades arrive. The order's card reads **Canceled** and shows the exchange's reason when known. If nothing filled, the canceled order stays in Activity while you can retry it. If your bot invests a percentage of the account, changing leverage before you press **Fix failed** recalculates how much is left to place. If nothing is left, **Fix failed** isn't offered for that order.

With **Avg orders post only** on, an averaging order the exchange refuses because it would fill at once doesn't fail: its level waits for the price, with no message and no **Error**. Once the price is back above a buy level, or below a sell level, the bot places the same order again by itself, post only. If it's refused again, it waits again, a little longer each time, up to 5 minutes. The level's row reads **Waiting**, and its log shows the last refusal and what the bot is waiting for. Turn **Avg orders post only** off while a level waits and the bot places it at once, without post only; its log says so. While it waits, a stop set with **Max loss, %** counts it like any level not placed yet, so the stop price can move, closer to the price or further from it, and the most you can lose at the stop stays your Max loss.

### Is funding included in the bot's result?

Yes: on perpetuals, funding paid or received is included in the bot's result. Open **Realized PnL** to see it beside the trading result and fees.

### What happens to my bot when a stock splits?

The bot adjusts itself. After a 4-for-1 split it holds four times the shares at a quarter of the price, and its Take Profit, Stop Loss and averaging orders move with it. The money you put in stays the same, and so does the money at risk. A reverse split works the same way the other way round, and so does a dividend that Kraken pays in shares. If the bot had already stopped, **Copy** uses today's share units when it can read the bot's updated settings. **Relaunch** uses the updated settings. On Hyperliquid the exchange closes the position at a split. The bot doesn't stop by itself: stop it and launch a new one.

### Why did my bot's profit change overnight?

Once a day, at 00:00 UTC, Hyperliquid sells any coin balance too small to trade (worth 1 USD or less). If some of those coins were your bot's leftovers, the sale counts in the bot's realized PnL.
