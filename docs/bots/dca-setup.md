# Features & setup

<!-- Base: the 2026-10-21 rewrite of https://docs.goodcrypto.app/dex-trading-spot/bots/dca-bot/features-and-setup. Current DCA pictures retained where applicable; replacement captures are listed in DOCS-STYLE-BOTS-HANDBACK.md. -->

You set up goodcryptoX's DCA bot on the Trade page, in the form beside the chart: when and how it enters, its averaging orders, its exits and what happens after each cycle. It can start at once, at a set time or on a signal from TA rating, RSI, MACD, Bollinger bands or a price move.

First, connect your exchange account in **Settings › Accounts**. On **Trade**, choose your account and pair, then select **Bots** and **DCA** in the right column. The bot's PnL is in the pair's quote currency, such as USDC.

<figure><img src="../pictures/dca/setup-1-bots-tab.webp" alt="The bot form, the arrow at Bots" width="430"><figcaption></figcaption></figure>

**Only this bot trades this pair** is ticked for a new bot unless a position is already open on that perp. Leave it ticked if nobody else will trade this pair in this account, neither you nor another bot. When another bot is on the pair the box is unticked and a short line under it names that bot (with "and others" when there are several); if that bot has it ticked, launching this one turns it off for both. When orders that are not a bot's already rest on the pair (yours, or ones placed on the exchange), a second line says how many ("2 orders already open"); it is a warning only, and the bot's notice names them once it runs. The box is there only on futures: a spot or swap pair holds no position, so the form and the bot's **Parameters** do not show it, nor the line about orders already open. On a spot or swap pair the bot still asks you when the account holds fewer coins than it counts, unless another bot trades the pair. This choice does not prevent other trading; see [Running the bot](dca-running.md#when-the-bot-needs-you) if a position needs review.

Choose when to enter:

<figure><img src="../pictures/dca/setup-2-entry-condition.webp" alt="The bot form, the arrow at Signal" width="300"><figcaption></figcaption></figure>

**Entry condition** — **Manual** starts each cycle after its start time and cooldown. **Signal** waits for your **Start when** conditions. Choose TA rating, RSI, MACD, Bollinger bands or Price move; use **+ Add condition** to combine them.

**Start when** — choose the state and candle intervals for each indicator. Buy and sell signals count separately: a buy signal needs every condition with a buy state ticked to show it on every selected interval (Buy on 5m AND 15m needs both), and a condition with no buy state ticked doesn't hold it back; sell signals work the same way. For example, with Bollinger bands at the upper band, RSI oversold or overbought and the price rose, on Inverse the bot goes long when all three hold and short on RSI oversold alone. Buy includes Strong Buy; Sell includes Strong Sell. Select only the intervals you want the bot to wait for. The candle menu offers more intervals; all your selected intervals must agree, including those outside the visible strip. Check all your selections before launching. The candle menu offers the intervals your exchange serves; a period carried over from another exchange's pair shows its line at the field until you untick it ([candle periods by exchange](../reference/ta-rating.md#candle-periods-by-exchange)). On Solana without a node, a TA rating on 1m or 5m or a Price move shows a line suggesting a free Helius key.

{% include "../../.gitbook/includes/signals.md" %}

<figure><img src="../pictures/dca/setup-2b-price-move.webp" alt="The Start when block with a TA rating and a Price move condition, the arrow at the Price move percentage" width="430"><figcaption></figcaption></figure>

## Entry side and mode

**Entry side**, with Manual, chooses a **Buy order** or **Sell order**. On spot, Sell needs coins you own.

**Entry mode**, with Signal: **Direct** buys on buy-side agreement and sells on sell-side agreement; **Inverse** reverses those sides. Mixed readings, or both sides agreeing together, wait. Check the Long and Short lines (Buy and Sell on spot): each says when the bot enters, or "never" and why. A condition whose percentage you have not typed yet is named without it. The bot holds one position at a time and ignores further entry signals until that position closes.

## Entry order

Next, choose how to enter:

**Entry type** — **Market** enters at market when the cycle starts. **Limit** waits at your **Limit distance**: with price 100 and a 5% distance, a Buy limit is 95 and a Sell limit is 105. Each new cycle measures from its starting market price. Choose Limit when you want to wait for a better price.

**Trailing Stop**, the default, follows a falling price and buys on a rebound by your **Trailing distance**. Starting at 100, a fall to 90 with a 10% distance gives a trigger of 99. A Sell entry works the other way round. A distance under 0.1% or over 99% asks with **Launch anyway**; a Sell entry's distance stays under 100%.

**Margin**, on perpetuals, shows the exchange's margin mode and leverage for the coin and changes them where supported. On a coin whose leverage you've never set, that is the exchange's own default, which can be Cross at the highest leverage, so check it before you launch. Where the exchange doesn't state one, it's the one you last chose there, else Isolated 5x. While it's being read, the row shows its loading ring and no leverage, or the one you last chose there; a bot launched at that moment runs at the leverage the exchange has. A change goes to the exchange as soon as you pick it, as in the order form; if the exchange refuses it, the reason shows under the row and the row goes back to what the exchange has. If the exchange still has another leverage when you launch, the bot runs at the exchange's and tells you which after Launch. Check [Margin and liquidation](dca.md#margin-and-liquidation) before using leverage. With % of account, DCA and Grid size their orders using your chosen leverage, including in portfolio margin. In portfolio margin, a refused leverage change is shown as a warning; the bot can still submit orders.

## Investment and entry size

**Investment** — the planned total of your entry and averaging orders. Orders of 100, 200 and 400 total 700. Type Investment and the app works out the sizes from it, keeping the ladder's shape, and shows them in grey; type the sizes and Investment shows their total in grey. Changing any of the ladder's settings after typing Investment works the sizes out again. Derived amounts keep their precision until each order is rounded down to the exchange's size step, or one step up where that would take it below the exchange's minimum. Any amount too small to send stays in your account. On a buying spot bot, **% of account** uses the total balance of the pair’s quote coin, including amounts locked in orders. Only your cash counts, never the open profit or loss of your futures: with 1,000 USDC in cash, 50% is 500 USDC whether your futures are 300 up or 300 down. With 1,000 USDC, 0.5 BTC and 300 USDT, 50% on a USDC pair plans 500 USDC; on ETH/BTC it plans 0.25 BTC. Other coins do not count. A bot that sells first uses the coin it sells: with 2 ETH and 1,000 USDC, 50% sells 1 ETH across its orders. A bot that buys and sells on signals sizes its buys from the quote coin and its sells from the coin. On perpetuals the share targets **Approx. margin**, using account value including unrealized PnL. Each new cycle reads the balance from the exchange as it starts, so it includes what the last take profit returned. If your balance cannot be read, the bot uses the last one it saw. Before the first balance arrives, it waits; a coin you do not hold counts as zero. On a pair priced in SOL, **% of account** leaves the SOL the bot needs for its network fees: the 0.005 SOL or so the wallet always keeps, plus the fee of every swap one cycle can make. With 1 SOL, 100% plans about 0.9927 SOL, and two bots at 50% plan about 0.4963 SOL each.

**Entry size** — the first order's value in the quote currency, or quantity in the coin. Averaging orders use the same unit. On futures the unit you pick is remembered for each pair on each exchange in this browser; a pair you have not sized yet opens in the quote currency (in the coin on a coin-margined market), and Copy carries the bot's own. We suggest sticking with the quote currency for **Entry size**, unless you want a fixed coin amount at each level. Typing Entry size returns Investment to the quote currency.

Sizing in the quote currency keeps the planned funds and potential profit broadly similar from cycle to cycle as the coin price changes. A fixed coin size needs less money, and earns less at the same percentage target, when price falls; it needs more money as price rises.

### Coin-margined markets

On a coin-margined (inverse) futures market, size the bot in USD or in the coin it settles in. The coin is the default.

- **In USD**, every order puts up the same dollars, times the multiplier. As the price falls, the same dollars buy more of the coin. On a contract worth 100 USD, an entry of 300 USD with ×1.5 sends 300, 400, 600 and 1,000 USD: 450 and 675 round down to 400 and 600.
- **In the coin**, every order puts up the same amount of the coin, times the multiplier, at that order's own price. As the price falls, the same coin is fewer dollars. On a contract worth 1 USD, an entry of 3.52 HYPE at 71 sends 249 USD, and an averaging order of 7.04 HYPE at 70.29 sends 494 USD.

Sizes worked out from Investment are rounded down the same way. Every order is rounded down to what the market trades: for example, steps of 100 USD on Binance's BTC contract, 10 USD on its others and 1 USD on Bybit. An averaging order that rounds to nothing is not placed (the bot's list shows it as **Not sent**); an entry that does holds the bot until you press Retry or Stop. When you leave a USD **Entry size** or **First averaging order** field, it snaps down to that step: 250 becomes 200 on a contract worth 100 USD. A size in the coin stays as you typed it, and the planned orders show what each one sends.

**Investment** and **Approx. margin** are in the coin the market settles in, the coin your account holds. A bot sized in the coin has the coins you typed as its Investment (3.52 + 7.04 = 10.56 HYPE, whatever the price); a bot sized in USD has an Investment that moves with the price.

## Reinvest

**Reinvest** — adds realized profit after fees and funding to future cycles; losses reduce them. With 700 invested and 70 profit, the next planned cycle is 770. With % of account, Reinvest stays on because account value already includes the result. Review **Orders list** after changing sizes.

<figure><img src="../pictures/dca/setup-3-entry.webp" alt="The bot form, the arrow at Investment" width="430"><figcaption></figcaption></figure>

## Averaging orders

Now set the averaging ladder:

<figure><img src="../pictures/dca/setup-4-averaging.webp" alt="The bot form, the arrow at Averaging orders" width="430"><figcaption></figcaption></figure>

**Averaging orders** — the number of additional orders, from 0 to 100. Buy averaging orders go below entry; Sell averaging orders go above it. Choose the count for the price range you want to cover.

## Averaging orders on the exchange

**On exchange** — **One at a time** is the default. With Limit and protection off, the bot uses its usual ladder. **All at once** places the limits after entry begins filling. Distant orders may wait for the exchange to accept their prices. Choosing **All at once** disables the averaging order type and protection controls.

### Averaging order type

**Avg order type** offers Limit and Trailing with one-at-a-time averaging on orderbooks and direct Solana swaps. Limit is the default. On an orderbook a limit uses the planned price. On Solana it waits for an executable swap quote at the level.

Suppose the bot has a buy limit at 95. With a best ask of 96 it rests and can fill as the price continues falling. With a best ask of 92 an ordinary limit may fill at that better price. A sell limit checks the best bid. If the last trade was at 92 but the best ask is 96, the 95 buy limit can still rest. When the best bid or ask is unavailable, the bot sends the original post-only limit and waits for the exchange's answer.

**Post only** keeps a limit maker-only. The bot sends the original limit with Post only. If the exchange confirms it would take liquidity, the bot skips the level. It does not move the order one tick or switch to a taker order. Maker-only can still fill as the price moves against you. Direct Solana swaps use executable quotes and do not offer Post only.

**Trailing** waits for the price to reach the averaging level, then follows new lows on a buy or new highs on a sell. **Avg trailing distance** sets the reversal that triggers the order. For example, a buy trail that reaches a low of 90 with a 1% trailing distance triggers when price rebounds to 90.90. On an orderbook the trigger sends a market order, so after a jump it can fill above the level: a low of 90, then a print at 98, buys at 98 for a 95 level. With **Avg orders post only** it sends a maker limit at the trigger price instead, never above the level's planned price on a long or below it on a short. As for the entry, a distance under 0.1% or over 99% asks first: **Launch anyway** in the form, **Save anyway** in the bot's settings. Trailing works with protection on or off. Changing the averaging order type keeps your Post only setting where it is offered.

### Timed averaging protection

Turn on **Dump protection** for longs, **Pump protection** for shorts, or **Pump/dump protection** when the bot can trade both directions. While it is on, the **Min. level interval** menu beside the switch sets the wait: 1m, 5m, 15m, 30m, 1h, 24h or a custom duration. It starts at 30m when enabled. Older bots start with protection off. Changes to protection and its interval apply immediately to a running cycle. The new interval counts from the previous execution or skip/error decision. Switching protection off releases the wait. Switching it on can cancel an unfilled averaging order until the wait ends; partially filled orders stay in place.

The first wait starts when the entry finishes executing. After that, the next wait starts when the prior averaging order finishes executing, definitively fails or is deliberately skipped. Reaching the level, starting a trail, submitting the order and receiving an acknowledgment leave the clock alone. A resting order or a partially filled order occupies the only slot until it ends, even if the earlier wait has elapsed. An unknown result keeps the slot occupied while goodcryptoX checks what happened, including after a restart.

- **Buy at 95.** With an entry at 100, a 5% gap and a 30-minute wait, the bot can place a limit at 95 at minute 30. If the best ask is 96, the limit rests. If it fills at 95 at minute 42, the next 5% gap is from 95 and the next level can act from minute 72.
- **Sell at 105.** With the same entry, gap and wait, the bot can place a limit at 105 at minute 30. If the best bid is 104, the limit rests. If it fills at 105 at minute 42, the next 5% gap is from 105, putting the next level at 110.25 from minute 72.
- **Post-only skip or confirmed rejection.** If the 95 buy would cross the best ask at 92 at minute 30, a confirmed skip uses 92 for the next 5% gap. The next level is 87.40 from minute 60. For the 105 sell, a confirmed skip at a best bid of 108 puts the next level at 113.40 from minute 60. A definitive exchange error uses the market price at the decision in the same way. A level never moves above its planned price on a long, or below it on a short: if the 95 buy fails with the price at 99, the next level stays at its planned 90.25 rather than 94.05. The levels after it move with it, and so does the stop loss: a distance stop stays the same distance beyond the new last level, and a Max loss stop moves to where what the bot holds and the levels it can still fill before the stop lose your Max loss, also when a level ends with an error or a skip and nothing moves. A level that would be at or past the stop is not placed. A stop loss set to run on the exchange stays where it is, and the levels past it are not placed. If the feed is unavailable, the bot keeps the original decision time and waits for a valid market price at the next eligible assessment. An uncertain reply keeps the level open.
- **Partial execution.** If the order fills in parts and completes, the clock starts at its final execution and the next gap uses the actual average execution price. If the order later ends in a confirmed error, the clock and next reference come from that outcome. Fills already booked still count toward the position and its cost.

## First averaging order

**1st avg order** — **Auto** applies your size multiplier and price step from the first averaging order. Choose **Manual** to give that first order its own settings:

<figure><img src="../pictures/dca/setup-4b-first-averaging.webp" alt="The bot form, the arrow at Manual under 1st avg order" width="430"><figcaption></figcaption></figure>

**1st avg size** sets the first averaging order's value or coin amount. For example, enter 20 in your selected unit. Use it when the first addition should differ from the rest of the sequence.

**1st avg step** sets the first averaging order's distance from entry. For a Buy entry at 100, 10% places it at 90; later gaps begin at your **Avg price step**, for example 5%. Check the preview to see both distances.

## Averaging size multiplier

**Avg size multiplier** — how much each order grows from the previous one. At 1, sizes stay equal; at 2, each doubles. A first averaging size of 2 and multiplier 3 gives subsequent sizes of 6 and 18. A multiplier below 1 makes each subsequent order smaller. In Auto, the first averaging size is your entry size times this multiplier. Choose larger multipliers only with the whole ladder's total in mind.

## Averaging price step

**Avg price step** — the basic percentage gap between averaging orders.

**Avg step multiplier** — widens or narrows later gaps: above 1 widens them, below 1 narrows them, and 1 keeps the same percentage step. With a 2.5% price step and multiplier 1, every gap is 2.5%. At multiplier 2, the first order is 2.5% below entry, the second 2.5% below the first, the third 5% below the second, and the fourth 10% below the third. Check the ladder rather than assuming every gap doubles from entry. A multiplier under 0.1 or over 10 asks with **Launch anyway**.

## Exits

Next, choose your exits. Both are optional:

## Take Profit

<figure><img src="../pictures/dca/setup-6-take-profit.webp" alt="The bot form, the arrow at the Limit take profit" width="300"><figcaption></figcaption></figure>

**Take Profit** — the distance from your average entry, 3% by default. An average of 95 gives a target of 97.85. It follows averaging fills unless fixed to entry or moved to breakeven.

- **Limit** rests on the exchange and fills at its price or better.
- **Market** closes at market when price reaches the target.
- **Trailing** starts following at **Trailing start**. It follows a favourable move at **Trailing distance** and closes at market on a reversal. Once trailing begins, averaging orders and Stop Loss are canceled.

When a spot limit take-profit holds the coins and the stop-loss runs in goodcryptoX, the stop-loss cancels the take-profit before it sells; a Market take-profit avoids that extra step. See [Spot stop-loss with a Limit take-profit](../trading/take-profit-stop-loss.md#spot-stop-loss-with-a-limit-take-profit).

### Trailing Take Profit

**Trailing start** is the distance from the position's average entry at which Take Profit begins following the market. **Trailing distance** is how far behind the favourable price it follows: below a rising price for a long, above a falling price for a short. It stays fixed when price reverses and closes at market when touched.

For a long with an average entry of 100, a 10% start activates at 110. With a 2% trailing distance the trigger there is 107.80; if price rises to 120 it follows to 117.60. These percentages apply to different prices, so subtracting the distance from the start percentage is only an approximation. Check the projected exit in the setup.

### Take Profit from entry

**TP from** chooses the position's average entry (VWAP) or the entry order price.

**Fix TP as % from entry order price** keeps the target tied to entry. Buying at 20,000 with 50% sets 30,000, however low you average. Choose it when that original price remains your target.

### Profit in

On spot, **Profit in** chooses which coin you are left with as profit when the take profit fills. It comes after the take profit's own rows (its type and, for a trailing take profit, its distance), just before **Fix TP as % from entry order price**. The row shows the pair's two coins, the money coin on the right: **BTC | USDT** on BTC/USDT. It starts on the money coin, USDT. On Solana it starts on the coin the bot spends, the one in **Spend**, for a Manual entry and for a Signal that only buys or only sells. A webhook entry, or a Signal that both buys and sells, has no side until it enters, so it starts on the pair's money coin: USDC on GOOD/USDC and on USDC/GOOD alike, even where USDC is the coin the bot trades rather than the one its price is in.

With the quote, the take profit sells everything the cycle holds and your profit is the USDT left over. With the coin, the take profit sells only enough BTC to give back what the cycle spent, fees included, at the take profit's price, and the BTC left over is your profit. Those coins are yours from that moment: the bot does not sell them again, count them in its position or close them, and a stop loss or Close pos. on stop leaves them.

When the take profit would leave nothing over, the row says "Nothing left over to keep", the bot sells everything as with the quote, and you can still launch.

On a selling cycle (a signal bot that sells on spot) the take profit is a buy back. With the coin, the buy back spends all the USDT the sale brought in, so you end with more BTC than you sold, and the extra BTC is your profit. The stop loss buys back with the same USDT: at a higher price it buys less BTC than you sold, and the BTC you're short is the loss, counted in Realized PnL at the stop's price. A cycle opened on a version before 3.3.2 keeps a stop loss that buys back everything it sold.

The row shows only on spot with Take Profit on, or, on a bot that can start by selling, with only Stop Loss on; never on futures. The choice is remembered for each pair on each exchange in this browser, for the DCA, Grid and order forms; Copy and Repeat carry the bot's own. While the coin is picked, **Reinvest** is greyed and off: there is no quote profit to grow the next cycle from, and its setting is kept for when you pick the quote again. You can change **Profit in** on a running bot in **Parameters**, and the resting take profit is sized again at once. [Running the bot](dca-running.md#profitability) shows the coins the bot kept under Realized PnL.

### Max distance from market price

**Max distance from market price** shows how far the target would be from price after all averaging fills.

## Stop Loss

<figure><img src="../pictures/dca/setup-5-stop-loss.webp" alt="The bot form, the arrow at the Stop Loss menu" width="300"><figcaption></figcaption></figure>

**Stop Loss** — the percentage distance from the last planned averaging order, or entry when there are none. For a Buy ladder ending at 80, a 5% stop is 76. It closes the bot's position and cancels averaging orders and Take Profit. The menu also offers **Max loss, %**: the estimated loss if every planned order fills and the position closes at the stop price, fees included, as a percentage of the Investment. The line under the field shows the other one and the loss in money: under a distance, the Max loss; under Max loss, the distance. Choose the distance for where you want to exit, then review its estimated loss. A Max loss smaller than the loss already reached at the last averaging order puts the stop inside the ladder: the form says which averaging order the stop comes before, the bot never places that one or those after it, and **Launch** asks with **Launch anyway**.

On a Sell ladder the stop sits above the last averaging order. The stop sends a Market order when triggered. Its distance from that last order is not your total loss percentage: the sizes and prices of the whole ladder determine the result. The expected-loss figure uses the current setup and assumes every averaging order fills.

### Where Take Profit and Stop Loss run <a href="#where-take-profit-and-stop-loss-rest" id="where-take-profit-and-stop-loss-rest"></a>

On an exchange that can hold them, a small icon at the left of the **Take Profit** and **Stop Loss** fields shows where each one runs: the exchange's logo, or goodcryptoX's. Click it to choose; each choice has its explanation under it, as in the order form. The form remembers your last choice for each exchange, futures and spot apart, and shares it with the order form. A **Limit** Take Profit always rests on the exchange, so it has no icon. Where only goodcryptoX can run an exit as you set it (with **Reduce only** for take profit and stop loss off in Settings, on futures; or a stop loss beside a limit take profit on spot, where the take profit holds the coins), the icon shows goodcryptoX and the exchange's choice in its menu is greyed out, saying why in its own line ("Needs Reduce only on"). Copy and Repeat keep the bot's own choice.

A stop loss on the exchange starts at the size of the bot's first fill. While goodcryptoX runs, the stop follows what the bot holds as more orders fill. If the bot holds 3 SOL and an averaging order adds 3 SOL while goodcryptoX is closed, the exchange stop still covers 3 SOL. If it fills before goodcryptoX comes back, goodcryptoX checks what the bot still holds and sells the remaining 3 SOL at market. The market price may be worse than the stop price.

On a running bot, **Parameters** shows who holds each exit now. Protection starts after the entry fills. When a stop is due and its holder has yet to be confirmed, the icon shows your preferred holder and the row says protection is unconfirmed. While the exit is on its way to the exchange, the row reads **Sending** or **Checking** with the exchange's name. If goodcryptoX takes over an exchange stop, the icon changes to goodcryptoX. The menu checks your saved choice. Pick a holder and press ✓. The icon follows the exit as it changes hands. When goodcryptoX starts trailing the take profit, it removes the stop loss. If you change the take profit so the exchange can no longer keep the stop loss beside it, the stop loss moves to goodcryptoX with that change. Programs and agents set it with `tpCustody` and `slCustody`.

When moving a resting exit off the exchange, goodcryptoX waits for the exchange to confirm cancellation before taking over. A take-profit that is already trailing can move to goodcryptoX and keep trailing from its best price. At that point goodcryptoX cancels the remaining averaging orders and removes the stop loss. Moving an active trail to the exchange is refused. If the exit is waiting for repair, resolve the repair shown on the bot before changing who holds it.

> Max loss is an estimate, not a guaranteed limit. It includes the fees on every order and on the stop, but not funding or credits. Gaps can make the loss larger, and on perpetuals liquidation can come first.

## Orders list

Press **Orders list** to review the entry, averaging orders, Stop Loss and Take Profit, with size, value, distance and price. **Total** is the whole ladder. An averaging order below the exchange's minimum says “may be refused”, and a line under **Averaging orders** names the first one. The bot still sends it; if the exchange refuses it, the order fails and the bot keeps running. An order whose size rounds to zero says “not sent”.

<figure><img src="../pictures/dca/setup-7-orders-list.webp" alt="The Orders list open in the bot form, the arrow at its title" width="300"><figcaption></figcaption></figure>

The chart draws the same ladder:

<figure><img src="../pictures/dca/setup-10-chart-ladder.webp" alt="The Trade page while you set up the bot: the ladder on the chart" width="563"><figcaption></figcaption></figure>

Before the entry fills, planned prices assume that it fills at the current market price. The actual fill can change the ladder.

## Repeating cycles

Then choose what happens after a cycle:

<figure><img src="../pictures/dca/setup-8-repeat.webp" alt="The bot form, the arrow at Repeat after" width="300"><figcaption></figcaption></figure>

**Repeat after** — choose **TP** and **SL** separately. For example, repeat after TP and stop after SL. Closing the position yourself follows the TP choice; with Take Profit off, that choice reads **Close pos.**

**Cooldown** — the wait before another cycle. Five minutes lets the bot wait after an exit before starting again.

**Close pos. on stop** — on by default. Your Stop, an error or the end of a timed run also closes the position at market. Off leaves it yours to manage.

Use the bot’s Close position action to close it yourself. This release has no built-in webhook URL for closing a bot position.

## Start time

**Start** — now, after a delay or at your chosen time. Signal and order-price conditions still need to be met.

## Run duration

**Run** — until stopped, for days or for cycles. With days, **finish the cycle** lets the last cycle reach its exit; unticked, the bot stops when the days end. Choose one cycle for a single pass through the plan.

**Notifications** — choose **Stop/error**, **TP/SL** and **Entry/avg orders**, with **From level** 0 including entry.

## Maximum position and funds

Finally, check the funds:

<figure><img src="../pictures/dca/setup-9-launch.webp" alt="The bot form with the liquidation warning, the arrow at Launch" width="430"><figcaption></figcaption></figure>

**Max position** is what the bot holds after entry and all averaging orders fill. Each order's size rounds down to the step the exchange trades in. On coins that trade in coarse steps and orders sized as an amount of money, that moves the figures with the price. The figures show what would be sent at the price now; on those coins the tooltips of **Max position**, **Max loss** and **Approx. margin** add a line, "This can be anywhere from … to …, depending on the price the cycle starts at". On spot, **Funds needed** shows the coins or quote currency needed for the ladder. On perpetuals, check **Approx. margin** and **Est. liquidation** before launching; see [Margin and liquidation](dca.md#margin-and-liquidation). Check the warning against your intended stop and averaging range.

Add a **Bot name** and **Note** if you like. Review the description under **Launch**, then launch. **Launch** asks once more and shows that description; press **Launch** in it to start the bot, or **Back** to leave the form as it is. Tick **Do not ask again** to skip the question; the switch **Launching a bot** in Settings brings it back. A trading warning asks with **Launch anyway** instead, and no second question follows. Check the named issue first, since the exchange may refuse the order.

<figure><img src="../pictures/dca/setup-11-running-message.webp" alt="The message after Launch, the arrow at Details" width="300"><figcaption></figcaption></figure>

Open **Details** or find the bot in **Bots**. Check the position and working orders there before leaving the bot to trade. A delayed start waits for its time; Signal then waits for its conditions. If goodcryptoX can't confirm a launch, **Launch** waits until it finds out, after a reload and in another tab too; then the bot is running, or the message says "Not sent. Try again". Continue with [Running the bot](dca-running.md).

## On a Solana wallet

At the top of the form two cards, **Spend** and **Get**, show the coin the bot spends and the coin it gets, each with your balance inside it; press a coin to pick another one, as in the Grid form. The round switch between them turns the entry side, as **Entry side** does on any spot pair (a Signal entry keeps its **Entry mode**, and the switch turns that): with the quote coin in **Spend** the bot buys the coin and sells it higher; switched, it sells coins you already hold, sells more as the price rises and buys them back lower. The settings fold under the form reads **Settings** with its line, as the swap order form's does. Every percentage is of the coin's price in the quote coin, the price at the top of the page, and **Profit in** chooses whether your profit is the money left over or more of the coin. A bot you made on an earlier version by spending a coin and getting USDC keeps running as you set it, and Copy makes the same bot. On USDC/GOOD (USDC priced in GOOD), a Buy shows Spend GOOD and Get USDC, and a Sell on GOOD/USDC shows the same cards; the switch keeps the pair and its price basis. On USDC/GOOD the bot trades USDC priced in GOOD: its percentages count on that price, the other way up from the one at the top of the page. A 5% step is then 5.26% on the price you see, a 50% step is 100%, and a 50% take profit is 33.3% down.

Choose your Solana wallet in the same DCA form. The entry defaults to **Market**. **Stop Market** waits at your trigger price; **Trailing Stop** follows the price and enters on the rebound. An amount in the coin you receive is an estimate: the swap spends the input calculated for that preparation, and the bot counts the tokens actually received.

On coins that show a market cap, you can start a cycle at a market cap. Choose **Stop Market** as the entry, pick **Market cap, USD** in the **Trigger**'s unit menu (or on the chart's **Price | Market cap**; the closed menu then reads **M cap**) and type the market cap, such as 50k or 2M; the price it equals now is shown under it. The entry fires when the coin's market cap crosses that figure; if coins are burnt or minted while it waits, the price it fires at moves with them. On a pair paid in SOL or another coin, the market cap is worked from the coin's price in dollars, so a move of SOL alone can start the entry. If the coin has no dollar price yet, you can still launch: the bot shows **Waiting for a price** and starts as soon as one arrives. Averaging, take profit and stop loss stay price percentages. Pick a price unit in the menu to use it again. Switch the chart back to **Price** to return to the unit you used before. A turned price reads **When 1 USDC is worth** on BONK / USDC.

The form has no **On exchange** row for swaps. Direct Solana bots use one averaging level at a time. **Limit** uses a local swap trigger and **Trailing** waits for a reversal. [Timed averaging protection](#timed-averaging-protection) controls when the next level can act. A bot made earlier with **All at once** keeps it: it arms all levels, and does not buy or sell them all at launch.

When you press **Launch**, the form checks that the bot can carry out its plan: your wallet covers the entry and every averaging order, the whole ladder can be bought in one swap without moving the price more than 10%, and you hold the SOL for one full cycle's network fees. The check takes a few seconds at most. Each part that fails is a warning, and **Launch anyway** still starts the bot. When either coin charges a transfer tax on every buy and sell (Token-2022), a short line in that coin's box at the top of the form says the tax ("3% buy/sell tax"), and a warning line under **Launch** shows the rate and any scheduled change in full. Your take profit, stop loss and averaging orders still trigger at the market price you set: the tax is a cost in the bot's P&L, so a take profit of +3% on a 3% coin can close at a small loss. Max loss and Profit in count the tax, and a stop set by Max loss sits where the loss after the tax is what you typed; when the tax alone costs more than that, the stop sits where it would on a coin with no tax and Max loss shows the larger loss. If a coin's transfer tax changed while you were setting up the bot, **Launch** stops and says "{coin}'s tax changed: check and launch again" so you can review the updated numbers before launching. Keep native SOL in the wallet for network fees or see [how SOL top-ups work](../venues/solana.md#sol-for-network-fees). A source price reaching a level asks for a quote for that order's amount. Until the quote confirms, the bot keeps trying and activity says **Price reached, but this size would buy above it. Trying again** (**sell below it** for a sell), or **The price at this size is outside Price protection. Trying again** when Price protection holds it. A rejected quote consumes no averaging level.

Take profit offers **Market** and **Trailing**. A trailing take-profit follows confirmed trade quotes at its own amount, so a chart spike alone cannot raise its mark. Every stop loss goes through at any price impact, whichever way it trades, and so does a Stop that sells. If no quote can be had while the price stays past the stop loss, you're alerted after a minute, and after five minutes it fires anyway. When no price can be had for the coin, its stop loss goes by the swap's own quote after a minute. Entries, averaging and take profits keep price protection (10% by default). A definitive transaction refusal follows the bot's usual failure and repair flow. A selling bot's buy back spends USDC, so the swap can bring slightly fewer coins than the bot sold; the bot then buys the rest with one more small swap, at one more network fee. A rest too small to swap is left, and the cycle ends. An averaging order the wallet cannot pay for is refused once and joins the bot's failed orders; the bot goes on, and **Fix failed** tries it again.

**Max slippage**, **Broadcast mode**, and the relevant priority fee or Jito tip sit in one closed fold above Funds needed; its line shows their values ("15% slippage · Priority: auto", or "15% slippage · Jito: 0.001 SOL"), as an order's Settings line does. Each is the same two-part switch as in Trading settings (**Auto | 15%**, **Priority | Jito**, **Auto | 0.01 SOL**). Each row follows the **Solana swap defaults** card in Trading settings until you change it for this bot; choosing the card's value again makes the row follow the card. Fallback routing and Price protection are set in the card only. A running bot's **Parameters** show the same fold under **Trading**; its pencil changes the three rows. The next unsent swap reads current settings, including after Modify or restart. A signed transaction keeps its settings. Limit, Post only, leverage and margin controls do not apply. Copying an incompatible template names the fields to change before it can launch.

Profit uses net swap amounts and counts each wallet-paid network fee once. Fees already included in the amounts are informational. Rent is neither profit nor Invested. Max planned includes the ladder; Max reached and Average count proven holdings, excluding waiting local levels and pending input. Unpriced costs retain their original coin and amount, and profit is marked approximate until valuation evidence is available.
## A Solana entry either way up

On a Solana pair the Stop Market entry's trigger can be typed the other way up from its unit menu ("When 1 USDC is worth 800 GOOD"). The bot keeps the figure as you typed it, and every cycle's entry waits at the price it stands for.

## Questions

### How much money does a DCA bot need?

Its **Investment**: the planned total of the entry and all averaging orders, or a share of your account with **% of account**. On spot, **Funds needed** shows what the ladder needs; on perpetuals, **Approx. margin** does.

### Can the bot start on a signal?

Yes: with **Signal**, it waits for your **Start when** conditions from TA rating, RSI, MACD, Bollinger bands or Price move, on the candle intervals you choose. Buy and sell signals count separately: each needs every condition with one of its states ticked to show it on every selected interval.

### Does the bot work while goodcryptoX is off?

A Limit Take Profit works while goodcryptoX is off. Market and Trailing Take Profit, and Stop Loss, need goodcryptoX running unless they run on the exchange ([Where Take Profit and Stop Loss run](#where-take-profit-and-stop-loss-rest)).

A take profit or stop loss on the exchange can fire while goodcryptoX is closed. Keep goodcryptoX running for it to follow what the bot holds. Say that bot's stop is for 3 SOL. An averaging order fills while goodcryptoX is off, taking the bot to 6 SOL. If the stop then fills, it sells 3 SOL and ends the cycle. When goodcryptoX starts again, the bot sends one market order for the remaining 3 SOL.

### Can the bot repeat after Take Profit?

Yes: **Repeat after** chooses **TP** and **SL** separately, and **Cooldown** sets the wait before the next cycle.

Settings › Alerts › Bot defaults sets the alerts every new DCA bot starts with: Stops, TP/SL and Entry and averaging orders from the selected level. Change the bot’s own alerts in its form or details. Grid keeps its separate defaults.
