# Grid setup

<!-- Source: the setup section of https://docs.goodcrypto.app/perp-dexs/bots/grid-bot, adapted to the 3.1 form. Current dark picture requests are in DOCS-STYLE-BOTS-HANDBACK.md. -->

You set up goodcryptoX's Grid bot on the Trade page, in the form beside the chart: its start, mode, range, levels, sizing, Follow and stops. It can start at once, at a price or on a signal from RSI, MACD, Bollinger bands, a price move or the TA rating.

On **Trade**, choose your account and pair, select **Bots**, then **Grid**. Work down the form and check the chart as you go. Each pair keeps its own Grid draft in this browser, up to the 30 pairs you edited most recently; untouched pairs start with a fresh form, and browsing other pairs leaves saved drafts intact.

**Only this bot trades this pair** is ticked for a new bot unless a position is already open on that perp. Leave it ticked if nobody else will trade this pair in this account, neither you nor another bot. When another bot is on the pair the box is unticked and a short line under it names that bot (with "and others" when there are several); if that bot has it ticked, launching this one turns it off for both. When orders that are not a bot's already rest on the pair (yours, or ones placed on the exchange), a second line says how many ("2 orders already open"); it is a warning only, and the bot's notice names them once it runs. The box is there only on futures: a spot or swap pair holds no position, so the form and the bot's **Parameters** do not show it, nor the line about orders already open. On a spot or swap pair the bot still asks you when the account holds fewer coins than it counts, unless another bot trades the pair. It does not prevent trades elsewhere; [Running a Grid](grid-running.md#when-the-bot-needs-you) explains what to do if the position needs review.

## Entry condition

**Manual** starts the grid when you launch it. Choose it when you want the grid to begin trading at the current market.

**Price** waits for a price in the quote currency. If the market is 100 and you enter 95, the grid waits for 95 before placing orders. Use this to start in a range below or above the current market without watching it yourself.

**Signal** waits for **Start when** conditions. Choose RSI, MACD, Bollinger bands, Price move or TA rating; **+ Add condition** combines them. Every condition must agree on every selected interval: choosing 5m and 15m means both must agree. Pick states of the same side. The candle menu offers the intervals your exchange serves; a period carried over from another exchange's pair shows its line at the field until you untick it ([candle periods by exchange](../reference/ta-rating.md#candle-periods-by-exchange)). On Solana without a node, a TA rating on 1m or 5m or a Price move shows a line suggesting a free Helius key.

{% include "../../.gitbook/includes/signals.md" %}

<figure><img src="../pictures/grid/setup-1-entry.webp" alt="The Grid form with Signal chosen, the arrow at Signal" width="430"><figcaption></figcaption></figure>

## Grid mode

On perpetuals, choose **Neutral**, **Long** or **Short** for your market view. Neutral starts flat. Long and Short can open an initial position; they can also start partly filled or flat. Review [Grid mode](grid.md#grid-mode) before choosing.

After selecting a signal, check **Grid mode**. Any mode can wait for either signal side. Spot has one mode and can also wait for either side.

## Grid top and Grid bottom

**Grid top** and **Grid bottom** define your range. Set prices in the quote currency, or percentages from the starting price. At 100, a range of +2% and −2% gives 98–102. Those are the initial percentage settings; choose the range for the market you want to trade.

<figure><img src="../pictures/grid/setup-2-range-levels.webp" alt="The Grid form, the arrow at Grid top, with Levels and Between levels below" width="430"><figcaption></figcaption></figure>

For example, a Price entry of 95 with a ±2% range gives 93.10–96.90. Use prices instead if you want the bounds to stay at specific chart levels regardless of the starting market.

With Manual, percentages use the launch price. With Price, they use your entry price. With Signal, they use the price when the signal starts the grid. Prices entered directly stay as typed.

### By market cap

On coins that show a market cap, you can set the grid by market cap instead of price. Pick **Market cap, USD** in the unit menu of **Grid top** (the closed menus then read **M cap**): **Grid top** and **Grid bottom** read in USD of market cap, such as 90M and 110M, with the price each equals now under it, and you type them the same way. If you flip the chart's **Price | Market cap** instead, a range in % stays in %, with the market cap each end stands for under it; switching back to **Price** shows the form as you typed it. Each level then sits at a market cap: an order fires when the coin's market cap reaches its level, so if coins are burnt or minted the prices the levels fire at move with them, and the grid keeps its levels. A range in % is the same % of the market cap, from the start: with **Price** as the entry, from your entry market cap. **Up to** and **Down to** can be set in USD of market cap too; **Stop above** and **Stop below** stay percentages. On a pair paid in SOL or another coin, the market cap is worked from the coin's dollar price, so a move of SOL alone can fill a level. The bot's results are shown in dollars. Pick the coin you pay with in the same menu, or flip the chart back to **Price**, and you type prices as before.

Look at the chart for the range where price has been trading. You can type the bounds or drag them on the chart. You don't need to capture every possible move. A wide range spreads the same investment further; a narrow range can be left behind quickly. Check the levels across the whole range before continuing.

## Levels and Between levels

**Levels** is the number of prices in your range, from 2 to 100. Type a count or use **− / +**. With fixed Investment, more levels mean smaller orders and tighter gaps; fewer levels mean larger orders and wider gaps.

**Between levels** chooses the gap. In the quote currency, prices have equal steps: five levels from 80 to 100 are 80, 85, 90, 95, 100. In %, they have equal percentage gaps: 10% gives 100, 110, 121.

Choose % for consistent percentage gaps, or the quote currency for fixed price gaps. Review **PnL per level** after fees. It counts our fee at the rate your account pays right now, with your level, the NFT and your partner code, and it changes by itself when that rate does; on an exchange where you pay our fee with credits it counts none of ours. On a DEX, once Level size is set, it also takes off two network fees, one for the buy and one for the sell, at your trading settings; before that it is after the swap fee only. When either coin charges a transfer tax on every buy and sell (Token-2022), **PnL per level** counts each coin's transfer tax too and names it in its after-fee note. Tight spacing can leave very little profit per completed trade; the final result depends on actual fills.

## Margin, Investment and Level size

**Margin**, on perpetuals, shows the exchange's margin mode and leverage for the coin and changes them where supported. On a coin whose leverage you've never set, that is the exchange's own default, which can be Cross at the highest leverage, so check it before you launch. Where the exchange doesn't state one, it's the one you last chose there, else Isolated 5x. While it's being read, the row shows its loading ring and no leverage, or the one you last chose there; a bot launched at that moment runs at the leverage the exchange has. A change goes to the exchange as soon as you pick it, as in the order form; if the exchange refuses it, the reason shows under the row and the row goes back to what the exchange has. If the exchange still has another leverage when you launch, the bot runs at the exchange's and tells you which after Launch. Check [Margin and liquidation](grid.md#margin-and-liquidation) before launching. With % of account, DCA and Grid size their orders using your chosen leverage, including in portfolio margin. In portfolio margin, a refused leverage change is shown as a warning; the bot can still submit orders.

**Investment** is the planned orders' total in the quote currency. Changing it changes Level size. The derived amount keeps its precision until each order is rounded down to the exchange's size step, or one step up where that would take it below the exchange's minimum. The remainder stays in your account. On spot, **% of account** uses the total balance of the pair’s quote coin, including amounts locked in orders, for the whole grid layout. Only your cash counts, never the open profit or loss of your futures: with 1,000 USDC in cash, 50% is 500 USDC whether your futures are 300 up or 300 down. Each new buy is sized from your account as it is then: the quote coin you hold plus the coins this grid bought, at what it paid for them. Coins you let it use with **Use them** don't count. So the grid's orders grow as your account grows and shrink as it shrinks: at 100% of 1,000 USDC over three levels each buy is 333.33 USDC, and after a deposit of 500 the next is 500. Two grids on % of the same account share it: after one grid buys 250 USDC of coins, the other plans from 750. With 1,000 USDC, 0.5 BTC and 300 USDT, 50% on a USDT pair plans 150 USDT; on ETH/BTC it plans 0.25 BTC. The **Use them** choice controls the coins used for opening sells. On perpetuals, the share uses account value including unrealized PnL and targets **Approx. margin**, the most your account needs for the grid to reach its stop. On a pair priced in SOL, each new buy also leaves the SOL the wallet keeps for network fees (about 0.005 SOL) and two swaps' fees for each level, so as your SOL runs low the grid's new buys get smaller.

**Level size** sets each opening's quote value or coin quantity. At 100 USDC per level, price 100 buys 1 coin and price 80 buys 1.25. Coin sizing keeps the planned quantity equal. Typing Level size returns Investment to the quote currency.

**Reinvest** increases future openings with profit; losses make them smaller. Resting openings keep their sizes until they trade. With % of account it stays on: account value already includes the result. Check the preview after changing sizing. A closing order keeps its opening's quantity unless **Profit in** is the coin, which then sells only enough to give back what its opening cost. While the coin is picked, Reinvest is greyed and off: there is no quote profit to grow the next opening from, and its setting is kept for when you pick the quote again. Review the coin amount as well as its quote value before choosing your unit. Choose quote sizing if you want each planned opening to spend the same amount, or coin sizing if the quantity matters more to you.

### Profit in

On spot, **Profit in** chooses which coin you are left with as profit when a round trip closes. The row shows the pair's two coins, the money coin on the right: **SOL | USDC** on SOL/USDC. It starts on the money coin, USDC; on Solana, the coin the pair's price reads in, whichever way round you picked the coins.

With the quote, each closing order sells all the coins its opening bought, and your profit is the USDC left over. With the coin, each closing order sells only enough coins to give back what its opening spent, fees included, at the closing price, and the SOL left over is your profit. Those coins are yours from that moment: the grid does not count them in its position, **Stop** with **Close position** does not sell them, and a Force close leaves them. Choose the coin when you want to accumulate it.

When a closing would leave nothing over, the row says "Nothing left over to keep", and you can still launch.

The choice is remembered for each pair on each exchange in this browser, for the Grid, DCA and order forms. It shows on spot only, never on futures. You can change it on a running grid in **Parameters**: the next closing follows it, and closings already resting keep theirs. [Running a Grid](grid-running.md#profitability) shows the coins the grid kept under Realized PnL.

<figure><img src="../pictures/grid/setup-3-sizing.webp" alt="The Grid form, the arrow at Investment" width="430"><figcaption></figcaption></figure>

## Trailing exits and Follow

**Trailing exits** is off by default. On Long and spot choose **Top level** to trail only the top sell, or **All levels** to trail every closing order. Short has **Bottom level** for the bottom buy, and Neutral has only All levels.

**Trailing distance** sets the reversal that closes the trade at market: 0.5% unless you change it, from 0.1% to 99%. A selling trail starting at 100, rising to 110 and reversing 1% triggers at 108.90, before fill fees and slippage. Leave room for the trail: a distance as large as the after-fee PnL of its level can give back the expected gain, and the form warns you before the launch.

With levels at 90, 100 and 110, Top level and 0.5%, coins bought at 100 start trailing at 110. If the price climbs to 124, they are sold on the fall back to 123.38. On a Short with the same levels, a sell at 100 is bought back by the trail that starts at 90: after a low of 76 it buys at 76.38.

You can change the choice and the distance on a running grid. Exits that still wait take the new setting right away. One that already follows the price finishes with the distance it started with.

Long and spot follow up by default, Short follows down, Neutral neither. The number of levels stays the same.

For Long and spot Follow up, the top sell finishes first. If the top is 100 and levels are 10 apart, the grid waits until 110 before moving. It cancels the lowest buy and rests a buy at 100 after the cancel is confirmed. The new top stays empty until that buy fills; its coins are then sold there. Short Follow down does the same in reverse with the bottom buy and a replacement sell. Range notices stay quiet while the grid waits for a full step or for a trailing exit at its edge.

The box beside **Follow up** limits following above Grid top; the box beside **Follow down** limits it below Grid bottom (the bot's card calls them **Up to** and **Down to**). Choose a price or percentage: top 100 with a limit of 10% gives 110. The limit stays at that price as the grid moves. While the box is empty, **no limit** stands under the Follow name; once you type a limit, the line gives its price, such as **to 110 USDC**. Switching Follow off keeps the current range. At a limit, trading continues in the last range. For example, reaching Up to 110 does not close the position or cancel the grid. Use a stop if you want a price to end the strategy.

<figure><img src="../pictures/grid/setup-4-trailing-follow.webp" alt="The Grid form with Trailing exits and both Follow switches on, the arrow at Trailing exits" width="430"><figcaption></figcaption></figure>

> Following against your grid's direction can close a level at a loss; either direction can do so on Neutral. Review the estimated loss and funds needed, especially with coin sizing at higher prices.

## When to stop

Grid stops run in goodcryptoX and need it running to fire.

**Stop above** and **Stop below** stop at a percentage beyond Grid top or bottom. With Follow, the distance is beyond the follow limit: a limit of 150 plus Stop above 5% gives 157.50. That stop stays fixed while the grid follows. A direction following without a limit has no price stop: its stop reads **needs a limit** until you type one. Check the stop price on the chart. Set the stop for the point where you want the trading plan to end, and check that liquidation would not come first. A Stop above of 0% stops at Grid top itself and asks with **Launch anyway**.

<figure><img src="../pictures/grid/setup-5-stops.webp" alt="The Grid form, the arrow at Stop above" width="430"><figcaption></figcaption></figure>

**Close position on stop** decides whether a price stop, your Stop or an error also closes the position at market. Unticked, the remaining position stays yours to manage.

**Take profit** stops and closes when total PnL reaches your target. It includes the open position: 120 realized and −30 unrealized is 90 total, so a target of 100 has not been met.

**Stop loss** stops and closes when total PnL reaches your loss limit. For example, 20 realized and −70 unrealized reaches a loss of 50. Use it with the open position's risk in mind, not just profits from completed trades.

**Max drawdown** stops and closes after a fall from peak total PnL since you set it. Peak 300 followed by 250 is a drawdown of 50. Use drawdown when you want the exit to follow the result as it improves, rather than stay at one fixed loss amount.

**Stop in Neutral position** makes Take profit wait for the target and a flat bot position at the same time. Without a target, Long, Short and spot stop at their first flat moment with nonzero total PnL; Neutral needs a target. Other account positions and coins kept as profit do not prevent a flat bot position.

> Stop loss and Max drawdown close immediately when triggered, regardless of the Neutral choice. Market closing fees and price changes can take the final result past your limit.

### Max loss at a stop

Under each stop's field the form shows **Max loss**: the most the grid can lose when that stop fires, fees included, as a share of its Investment and in money. It is the worst case: the price goes straight from the start to the stop and every order on the way fills. Any bounce on the way closes a round trip at a profit, so a real run usually loses less. A Neutral grid shows a figure under each stop; a Long grid's Stop above and a Short grid's Stop below show none.

- With **Follow**, the figure counts the levels the grid sells at a loss as it follows toward the stop, or the most it can lose after following away from it as far as its limit lets it.
- **Max loss: no limit** means there is no most: with both follows on, with a follow away from the stop and no limit, when a round trip loses after fees, or with Follow up on a coin that taxes every transfer, where the loss at the stop grows with each move. The tooltip says why; a **Stop loss** caps it.
- When a **Stop loss** or **Max drawdown** ends the grid first, the line says so. With **Close position on stop** unticked it reads **Loss at stop**, and the position stays open.
- A grid that starts on a signal with a fixed range is figured from its worst start: the top of the range for Stop below, the bottom for Stop above.
- On a coin with a transfer tax (Token-2022) the levels and the stop are the market's prices, and the tax is a cost: the figure counts it on the start's buy, on each buy on the way, and on the sale at the stop. The position the grid can hold, the Follow loss and Levels from a typed PnL per level count it too, and a PnL per level of exactly 0% warns as a negative one does.
- No figure is shown yet: with Reinvest on; with the investment in % of the account; on a Neutral grid with one follow on and its limit set, under the stop that follow moves away from (and under a Long grid's Stop above with Follow down, a Short grid's Stop below with Follow up); with a follow limit more than 1,000 levels away; on a running grid.

> Max loss is an estimate, not a guaranteed limit. Gaps can make the loss larger, funding is not counted, and on perpetuals liquidation can come first: then the line shows the larger loss.

## Notify me

Choose **Every order**, **Every PnL change**, **Range, follows, resizes** and **Starts, stops, changes**. Every order is off initially; the other three are on. Use Every PnL change if you want results from completed round trips without a message for every opening fill.

Actions you take yourself send no message when their result is there at once. Later events and automatic changes do. Errors and problems needing your decision arrive regardless of the switches. You can change the switches while the grid runs. Set up [Telegram](../telegram.md) to receive alerts there.

## Check the funds and launch

**Position** is the maximum possible exposure the grid can build. On perpetuals, check it alongside **Approx. margin** and **Est. liquidation**, including the [margin warning](grid.md#margin-and-liquidation).

<figure><img src="../pictures/grid/setup-6-launch.webp" alt="The Grid form with the liquidation warning, the arrow at Launch" width="300"><figcaption></figcaption></figure>

On Solana, the top of the Grid form shows two cards: **Spend**, the coin the grid pays with, and **Get**, the coin it trades, each with your balance inside it; press a coin to pick another one. A spot Grid is always long: it spends the coin in **Spend**. The round switch between the cards turns the pair, ZEC/USDC to USDC/ZEC, so the grid spends the other coin. The form keeps your levels, percentages and switches. The prices start again at the new pair's price, and amounts set in the old pair's money are cleared; **% of account** stays.

On Solana, the Grid's **Max slippage**, **Broadcast mode** and priority fee or Jito tip sit in one closed **Settings** fold above Funds needed (the swap order form's fold), following the **Solana swap defaults** card in Trading settings until you change them for this bot (choosing the card's value again makes a row follow the card); the start's **Price impact** stands beside Funds needed. A running Grid's **Parameters** show the same fold under **Trading**; its pencil changes the three rows.

On spot, **Funds needed** shows coins and quote currency, with the starting purchase. **You hold** and **Use them** let free coins replace part of that purchase. Starting fees are included. Review both currencies before launching.

On Solana, launch checks cover the funds for your Investment and the SOL for network fees. They also look for a route for the start trade, a level trade and the full exit, and check the price impact of the start and exit. When either coin has a transfer tax, a short line in that coin's box at the top of the form says the tax ("3% buy/sell tax"), and a warning line under **Launch** shows the rate and any scheduled change in full; if a coin's transfer tax changed while you were setting up the bot, **Launch** stops and says "{coin}'s tax changed: check and launch again" so you can review the updated numbers first. Review the warnings before choosing **Launch anyway**.

On any venue, when your grid needs a start trade, it sends that trade first. The level openings wait for its fill. If the start ends with no fill and the Grid took in none of the coins you already held, it stops and leaves the queued openings unsent.

<figure><img src="../pictures/grid/setup-7-spot-funds.webp" alt="The spot Grid form, the arrow at Use them" width="430"><figcaption></figcaption></figure>

Levels below the exchange minimum are still placed, and the exchange may refuse them: a refused level joins the bot's failed orders, and **Fix failed** sends it again. Increase Investment or use fewer levels if needed; the warning still offers **Launch anyway**.

Add a **Bot name** and **Note**, review the summary under **Launch**, then launch. **Launch** asks once more and shows that summary; press **Launch** in it to start the bot, or **Back** to leave the form as it is. **Do not ask again** skips the question, and the switch **Launching a bot** in Settings brings it back. Manual starts now; Price and Signal wait. If goodcryptoX can't confirm a launch, **Launch** waits until it finds out, after a reload and in another tab too; then the bot is running, or the message says "Not sent. Try again". Open the bot to [monitor it and change settings](grid-running.md).

## Coin-margined contracts and hedge mode

On coin-margined inverse contracts, Level size is in USD by default, or in the settlement coin. A USD Level size snaps down to the contract's value when you leave the field; in the coin, the bot works out each level at its own price and rounds it down to what the market trades. Prices are in USD; Investment, margin, PnL and the money amounts in Take profit, Stop loss and Max drawdown are in the settlement coin.

On a hedge-mode account, a Long grid trades the Long position and a Short grid the Short position. A Neutral grid can hold both. Each closing order uses the same position side as its opening, and Close position on stop closes both holdings.

If the account's API wallet or API key expires in under 24 hours, the form shows the same warning: “The API wallet expires in under 24 hours. Replace it in Settings” or “The API key expires in under 24 hours. Replace it in Settings”. **Launch anyway** creates the bot; its automatic openings still wait. Exactly 24 hours remaining does not ask for this confirmation.

## Questions

### How much money does a Grid bot need?

Its **Investment**, the planned orders' total, or a share of your account with **% of account**. On perpetuals, check **Approx. margin**; on spot, **Funds needed** shows coins and quote currency with the starting purchase.

### Can the grid follow the price?

Yes. Use **Follow up** or **Follow down** and set a limit. Long and spot Follow up and Short Follow down wait for the next full level after the edge exit fills. Following against the grid's direction can close a level at a loss.

### When does a Grid bot stop?

At a price with **Stop above** and **Stop below**, beyond the range, or on total PnL with **Take profit**, **Stop loss** and **Max drawdown**. With **Close position on stop**, a price stop also closes the position at market.
