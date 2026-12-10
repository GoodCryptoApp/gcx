# The TA rating

The TA rating is goodcryptoX's rating of 26 indicators on a period's candles; a DCA bot with the **Signal** entry condition enters on it ([setting it up](../bots/dca-setup.md)).

## The 26 votes

Each indicator votes +1 (buy), 0 (neutral) or -1 (sell). The **score** is the sum of the 26 votes, from -26 to 26; the **rating** is the score divided by 26, shown to two decimals ("Strong Buy 0.54").

| Group | Indicators |
|---|---|
| 15 moving averages | EMA and SMA of 10, 20, 30, 50, 100 and 200 (12), VWMA 20, Hull MA 9, Ichimoku |
| 11 oscillators | RSI 14, Stochastic 14 3, Stochastic RSI 14 14 3 3, CCI 20, ADX 14, Awesome Oscillator, Momentum 10, MACD 12 26 9, Williams %R 14, Ultimate Oscillator, Bull Bear Power 13 |

An indicator without enough candles to work out votes 0.

| Score | Signal |
|---|---|
| 14 or more | Strong Buy |
| 3 to 13 | Buy |
| -2 to 2 | Neutral |
| -3 to -13 | Sell |
| -14 or less | Strong Sell |

Buy includes Strong Buy: a bot detecting Buy enters on either.

## When it is worked out

A DCA bot can enter on a TA rating while the candle is still forming. A Grid bot uses closed candles.

The bot enters on the signal showing, not on a change to it. After a cooldown, a signal still showing enters again. With several periods, every one must show the signal at the same time.

If a period's candles are late or cannot be read, its details say "delayed since" and the period keeps its last rating until they come back.

## Signal settings

DCA and Grid share the fixed indicator settings below. You choose the states and candle intervals in **Start when**; you cannot change the indicator parameters.

### Candle periods by exchange

Choose a period your exchange serves when you launch a DCA or Grid bot, copy it, or change its start signal.

| Exchange | Candle periods |
|---|---|
| Hyperliquid | 1m, 3m, 5m, 15m, 30m, 1h, 2h, 4h, 8h, 12h, 1d, 3d, 1w, 1M |
| Binance Spot, USD-M and COIN-M | 1m, 3m, 5m, 15m, 30m, 1h, 2h, 4h, 6h, 8h, 12h, 1d, 3d, 1w, 1M |
| Bybit and Bybit EU | 1m, 3m, 5m, 15m, 30m, 1h, 2h, 4h, 6h, 12h, 1d, 1w, 1M |
| Solana | 1m, 5m, 15m, 1h, 4h, 12h, 1d |

An existing bot keeps its saved periods until you edit its start signal. Programs can read the rating frame from the bot's details. [API and MCP](../agents/api.md#a-bots-start)

### On Solana

A bot on a Solana pair rates the pair as you trade it, on the candles of the coin's main pool. With your own node (a free Helius key), goodcryptoX builds new candles from the pool prices it sees. Older candles come from the pool provider. Without a streaming node, the bot builds candles from prices it reads every few seconds. It can miss a high, a low or the last trade before the candle closes. When the sampled price moves, the bot does not know how much traded. RSI, MACD and Bollinger bands read closes only, so they need no key. The TA rating on 1m or 5m and Price move read highs and lows, so the form suggests a free Helius key there. A candle whose volume is unknown counts in the volume-weighted average like the candles whose volume is known. With sampled prices, goodcryptoX matched 92 to 98% of the Strong Buy starts based on exchange candles within one candle. A free CoinGecko key makes the first ratings load faster.

Without a streaming node, goodcryptoX checks candles of 15 minutes or longer with the pool provider while a bot waits. A check can start one minute after the candle closes. It can take longer when many markets need checking. The bot can use the candle built from sampled prices while it waits for the provider. A correction can change the rating and start a waiting bot. A bot that already started keeps running.

On a quiet coin the chart draws no candle for a period with no trade, while the bot reads a flat candle, as on every exchange. After a restart a 1m or 5m period's rating can differ because its history uses the provider's candles.

### Indicators

| Condition | Fixed definition |
|---|---|
| **TA rating** | The 26 votes described above. Buy includes Strong Buy; Sell includes Strong Sell. DCA uses forming candles; Grid uses closed candles. |
| **RSI** | 14 periods. Oversold is at or below 30; Overbought is at or above 70. Uses closed candles. |
| **MACD** | 12, 26 and 9. Bullish cross crosses above its signal line; Bearish cross crosses below. Uses closed candles. |
| **Bollinger bands** | 20 closes and two standard deviations. The close is at or below the lower band, or at or above the upper band. |
| **Price move** | Fell measures from the highest price since the bot began waiting, looking back no further than your duration; Rose from the lowest. A coin nobody trades keeps the price of its last trade. See the [worked example](../bots/dca-setup.md). |

Every selected condition must hold on every selected interval. DCA's **Direct** uses the agreed side and **Inverse** reverses it; mixed or simultaneous buy/sell agreement waits. Grid uses one chosen signal side. See [DCA setup](../bots/dca-setup.md) or [Grid setup](../bots/grid-setup.md#entry-condition).
