# Stop Market and Stop Limit

Where available, **Stop Market (native)** and **Stop Limit (native)** let the exchange hold the order. See [Where a stop rests](take-profit-stop-loss.md#where-a-stop-rests) to choose who holds it and check what price it fires on.

## Stop Market

**Stop Market**: "Send Market order once trigger price is reached". goodcryptoX watches the last trade; when it reaches the trigger price, goodcryptoX sends a market order. A buy stop above the market is a breakout entry; a sell stop below the market is a stop-loss.

## Stop Limit

**Stop Limit**: "Send Limit order once trigger price is reached". At the trigger, goodcryptoX places a limit order at your limit price. The limit order can rest unfilled.

## A stop sized in USDC

When goodcryptoX fires a stop you sized in the quote currency, say 100 USDC, it works out the coin amount at the price that triggered the stop or at the limit price for a Stop Limit. Until then the coins shown are an estimate. Where the exchange takes a market buy in USDC, a buy stop goes out as 100 USDC. A sell stop that goodcryptoX fires for 100 USDC sends more coins the lower the trigger price. To sell what you hold, size it in the coin or use Max. A native stop already resting for a set number of coins keeps that size through a price gap while goodcryptoX is off.
