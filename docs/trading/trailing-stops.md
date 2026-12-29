# Trailing stops

Choose **Trailing Stop (native)** where available to leave the stop on the exchange. See [Where a stop runs](take-profit-stop-loss.md#where-a-stop-rests) to check where yours is. If you change a trailing stop the exchange holds once it has started trailing, it is placed again and trails from the price at that moment.

## Trailing stop

With **Trailing Stop** in goodcryptoX, set a distance in percent or in the quote currency. A sell stop trails a rise and fires at market on a pullback. A buy stop trails a fall and fires at market on a bounce.

**Trailing Stop Limit**: A trailing stop that places a limit order at the trigger price, instead of a market order, when the price touches it.

**A trailing stop, for example.** With BTC at 10,000 you place a Trailing Stop sell 10% away: the trigger is at 9,000. The price rises to 11,000 and the trigger follows to 9,900. The price falls back: the trigger stays at 9,900, and when the price touches it, goodcryptoX sells at market.

## Reverse trailing stop

**Reverse Trailing Stop (Buy the Dip)** trails a rise and buys on the pullback. **Reverse Trailing Stop (Sell the Pump)** trails a fall and sells on the bounce.

**Reverse Trailing Stop Limit**: The same, with a limit order at the trigger.

## Trailing start and Improve only

**Trailing start price** sets where the order starts trailing. Leave it empty to start trailing when you place the order.

**Improve only** (trailing stops): "Adjust trailing algorithm so it will not trigger until price improves from current market price (or trailing start, when specified)". Trailing begins only once the trigger would sit at your starting price: the market when you placed the order, or the trail start. A sell trailing 10% from 10,000 starts trailing at 11,111.11, with the trigger at 10,000; a Market fill can still slip. Not offered on a reverse trailing stop: the box shows only for a trailing stop and a trailing stop-limit.

Turn **Improve only** off on a waiting order with no trailing start, and it trails at once, from the market when you placed it. If the exchange was holding the order, goodcryptoX takes it over and watches the price itself. An order whose **Send** time hasn't come yet stays where you put it and starts trailing when it is sent.
