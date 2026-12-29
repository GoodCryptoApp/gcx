# Grid bot

<!-- Source: https://docs.goodcrypto.app/perp-dexs/bots/grid-bot. The old introduction, cycle and modes are the base; D2b/D2c and DOCS-AUDIT-3.1 govern the 3.1 facts. -->

A Grid bot in goodcryptoX buys and sells at set prices within your chosen range. You choose the range, the levels and the amount to trade; the bot repeats those trades as price moves back and forth.

<figure><img src="../pictures/grid/trade-page.webp" alt="The Trade page with the Grid form on the right and its range and orders on the chart" width="563"><figcaption></figcaption></figure>

## Why use Grid Bot?

Markets rarely move in straight lines. Even during strong trends, price constantly oscillates: moving up, pulling back, bouncing, consolidating, and repeating.

Suppose BTC starts at $80,000, rises to $95,000, falls to $82,000, recovers to $91,000, drops to $85,000 and finally returns to $80,000. Holding BTC throughout leaves you where you started, before fees. A grid gives you a way to trade the moves along that journey.

On a fall, it buys at your lower levels. On a recovery, it sells against those purchases. Each completed pair can earn a small realized profit after fees. You do not have to choose a new entry and exit for every swing: the bot keeps trading within the plan you gave it.

You can use this approach when you expect a sideways market, or combine it with a directional view on perpetuals. The important choice is the range in which you expect price to keep moving. A wider range gives the bot more room; a narrow range concentrates its trading around fewer prices.

> Completed trades can earn money while the position still held loses more. A profitable series of round trips does not guarantee an overall profit.

### Best market conditions

On perpetuals, **Neutral** lets you trade those swings without opening an initial directional position. Look for a range you are willing to trade throughout, including its edges.

A volatile trend can suit **Long** when your view is bullish, or **Short** when it is bearish. You still need swings within the range to complete grid trades. A price that keeps moving one way can build exposure on the losing side or leave the range behind.

Before choosing a range, decide which position you are willing to keep if price leaves it. Choose the range and mode together. If your plan depends on price returning, consider what you will do if it does not. A sustained move outside the range can outweigh the profits already earned.

### Common use cases

- **Trade a sideways market.** You expect price to move between support and resistance, but have no strong view on its next direction. A Neutral perpetual grid places buys below the market and sells above it. Review the exposure at both edges before launching.
- **Trade a directional view.** You expect an upward trend with pullbacks. A Long grid can sell parts of its position as price rises, then buy on declines. Short does the reverse for a falling market. Choose the direction for the position you are willing to hold when price moves against you.
- **Accumulate spot coins through swings.** A spot grid buys coins and sells against those purchases as price moves through its range. [**Profit in**](grid-setup.md#profit-in) lets you keep profit in the coin. It still trades in both directions; use the [DCA bot](dca.md) if your plan is a ladder of purchases to keep.
- **Put coins you already hold to work.** On spot, **Use them** lets free coins replace part of the grid's starting purchase. Upper selling levels can sell those coins as price rises, while lower levels buy. This is an ongoing trading plan: consider whether you want the bot buying again after a sale.

## How Grid trading works

Your grid has an upper price, a lower price, a number of levels and an amount for each level. The bot spaces those levels across the range. In Neutral mode, buy orders sit below the market and sell orders above it, with one level empty to leave room for the next move.

An opening buy has its closing sell target one level higher. An opening sell has its closing buy target one level lower. Together, the opening and closing orders are a **round trip**. With Limit exits, reaching the next level can complete the pair; where Trailing exits is on for that level, it starts a trail instead.

For example, buying 0.01 BTC at 79,000 and selling it at 81,000 earns 20 in the quote currency before fees. The actual result depends on the fills and trading fees. More levels give you more closely spaced opportunities, with a smaller price gap for each trade.

With Follow off, no new opening levels are added outside your range. A trailing exit can still fill beyond it. The bot keeps its accumulated position and waits for price to return. If price stays outside, you continue holding that exposure. Check your stop choices before launching, especially with leverage.

## Grid mode

On perpetuals, **Grid mode** offers **Neutral**, **Long** and **Short**. The choice changes the position you start with and the exposure you can build as price crosses the range. Choose the mode for your market view, then check the maximum position in setup.

### Neutral Grid

Neutral is the default. It starts flat, with buys below the market and sells above it. A fall builds a long position; a rise builds a short. Price returning through the range gives the bot opportunities to close those trades.

If price breaks below the range, you can be left long. Above it, you can be left short. Only one side's openings fill on that move, so exposure can be smaller than a comparable Long or Short grid moving against you. Use Neutral when you have no strong directional view and are prepared for either outcome.

### Long Grid

Long can start with a long position to supply selling targets above the market. A full starting fill is not assured; depending on the range, it can also start partly filled or flat.

As price rises, the bot sells parts of that position: for example, 0.01 BTC at a time. If price falls, it buys more and the long grows. Choose Long for a bullish view, with enough funds for the lower buying levels.

### Short Grid

Short can start with a short position to supply buying targets below the market. A full starting fill is not assured; depending on the range, it can also start partly filled or flat.

As price falls, the bot buys back parts of the short: for example, 0.01 BTC at a time. If price rises, it sells more and the short grows. Choose Short for a bearish view, with the upper selling levels in mind.

### Spot Grid

Spot has one grid mode. You own the coins it buys; it cannot open a short and uses no leverage. It can buy coins at the start for upper selling levels, or use free coins you already hold. Check **Use them** and the starting purchase in [Grid setup](grid-setup.md#check-the-funds-and-launch).

## Trailing exits

A trailing exit doesn't sell at its level. It follows the price up from there and sells once the price falls back by your Trailing distance; on Short it follows the price down and buys on the rebound. You choose which levels do it:

- **Top level** (Long and spot) trails only the top sell. On Short it's **Bottom level**, the bottom buy.
- **All levels** trails every closing order. Neutral offers only this one.
- **Off** closes every trade at its level.

With levels at 90, 100 and 110 and Top level on, coins bought at 100 are sold by the trail that starts at 110, and coins bought at 90 are still sold at 100. This works with Follow on or off.

On an exchange with an orderbook, goodcryptoX holds the outer exit in the app and sends a market or IOC order on the pullback. The exit pays taker fees and can fill beyond the trigger price. Until it starts it stands in your open orders as **Waiting**. On spot, the coins it will sell are kept for it: another Grid started with **Use them** doesn't take them.

## Follow the price

On a Long or spot grid, Follow up lets the top sell finish first, trailing or not. The grid waits until price reaches the next full level. It then cancels the lowest buy and places a buy at the old top after the cancel is confirmed. Short grids mirror this with Follow down. The new edge stays empty until an ordinary round trip places an exit there.

The wait between levels sends neither a **Grid out of range** nor a **Grid in range** notice. Those notices apply when the grid can no longer follow in that direction.

Following against the grid's direction can close a level at a loss. Choose directions and limits in [Grid setup](grid-setup.md#trailing-exits-and-follow), with enough funds for the range you allow it to reach.

## Starting on a signal

You can wait for chosen signals before the grid starts. No grid orders are placed while it waits; choose the conditions and check your mode in [Grid setup](grid-setup.md#entry-condition).

Choose a value or coin amount for each level, your investment and whether to reinvest in [Grid setup](grid-setup.md). After launching, use [Running a Grid](grid-running.md) to monitor results, change settings and find answers to common questions.

## Margin and liquidation

**Approx. margin** is what your account needs for the grid to reach its stop, fees included: the most it needs at any moment while the price runs to the stop. With no stop, it is what the account needs for the grid to fill its last level. The loss at the stop is not added on top of the orders' margin, because it comes out of that same money.

Say a long grid has five buys of 100 USDT, from 0.99 down to 0.95, and a stop at 0.90, at 10x. The exchange takes about 50 USDT as margin for the orders. If the price runs down through every level to the stop, the grid loses about 36 USDT and the exchange keeps about 12 more back; that is less than the 50 already locked, so Approx. margin is about 50 USDT. At 3x it is about 167 USDT, the margin the orders lock. On **Isolated**, Approx. margin is that margin at placement. With **% of account**, the grid is sized so that Approx. margin is that share of your account. Leverage can bring liquidation before price reaches the grid's edge or stop.

Check **Est. liquidation** and the warning before launching. Use the offered lower leverage, move your stop before liquidation, or consider Cross where supported. The bot never adds margin by itself. These are estimates: fees, funding, gaps and other positions can change the outcome. Reaching the range's edge gives no protection against a further move. On Cross, Est. liquidation assumes every order fills and nothing else in your account changes.

On an API key’s last day, Launch warns that it expires in under 24 hours. **Launch anyway** creates the bot; new automatic openings still wait. Resting orders, fills and exits continue. After expiry, the exchange answers sends.

## Grid on a Solana wallet

The spot grid keeps Levels, Grid top/bottom, linear or log spacing, coin or quote sizing, Activation price, both Follow switches and their limits, moving stops, [Profit in](grid-setup.md#profit-in) and Reinvest. It buys the coins its sells need; **Use them** can supply free coins you already hold. There is no spot mode selector.

The start sends one Market swap immediately. Its quote budget comes from the combined coin quantity at the start reference price; fees never enlarge that budget. It has no Grid top price bound and never waits for a better price. When the Grid starts right away, the buy is checked against the quote Launch got: if it would bring over 1% less, it isn't sent and the bot ends with **The price changed**. Launch it again to start at the new price. An estimated quote isn't checked. Actual coins received supply the lots, including an exact final partial lot. Price impact above 10% warns at Launch; **Launch anyway** still sends. A route or slippage refusal appears through the bot's normal repair path.

Levels are local Stop Market swaps. A quote must confirm the level at its own size and side before it sends. A rejected quote leaves the level eligible and shows one activity per episode: **Price reached, but this size would buy above it. Trying again** (or **sell below it** for a sell level) when the quote at your size misses the level, **The price at this size is outside Price protection. Trying again** when Price protection holds it, **Price impact unavailable** while a coin has no dollar price, and **Couldn't prepare the swap. Trying again** when the swap could not be prepared. Only actual ended fills create counters. An unknown transaction holds its exposed spend and cell; independent levels continue.

Following up requires an executable sell quote at the affected level's size; following down requires a buy quote at that size. A source-price spike alone moves neither the range nor a trailing exit's mark. Confirmed extremes survive a restart. Trailing exits remain local trails at their cells. Their profit figure compares them with plain exits at the same levels. Grid levels keep price-impact protection; selling stops, including Max drawdown and price stops, always sell, and so does the sale at a loss when the range follows the price down. If no quote can be had while the price stays past a stop loss, you're alerted after a minute, and after five minutes the stop fires anyway.

[AMM settings](../panel/trade-form.md#solana-orders) inherit the current global values unless this bot overrides them. Clearing an override restores inheritance at the next unsent preparation. Modify uses the same settings rows, without resetting unchanged cells or signed swaps. An incompatible copied template names its unsupported fields so you can choose supported settings.

Realized PnL uses net receipts and subtracts additional wallet-paid costs once. Included swap fees are informational; returned rent and a wallet top-up are not bot profit or shared bot expenses, except a top-up paid with the bot's own coins, which is that bot's cost. Original fee coins remain recorded; unknown valuation shows an estimate and Not priced until a rate is known. PnL per level estimates both swaps using the current preview’s costs, with fixed network fees and tips applied to each level’s amount. Costs in the pair’s coins are priced at the available quote; other costs retain their native amount beside Not priced. Missing network estimates also show Not priced. A configured Jito tip remains in the estimate before a preview arrives. Parameters uses the same cost basis, swap-fee fallback and Not priced when no preview is available. An estimated negative spread warns and still offers Launch anyway.

Grid profitability keeps **Initial / Current / Average**, default Initial. Local levels and pending swap input are not exchange holdings. Average time-weights the current plan while the bot actually holds a position; an unchanged plan of 700 active for two days remains Average 700 whether holdings grew from 100 to 300.
## Questions

### Does a Grid bot work in a trend?

It can: a volatile trend can suit **Long** when your view is bullish, or **Short** when it is bearish, and the bot still needs swings within the range to complete trades. A price that keeps moving one way can build exposure on the losing side or leave the range behind.

### When does a Grid bot take profit?

Each round trip, an opening and its closing order one level away, can earn a small realized profit after fees. A **Take profit** target also stops the bot and closes the position when total PnL reaches it.

### Does the Grid bot work on spot?

Yes: spot has one grid mode. You own the coins it buys; it cannot open a short and uses no leverage.

On a shared Solana wallet, each bot owns its swaps and actual net inventory. If 100 USDC buys 10 CAT with a 0.03 CAT output fee, the bot holds and can close 9.97 CAT; its average is 100 / 9.97. That fee is shown in Fees and is already included in the received amount. Network fees, priority fees and tips belong to the bot that sent the swap. Wallet top-ups and returned rent stay with the wallet; rent is principal, not trading profit. If the wallet has no SOL and nothing else to buy it with, the bot first sells a little of the coin it's selling for SOL. That shows in the bot's **Exchange fees**, and its sell is that much smaller. Stopping one bot closes only its own share when Close position on stop is selected; the other bot continues.
