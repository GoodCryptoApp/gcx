# Connect Solana

Trade on Solana with your wallet, by hand or with DCA and Grid bots.

Stops on Solana run in goodcryptoX.

Open **Settings › Accounts › Solana** and choose **Add wallet**, then **Trading wallet**. Paste its private key or recovery phrase. You can also paste the contents of a key file. Press **Add wallet**. To see a wallet's coins, choose **Tracking wallet** and paste its address. See [Solana wallets](../panel/solana-wallets.md) for duplicate accounts. The [Solana order form](../panel/trade-form.md#solana-orders) explains swap amounts, stops and settings.

In Phantom, open the wallet's settings and show its private key. If you use a recovery phrase, enter the 12 or 24 words from your wallet backup. See [Security](../security.md) for where goodcryptoX keeps the key.

History starts when you add the wallet. Trades and transfers made elsewhere may be missing. Your balances come from the chain.

You can browse Trade › Solana before connecting a wallet. The page opens the pair remembered in this browser when its mints can be resolved; otherwise it opens SOL/USDC. **Add Solana wallet** is the existing action when you want to trade. This default chooses where the page opens; it adds no account and places no order.

Tokens are identified by their full mint addresses. SOL, USDC and USDT are named and pictured from the start; other tokens show a short form of their address until Jupiter names them. Two tokens with the same symbol remain separate; their selector rows include their full mint identity in the detail. Missing artwork uses the ordinary letter circle.

The selector's 24h volume belongs to the selected pool, identified by **Selected pool: {pool}** in the row's tooltip. It does not describe all trading in that token across Solana. Supported USD pool volume is converted to your display currency. Quote-token volume uses that exact quote token's actual USD reference, when available; the name USDC alone never establishes a price. A missing figure is unknown; a reported zero stays zero.

24h change means the selected pool's last traded base-token price in quote tokens now compared with 24 hours ago. An intervening high does not change the meaning: 100 to 110 is +10%, including after 120; the inverse move is about −9.09%. Switching pools does not splice their prices together.

[The chart](../panel/chart.md) distinguishes reference prices, pool observations and pool candle history. An observation is not an executable quote at your order size. [Agents](../agents/README.md) can read the same identities, scope and availability through `/api/v1` and MCP.

## When a node stops answering

If your node stops answering, goodcryptoX fails over across its ring of five keyless public Solana nodes (PublicNode, Pocket, Solana Official, Mainnet Beta, and Tatum for reads; the first four for sending swaps) to keep prices, balances, and swaps moving. When your node is back, goodcryptoX switches back to it automatically. Check **Settings › Accounts › Solana** for the state of a node you added.

## Prices either way up

On a Solana pair you can type a price the way you think of it: "1 GOOD is worth 0.002 USDC", or the other way up, "1 USDC is worth 500 GOOD". Pick the coin in the unit menu of the Limit trigger, the trailing start, a take profit or stop loss by price, or a DCA's entry trigger; every one of those fields on the form then reads that way. Your order keeps the figure exactly as you typed it, shows it that way in the lists, the details and Modify, and fires at the price it stands for. Percentages, distances and the Grid always read in the pair's own price.

Whichever coin you sell, the app names a pair the way traders say it: the coin first, priced in the money coin. A stablecoin is the money coin, so buying USDC with GOOD is still GOOD.USDC, with its price in USDC per GOOD; with no stablecoin, SOL, WBTC, ETH or JUP is. Two stablecoins, or two coins that are neither, read as you made the pair. The page, the lists, the order cards, the Dashboard and your Telegram and push messages about orders all name it that way; the side of an order stays what it is. A DCA bot reads the same way: one you made by spending GOOD to get USDC shows on GOOD.USDC as what it is there, a bot that sells GOOD, with its average and levels in USDC per GOOD, its averaging levels above the entry and its take profit below. Its percentages stay as you set them and count on the price as you made the pair, so a 5% step is 5.26% on the price you see. A Grid bot, and the messages about a bot, keep the pair as you made it. If you turn the chart or a price's unit yourself, the app keeps it that way for that pair in this browser until you turn it back. The pair keeps its usual name.

Beside a price the app shows the same price another way, in a muted figure: under a trigger you type, in an order's details, and on an order's row in your lists. On a pair paid in a dollar coin it is the price the other way up ("1 USDC ≈ 500 GOOD"). On a pair paid in a coin that is not a dollar coin, such as SOL, it is the coin's price in dollars ("1 BONK ≈ 0.0015 USD", in your base currency), at the dollar price the app holds now for a waiting order, so it moves as that price does. A finished order shows its price the other way up, never today's price on a past fill. Where the row is narrow, this figure is the first thing to give way.

## Our fee

Our fee is taken from each trade unless waived. It is usually 0.3%, less your referral or partner code's discount. A swap no other router can make goes through Jupiter's own route as a last resort and pays 0.5% whatever your code; Jupiter keeps a fifth of it, shown as Router fee. Solana swaps never use your credits or free volume.

Our fee usually comes from USDC, USDT or SOL if your swap includes one of them, or from the coin you receive otherwise. On some swaps, Jupiter chooses the fee coin. We show the fee's value when a price is available. SOL returned when a token account closes isn't trading profit.

A swap in a coin we have no account for yet still pays our fee: we open the account in that same swap and pay its deposit, and your network fee is 0.000005 SOL higher for our signature. When we can't open it in the swap, as on Jupiter's own route, that swap goes without our fee and we usually open the account for your later swaps.

## How your swaps are sent

One card, **Solana swap defaults** in Trading settings (the Trade gear and **Settings › General › Trading**), holds how every swap is sent: Max slippage (15% unless you change it, or Auto), Broadcast mode (Priority with a Max priority fee, or Jito with a Jito tip), Fallback routing and Price protection. A change applies to the next swap that is not yet sent, for orders and bots alike. With Fallback routing on, swaps that Jupiter cannot route or while Jupiter is busy also try Titan — keyless via DART on its supported major pairs when no Titan key is saved, or through the Titan Portal for every pair when you add a Titan key in **Settings › Accounts › Solana**. With Fallback routing on and a Titan key, a swap whose Jupiter route would fail its check tries Titan too.

For a Priority swap that Solana can prove did not land, goodcryptoX tries the direct route again at the next priority fee, up to your maximum. After a miss at that maximum, it can ask Jupiter's managed route first. If Jupiter refuses while preparing that route, goodcryptoX can still prepare the swap through the direct route, or through Titan when it is available and enabled. A different route still has to meet your amount, slippage, fee and wallet checks.

If the result of a signed swap is uncertain, check its order card. **Checking with Solana** means goodcryptoX is still verifying the attempt. **Never placed** describes an attempt that did not land or stopped before sending.

When a swap fails inside one of the AMMs on its route and Solana gives no reason goodcryptoX knows, goodcryptoX builds the swap again at once without that AMM. A swap already sent does this on its next attempt, once the failure is final. A known reason, such as slippage or not enough funds, is handled as usual, and so is a failure anywhere else on the route. The AMM is left out of that one swap only.

| Order or bot | Starts from | May change in its own Settings fold |
|---|---|---|
| Swap | the card's Orders set | Max slippage, Broadcast mode, Max priority fee or Jito tip, for this swap |
| Limit, its take profit and stop loss | Auto slippage, Priority at Auto (Fallback routing and Price protection from the card) | Max slippage, Broadcast mode, Max priority fee or Jito tip, for this order (a leg follows its order) |
| Trailing, Reverse Trailing, a swap's take profit and stop loss | the card's Orders set | Max slippage, Broadcast mode, Max priority fee or Jito tip, for this order (a leg follows its order) |
| DCA, Grid | the card's DCA or Grid set | Max slippage, Broadcast mode, Max priority fee or Jito tip, for this bot |

An order placed through the API with its own values keeps them, a Limit too.

### When a bot's swap would fail

While checking a level, a bot waits for a quote that meets its price. If a swap cannot be prepared for sending, goodcryptoX can retry temporary failures. If the retries run out or the failure requires you to act, check the bot's failed orders for the reason. A swap that never reached the network appears as never placed. A bot's swap your wallet cannot pay for is not retried. When preparing the swap fails, for whatever reason, and your wallet, read on the chain at its latest known state, holds less of the coin the swap spends than it needs, the order joins the bot's failed orders with an alert, and the bot goes on to its next order; an order waiting for its price ends this way once a route quotes it at that price. **Fix failed** or **Retry** sends it again. If your wallet holds enough, the swap is tried again. If its balance cannot be read, the swap is tried again too, unless the router has already said the wallet is short: then the order fails at once, and **Retry** sends it again. Your own swaps can show a simulation warning with **Send anyway**.

## A swap in Orders and History

A swap is an order like any other: the same row in Orders and History and the same card (see [Lists](../panel/lists.md)). Its row says what you sold and what you got (**10 USDC → 0.1316 SOL**), from the amounts the chain moved. On its card, a landed swap shows one **Slippage** row with how much less it got than quoted when it was sent (or how much better) beside the limit it used (**1.55% better · max 5%**); **Max slippage** stands alone only until the swap lands. **Price impact** is how much less you got than at the pool's price just before your swap, fees not counted; before it fills, it's what the quote expected. Where the pools the swap went through don't show their price, it stays the quote's estimate, marked "≈". A coin's own tax is never part of it. **Fees** shows the total in the quote coin, and the arrow at its end opens each fee (Rent paid is not part of the Fees total). These figures are saved with the swap and read again after a restart; none of this asks any provider for anything more. A swap routed by a managed router reads **Router** under Broadcast, and no router is named on the card.

When Solana confirms a swap and its amounts are still being read, the card says **Checking with Solana** and offers **Refresh**. A completed swap shows what you spent and what you received, including a receipt of zero. For example, spending 100 USDC for zero DOG realizes a $100 loss and leaves the basis of any DOG already held as it was.

## Bots that start on a signal

A DCA or Grid bot on a Solana pair can start on the TA rating, RSI, a MACD cross, Bollinger bands or a Price move, as on an exchange. Solana's candles are 1m, 5m, 15m, 1h, 4h, 12h and 1d; the period menu offers only these, and a bot on another period is refused. A free Helius key builds 1m and 5m candles from every change of the pool's price; without one they come from the price every few seconds. See [The TA rating](../reference/ta-rating.md#on-solana).

## Your Helius key and a custom RPC node

<a href="#your-helius-key-and-your-own-nodes" id="your-helius-key-and-your-own-nodes"></a>
A free Helius key or your own RPC address can speed up prices and swaps. See [Power up Solana](../panel/blockchain-nodes.md) to set it up and [Which node trades](../panel/blockchain-nodes.md#which-node-trades) to see which service sends your swaps.

## Wrap and Unwrap SOL

Choose Solana and Wrapped Solana in the swap form. Wrap turns SOL into wrapped SOL and Unwrap turns it back, one for one; you pay only the network fee. If Wrap opens the wrapped SOL account, the account also needs rent. Unwrap leaves the account open.

Any swap that pays or gets SOL, a bot's and the automatic SOL top-up included, turns all the wrapped SOL in that wallet back into SOL.

API and MCP clients can use `POST /api/v1/solana/wrap` or `solana_wrap`. Send a Solana wallet's `sourceId`, `direction` (`wrap` or `unwrap`), a positive decimal-text `amount` with at most nine places and a unique `requestId`. Use the same body and request id to refresh an unknown result.

## SOL for network fees

When your swap empties an eligible coin account that no other order or bot needs, its rent comes back to your wallet in SOL, usually in the same swap. goodcryptoX keeps your USDC and USDT accounts open during trading.

If your wallet runs low on SOL, goodcryptoX buys it the amount you set in **Settings › General › Trading** (0.02 SOL unless you change it), from its USDC or USDT, or from a little of the coin you are selling. If the wallet has no SOL even for that purchase, goodcryptoX pays the purchase's network fee and takes it back from the SOL bought, plus 5% of that fee, with the rent of any account the purchase opens for your wallet. Your swaps always pay their own fees. With the automatic SOL top-up off, a wallet without SOL cannot swap.

When your wallet has no SOL for network fees, the form shows **Buy SOL** beside a greyed **Swap**, with a line under them saying how much SOL goodcryptoX will buy and about what it costs. Press Buy SOL and its bar says **Buying SOL for network fees…**, then **Bought 0.02 SOL. Press Swap**. Swap is then the one button again: press it to send your swap. Swap never buys SOL, and Buy SOL never sends the swap (see [Trade form](../panel/trade-form.md)). A bot's swap and a delayed swap buy the SOL and swap by themselves.

goodcryptoX buys SOL only at about the current SOL price. If the top-up price is too far off, the purchase can fail. A bot or a delayed swap can still attempt its trade and fail for lack of SOL. If the SOL arrives after a bot's sell was refused for not having enough, the bot sends that sell once more by itself.

It buys more if your waiting orders need more, and less if the wallet can't spare the full amount, but never less than those orders' network fees.

Open the SOL top-up in Trade to see what your wallet paid and how much SOL it got. If the purchase shows **Unknown**, press **Refresh** to check it again.

A bot on **% of account** that trades with SOL leaves the SOL it needs for its own network fees: the 0.005 SOL or so the wallet always keeps, plus the fee of every swap a DCA cycle can make (two for each level of a grid). Its orders get smaller as SOL runs low, and none is sent when nothing is left.

When goodcryptoX buys SOL by itself for a wallet that ran low, you get one message with the amount: "{wallet} was low on SOL". When it can't buy any, because the wallet has no USDC or USDT to spare, the purchase failed or the automatic SOL top-up is off, you get one alert: "{wallet} is low on SOL". The next one comes only after the wallet has had enough SOL again.

### Coin list reads

The API and agents can browse coin lists without a wallet or Jupiter key. Jupiter
Tokens supplies every list. Its verified coins are read at most once an hour, only while a list is open, and kept in your
data folder so the lists open at once after a restart. Top, Meme, Stocks and Top gainers come from them, 100 each:
Top is SOL, then the coins people trade (an organic score above 0) by market cap; Meme and Stocks (the `meme`, `stocks`
and `xstocks` tags) the same order; Top gainers the coins that rose most in 24 hours, the traded ones
first. Organic is Jupiter's top organic score of 24 hours, read at most once an hour; Trending its trending list of the
hour. A row's price is `usdPrice` (USD), its 24h change `stats24h.priceChange` (percent), its organic score `organicScore`
(0 to 100), and `token2022: true` marks a coin on the Token-2022 program; the rows on screen are re-priced every 30 seconds while the list is open. If Jupiter refuses the verified
coins, the verified coins among the most traded stand in.
Holdings uses a selected wallet's existing balances, with names and dollar figures
from Jupiter. A missing price stays unknown; it does not remove a held coin.

Search finds every coin on Solana by part of its name or ticker, or by its mint address, at the top and in
Select a coin alike: the coins goodcryptoX already knows (Jupiter's verified coins, and the coins your lists and
wallet named) answer as you type, and once you stop typing Jupiter's own search adds the coins they lack, coins
Jupiter has not verified included. A search shows the first 150 coins, the verified ones first; a coin whose ticker
has a space, a # or a web address in it is found only by its address. In the Sell box your coins come first. If
Jupiter has no row for a pasted address, goodcryptoX checks whether the address is a mint on Solana. Coin
names and prices in these lists are descriptive; trades still verify the mint on
chain and use the trading price and quote paths. See [coin API reads](../reference/coins.md).

The coin read (`coin` for agents) serves the price, 24-hour change, liquidity, market cap and volume alongside the coin’s name and verification. Its mint powers say whether an authority can freeze or take back coins, and whether transfer restrictions exist; unavailable powers are unknown. A failed part leaves the other figures available. Starred coins are remembered separately from favourite pairs.


If the chain confirms a swap but has yet to provide either token amount, its order says **Checking with Solana**. A confirmed swap that spent its input and received zero shows both actual amounts. The spend counts toward P&L and an API key's allowance. If the swap was a bot order, review its repair item before the bot can use that order to continue.

Open a triggered exit's order details and look under **Fees** for **Swap fee waived**. An exit can use a route without goodcryptoX's fee if a route with it is unavailable.

History shows swaps made outside goodcryptoX when Solana's records account for both amounts. Transfers lists separate payments and receipts from the same transaction on their own lines.

When an unlisted program takes one coin and pays another, History counts the pair as a trade with its usual profit calculation. When goodcryptoX recognizes the lending program or its method, Transfers lists the coins out and in without counting a trade profit.

## Token tax in order details

A settled Token-2022 swap shows **Token tax** beside its fees: the exact token amount followed by its recorded quote value in brackets. Both buy output tax and sell input tax appear here, including on bot orders. An unpriced tax keeps its token amount without a quote value; zero tax adds no row. DCA and Grid Profitability split the accumulated tax out of Fees. Net realized PnL already reflects the withheld tokens, so the tax is never taken out twice.
