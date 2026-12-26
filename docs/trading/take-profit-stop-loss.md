# Take-profit and stop-loss

Switch on **Take Profit** and **Stop Loss** in the form. They belong to your order: they are placed once it has **filled in full** (an order that ends partly filled leaves that part without them, and says so), sized from what filled, and sell (or buy back) on the other side. Their own **Time in force**, under the block, starts from your trading default unless you choose another; a duration counts from the full fill ([details](tp-sl.md#their-own-time-in-force)). Under the buttons the form says what they will do, in goodcryptoX's words, for example after "Buy 0.5 contracts of HYPE.USDC at 87.88. Once filled:":

- **Take Profit**: "Sell 100% at market if price rises by 5%". With more targets (**+1 TP**) each closes its own share: "Take Profit 1: Sell 50% at limit if price rises by 3%", "Take Profit 2: Sell 50% at limit if price rises by 6%". Targets that add up to less than 100% leave the rest to the stop-loss.
- **Stop Loss**: "Sell 0.5 HYPE at market if price falls by 2%", "Sell 0.5 HYPE at market if price falls to 85 USDC", or "Sell 0.5 HYPE at market if loss exceeds 20 USDC" (the stop is placed where the loss on what you hold reaches that amount). With **Profit in** on the coin, a sale's stop loss buys back what the sale brought, and the summary shows the amount: "Stop Loss: Buy ≈ 1.9 HYPE at market if price rises by 5%".

## Where a stop runs <a href="#where-a-stop-rests" id="where-a-stop-rests"></a>

A stop-loss, take-profit or trailing stop that runs on the exchange can fire even when goodcryptoX is off. A stop that runs in goodcryptoX fires only while goodcryptoX runs. Closing the browser leaves goodcryptoX running on its computer. It is off when you quit goodcryptoX or shut down that computer.

Click the icon inside the **Take Profit** or **Stop Loss** price field and choose the exchange or **goodcryptoX**. Your take-profit targets share one choice. For a standalone stop, use the icon in **Trigger price** or choose a type marked **(native)** in the order type menu. You get the choice where the exchange can hold that order. goodcryptoX remembers your pick for each exchange, separately for spot and futures.

The order card shows the exchange's logo when the exchange holds the order. Open its details and look for **Runs on** to see where the order is now. If the stop uses a price other than the last trade, **Fires on** shows which one. To move a resting stop, cancel it and place it again. An agent can move it with `changes.custody`.

A stop with a trigger timeout runs in goodcryptoX. If a setting keeps the stop with goodcryptoX, the exchange's choice in the menu is greyed out and says why, such as "Bybit can't wait before firing". See which stops can run on [Hyperliquid](../venues/hyperliquid.md#stops-on-hyperliquid), [Binance](../venues/binance.md#stops-on-binance), [Bybit and Bybit EU](../venues/bybit.md#stops-on-bybit) or [Solana](../venues/solana.md). On [Coinbase](../venues/coinbase.md#stops-on-coinbase), stops run in goodcryptoX across Spot, US and European futures, and Global Derivatives. See also [Binance.US](../venues/binance-us.md) for its spot stops.

A stop on the exchange fires on the price that exchange uses for its stops, the last trade or the mark price, as its page says. goodcryptoX tells you if the last trade passes a Stop Market running on the exchange and it hasn't fired. For a stop on the mark price, it does so only where the exchange's page says it does.

goodcryptoX places attached take-profits and stop-losses once the entry fills in full. If the entry fills while goodcryptoX is off, the position has no attached exits until goodcryptoX starts again. A stop on the exchange covers only the size the exchange confirmed when it was placed. What you add to the position while goodcryptoX is off isn't covered by it.

On the exchange, a take-profit and a stop-loss are two separate orders, not a linked pair. When one fills, goodcryptoX cancels the other, so it needs to be running for that. If a take-profit fills while goodcryptoX is off, a separate stop on the exchange can still be there when you open another position. Say your take-profit sells 1 BTC and you buy 2 BTC on the same market before goodcryptoX is back. If the old stop fires, it can sell 1 BTC from your new position. A separate exit can also sell coins outside the part you selected, including a bot's coins, while goodcryptoX is off.

If an averaging order fills while goodcryptoX is off, a bot's stop that an agent put on the exchange can still fire for its old size. See [what happens to the rest](../bots/dca-setup.md#does-the-bot-work-while-goodcryptox-is-off).

### If the exchange refuses or cancels an exit

If you still hold the position or coins, goodcryptoX takes over a conditional exit the exchange refuses to place or removes without giving a reason before it fires. This also applies if the exchange cancels a reduce-only exit before it fires. goodcryptoX tells you when it takes over. The exit keeps its level and covers up to its remaining size or what you still hold, whichever is smaller. If the price is already past the level, the exit can fire as soon as goodcryptoX takes over.

If the exchange refuses the exit as it fires with nothing filled, goodcryptoX tells you and leaves the next trade up to you. The same applies if the exchange cancels it for lack of margin or funds with nothing filled. For a manual exit, the order offers **Place again**. If the exchange removes a partly filled exit, goodcryptoX can send a market order for the rest.

With nothing filled, canceling a manual exit on the exchange ends that exit and its card says **Canceled on the exchange**. Self-trade prevention also ends an unfilled exit. If the exchange liquidates the whole position, its exits end. If it liquidates part of it, they keep working for what's left.

A standalone stop on the exchange is taken over too when the exchange refuses to place it, if it's reduce-only or, on spot, sells coins you hold: goodcryptoX watches it at the same level and tells you. So is any stop goodcryptoX was already watching that you move to the exchange. A standalone stop that would open a position ends with the exchange's answer, and so does one the exchange removes later.

## Take Profit type

A limit take-profit can fill at its price or better. A market take-profit sends a market order for its share when it fires. Where the form offers the choice, use the icon in the field to choose where a market take-profit runs.

## Buying back after a spot sale

The stop-loss of a spot sale buys the coin back at a higher price than you sold it, so it costs more than the sale brought in. If you don't have the extra money when it triggers, goodcryptoX buys as much as your free balance pays for and tells you the rest wasn't bought. The form warns you before you place the order, and you can still place it. To buy back with only what the sale brings in, set **Profit in** to the coin.

Sell 0.002 ETH at 1,559.10 with a stop-loss at 1,591.40: buying all of it back takes about 3.19 USDT with the fee. With 3.12 USDT free, goodcryptoX buys back a little under 0.002 ETH.

If nothing could be bought, the order stays in **Open orders** with **Place again**, which buys what your balance pays for then.

## Profit in

On spot, a take-profit can leave your profit in the coin instead of the quote, and a sale's stop-loss can buy back with only what the sale brought in: [Profit in](manual-trading.md#profit-in) chooses it for all the order's exits.

## Spot stop-loss with a Limit take-profit

When a spot limit take-profit holds the coins and your stop-loss runs in goodcryptoX, goodcryptoX cancels the take-profit before selling. The price can move in the meantime, so the stop-loss may fill lower than expected. If the cancellation fails, the stop-loss may still be waiting. A Market take-profit holds no coins, so there is nothing to cancel and the stop-loss sells in one step.

## Trailing Stop Loss

**Trailing Stop Loss** follows the price at the distance you set when it moves your way. It stays where it is when the price reverses.

For a Buy filled at 100 with a 10% trailing Stop Loss, the stop starts at 90. If price rises to about 111.11, the trigger rises to 100; a fall leaves it where it is until touched.

## Trailing Take Profit

**Trailing Take Profit** replaces the targets with one trailing exit: "Activate at ~102. Trail (follow) market once activated. When it moves 1% against me - Sell 100% at market". Nothing trails before the activation price; the trailing distance then determines the trigger behind the favourable price.

## Following Take Profit targets

**Follow TPs** (once both are on) moves a stop-loss as targets fill: **Off** leaves it; **Move to breakeven** moves it to your average entry once the first target filled; **Follow TPs** moves it to the entry after the first target, then to the previous target's level after each next one.

## Reduce only for attached exits

Keep **Reduce only** on for a perpetual order's attached Take Profit and Stop Loss if they must only close the position. It prevents an exit from flipping the position if other trading has already reduced or closed it. New orders and bots use the Reduce-only on TP / SL default; changing that default does not rewrite existing exits.

For an attached Stop Loss, **SL timeout** works as described under [Trigger timeout](manual-trading.md#trigger-timeout). For the whole set of attached exits, see [Time in force](manual-trading.md#time-in-force).

On a position you already hold, however you built it: [Take-profit and stop-loss on what you hold](tp-sl.md). Every take-profit and stop-loss block, on an order or a position, is a row of [My trades](trades.md).
