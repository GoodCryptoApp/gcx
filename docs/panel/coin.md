# The Coin tab

Open **Coin** after **Bots** on Trade. On a phone, scroll past the chart and order form to reach the tab strip. You can scroll the tabs sideways.

Press either coin in the card’s header to see its facts. The chart and order form keep the market you’re trading. On Solana, the shortened address under the coin’s name belongs to the selected mint. Use the copy button beside it for the full address. When a saved layout had Coin open, Trade restores that selection.

## Price and activity

The card shows the coin’s market cap, supply and available highs and lows. For a coin on an exchange, the supply and the highs and lows are CoinGecko’s. The price and its **1H**, **24H** and **1W** changes come from CoinLore while the card stays open ([data provided by CoinLore](https://www.coinlore.com/)), and the market cap and FDV are CoinGecko’s circulating and total supply times that price. The **1M** change is CoinGecko’s, in US dollars. When CoinGecko doesn’t answer, the market cap, supply and all-time high can come from CoinLore too. **Market cap / FDV** shows one figure when the two are the same and both when they differ; **Circulating / Total supply** works the same way, using the max supply as the second figure on exchange coins that have one so the row matches its supply bar. Orders and bots set by market cap use their trading price and supply calculation.

Choose a period at the right of the activity section: **1H**, **6H**, **24H**, **1W** or **1M**. The card starts with **24H**. Short periods can show the selected mint’s trading volume, buying pressure and trader counts. Buying pressure is buy volume less sell volume. When Jupiter has no statistics for a Solana mint, Trading volume and Trades can come from its pairs on DexScreener. Each figure requires a value from every matching pair for that period. On other exchanges, a coin with no recent price change from CoinGecko or CoinLore shows the change of the market you have open. For **1W** and **1M**, the coin's main pool shows its price change, its **Pool volume** and the volume change against the week or month before. With your own Birdeye key saved in **Power up Solana**, **1W** and **1M** show the coin's whole trading volume with its buys and sells, buying pressure and trade count in place of the pool's volume and its change. Without one, **Add a free Birdeye key** stands in their place and opens Birdeye's row.

## Company

On a token of a US-listed stock, **Company** appears before **Markets**. Without any API key, goodcryptoX reads public SEC EDGAR filings for the company and shows **Market cap**, **P/E**, **Revenue (12M)**, **Dividend yield** and **Sector** where eligible (multi-class US companies and foreign filers show Revenue and Sector; valuation rows wait during a stock split until the next quarterly filing). ETFs and non-US stocks have no Company block.

Add your own free Finnhub key in **Settings › General › Stock data** to also show **Stock price**, **Premium** against the token’s price per share, and **Next earnings** when verified. See [Stock data](stock-data.md).

## Markets

On an exchange, **Markets** compares every market of the coin that goodcryptoX reads, on every exchange, in one table and one currency: the price, the 24-hour volume, the open interest and the funding. Spot, perpetuals and futures stand together, the most traded first. OKX has two perpetuals in dollars for some coins: the one it calls an **X-Perp** is named so here too. Spot has no open interest and no funding, and a dated future has no funding, so those cells stay empty. Where exchanges trade a coin in thousands or millions (1000FLOKI beside FLOKI), the prices are for one coin. If an exchange doesn’t say how many coins its price is for, the row shows its own price.

Choose **H**, **D**, **M** or **Y** to see what the current funding rate would add up to over an hour, a day, 30 days or 365 days if it stayed the same. Each market uses its own funding interval. The browser remembers the choice and starts at **Y** the first time. **Longs pay** in green means long positions pay short ones. **Shorts pay** in red means the opposite.

The table shows up to twenty markets, and the market you have open is always among them. Press **Markets** to fold it away; it stays that way until you open it again. Press a column’s name to sort by it, and press it again to turn the order around. Press the chart sign on a row to open that market on Trade.

When a stock also has 2x or short funds, each kind stands in a group of its own, because a 2x fund’s price isn’t the stock’s price. The group of the coin you have open comes first with all its markets. On a 2x or short fund, the card can also say what it aims for, such as “Aims for twice the daily move of Anthropic”, when nobody else describes it.

On Solana, each row is a pair of the coin with its **Volume 24h**, in two tables when there are both spot and perpetual markets. The perpetuals offer the same funding choices. A pair trades through every pool of its coin, so the coin’s only Solana row shows the coin’s 24-hour volume when its own pool states none.

A figure that’s still being read shows a loader. One that no exchange gave shows a dash. Below the listings on exchange markets, expand **Trading specs** for the selected market’s highest leverage, price increment, order sizes and other trading rules. Those rules apply to the same market when you switch coins.

When the market on screen is itself a perpetual, expand **Funding history** for its last 24 hours, 7 days and 30 days: who paid, what the average would amount to over a year, and under it the average payment itself. A period needs continuous settlement history and a verified payment interval to show a figure. Below, a chart shows each day’s funding, annualized, over 7, 30 or 90 days: green when longs paid, red when shorts paid, grey on days nothing was paid either way. A day with no settlement record leaves a gap in the line. Point at a day to see what was paid that day.

## Holders, contracts and links

On Solana, expand **Safety** to read the RugCheck report and available mint and freeze authority details. Each reported risk is one line with its level; point at it for the explanation. A report that lists no risks and an unavailable report have separate labels. The card can also show holder concentration and Jupiter’s audit observations; a coin Jupiter flags as suspicious has a red warning sign beside its ticker.

Some coins keep part of every transfer for their issuer: a tax on every buy and sell, set on the coin itself. Such a coin has a yellow warning sign with the tax beside its ticker (**3%**, **5% sell**, or **0% → 3%** when a new tax is set to start). Point at it to read the tax, the most it takes from one transfer and whether it can be changed. The tax is a rate, so one transfer can pay a little more or less than it says: the cap, or the rounding to the coin's smallest unit. The order form, Modify, the DCA and Grid forms and a bot's card (under the account and pair) show the same tax, and their estimates count it.

The header can show the project description. Use **Show more** at the end of the second line to read the rest. The coin’s links (its website, X and the rest, with RugCheck and Bubblemaps) are one row at the bottom of the card. **Other chains** lists available addresses when the selected Solana mint matches the provider’s contract record. On an eligible exchange asset, **Contracts** lists addresses when an independently reviewed address matches. Each row identifies the network for the address you copy.

Open an order or bot’s Details to copy the saved Solana **Contract address** or **Wrapped SOL mint**. An opened child order uses its own pair. Grid bot Details uses the pair’s saved base. The wrapped mint label identifies the SPL mint in the pair, including when a swap spends native SOL.

## When it updates

The selected identity and applicable field labels appear as soon as the card opens. Each value appears when its source answers. A value still to come shows a loader while the card asks for it, for up to 40 seconds from opening, asking again within seconds when a source fails or is busy; a period of the **Funding** column can take a little over a minute; the activity section appears all at once, when every value in it has come. If no answer comes in that time, the value shows a dash, and it replaces the dash by itself when it comes, since the card keeps asking every 30 seconds while it is on screen. A dash means the value is unavailable. The visible card refreshes about every 30 seconds. Leaving the tab releases its demand for updates.

## For agents

Use the read-scope MCP tool `coin` with an exact `instrumentId` to look up a listing. For source progress and funding history, request the v2 representation of `GET /api/v1/coin-card`. The v3 representation (`application/vnd.gcx.coin-card.v3+json`, or `coin` with `version: 3`) adds `coinFee` to each coin of the market: its fee on buys and sells as a decimal percent string without a `"%"` sign (such as `"pct": "3"` for 3%), any change set to start, whether it can be changed, `"reading"` until the first read answers, or `"unread"` after a failed read. The panel socket's `coin-fee/<instrumentId>` topic serves the same fee live. [Coin card API](../agents/api.md#coin-card)
