# The Coin tab

Open **Coin** after **Bots** on Trade. On a phone, scroll past the chart and order form to reach the tab strip. You can scroll the tabs sideways.

Press either coin in the card’s header to see its facts. The chart and order form keep the market you’re trading. On Solana, the shortened address under the coin’s name belongs to the selected mint. Use the copy button beside it for the full address. When a saved layout had Coin open, Trade restores that selection.

## Price and activity

The card shows the coin’s market cap, supply and available highs and lows. **Market cap / FDV** shows one figure when the two are the same and both when they differ; **Circulating / Total supply** works the same way, using the max supply as the second figure on exchange coins that have one so the row matches its supply bar. Orders and bots set by market cap use their trading price and supply calculation.

Choose a period at the right of the activity section: **1H**, **6H**, **24H**, **1W** or **1M**. The card starts with **24H**. Short periods can show the selected mint’s trading volume, buying pressure and trader counts. Buying pressure is buy volume less sell volume. When Jupiter has no statistics for a Solana mint, Trading volume and Trades can come from its pairs on DexScreener. Each figure requires a value from every matching pair for that period. For **1W** and **1M**, the coin's main pool shows its price change, its **Pool volume** and the volume change against the week or month before. With your own Birdeye key saved in **Power up Solana**, **1W** and **1M** show the coin's whole trading volume with its buys and sells, buying pressure and trade count in place of the pool's volume and its change. Without one, **Add a free Birdeye key** stands in their place and opens Birdeye's row.

## Company

On a token of a US-listed stock, **Company** appears before **Markets**. Without any API key, goodcryptoX reads public SEC EDGAR filings for the company and shows **Market cap**, **P/E**, **Revenue (12M)**, **Dividend yield** and **Sector** where eligible (multi-class US companies and foreign filers show Revenue and Sector; valuation rows wait during a stock split until the next quarterly filing). ETFs and non-US stocks have no Company block.

Add your own free Finnhub key in **Settings › General › Stock data** to also show **Stock price**, **Premium** against the token’s price per share, and **Next earnings** when verified. See [Stock data](stock-data.md).

## Markets

Each row is a market where the selected coin is the one bought and sold (the base), in two tables: spot, and perpetuals and futures. Spot rows show the pair and **Volume 24h**; perpetual and futures rows also show **Open interest**. **Volume 24h** is that market's turnover in the coin, and each table lists the largest first. On Solana, a pair trades through every pool of its coin, so the coin's only Solana row shows the coin's 24-hour volume when its own pool states none. With a single kind of market, the table has no Spot or Perps line. A row whose volume is not known yet shows a loader; one with no figure comes after the others with a dash.

Press a pair to open its listing on Trade. Use **Show more** to see additional listings. Below the listings on exchange markets, expand **Trading specs** for the selected market’s price increment, order sizes and other trading rules. Those rules apply to the same market when you switch coins.

When the market on screen is itself a perpetual or futures contract, **Futures** shows that contract's funding and open interest. Expand **Funding history** to compare the last 24 hours, 7 days and 30 days in one table. **Average rate** gives the average payment per funding interval. **Annualized** shows what that average would amount to over a year at the same interval. A period needs continuous settlement history and a verified payment interval to show a figure. Below the table, a chart shows each day's funding as a yearly rate over 7, 30 or 90 days: green when longs paid, red when shorts paid, grey on days nothing was paid either way. A day with no settlement record leaves a gap in the line. Point at a day to see what was paid that day.

## Holders, contracts and links

On Solana, expand **Safety** to read the RugCheck report and available mint and freeze authority details. Each reported risk is one line with its level; point at it for the explanation. A report that lists no risks and an unavailable report have separate labels. The card can also show holder concentration and Jupiter’s audit observations; a coin Jupiter flags as suspicious has a red warning sign beside its ticker.

Some coins keep part of every transfer for their issuer: a tax on every buy and sell, set on the coin itself. Such a coin has a yellow warning sign with the tax beside its ticker (**3%**, **5% sell**, or **0% → 3%** when a new tax is set to start). Point at it to read the tax, the most it takes from one transfer and whether it can be changed. The tax is a rate, so one transfer can pay a little more or less than it says: the cap, or the rounding to the coin's smallest unit. The order form, Modify, the DCA and Grid forms and a bot's card (under the account and pair) show the same tax, and their estimates count it.

The header can show the project description. Use **Show more** at the end of the second line to read the rest. The coin’s links (its website, X and the rest, with RugCheck and Bubblemaps) are one row at the bottom of the card. **Other chains** lists available addresses when the selected Solana mint matches the provider’s contract record. On an eligible exchange asset, **Contracts** lists addresses when an independently reviewed address matches. Each row identifies the network for the address you copy.

Open an order or bot’s Details to copy the saved Solana **Contract address** or **Wrapped SOL mint**. An opened child order uses its own pair. Grid bot Details uses the pair’s saved base. The wrapped mint label identifies the SPL mint in the pair, including when a swap spends native SOL.

## When it updates

The selected identity and applicable field labels appear as soon as the card opens. Each value appears when its source answers. A value still to come shows a loader while the card asks for it, for up to 40 seconds from opening, asking again within seconds when a source fails or is busy; the activity section appears all at once, when every value in it has come. If no answer comes in that time, the value shows a dash, and it replaces the dash by itself when it comes, since the card keeps asking every 30 seconds while it is on screen. A dash means the value is unavailable. The visible card refreshes about every 30 seconds. Leaving the tab releases its demand for updates.

## For agents

Use the read-scope MCP tool `coin` with an exact `instrumentId` to look up a listing. For source progress and funding history, request the v2 representation of `GET /api/v1/coin-card`. The v3 representation (`application/vnd.gcx.coin-card.v3+json`, or `coin` with `version: 3`) adds `coinFee` to each coin of the market: its fee on buys and sells as a decimal percent string without a `"%"` sign (such as `"pct": "3"` for 3%), any change set to start, whether it can be changed, `"reading"` until the first read answers, or `"unread"` after a failed read. The panel socket's `coin-fee/<instrumentId>` topic serves the same fee live. [Coin card API](../agents/api.md#coin-card)
