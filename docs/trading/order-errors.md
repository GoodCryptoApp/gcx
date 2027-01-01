# When an order fails

**Error** means the order didn't go through. The line under it says why; when the exchange said something, its own words are behind that line.

## Sending it again <a href="#sending-it-again" id="sending-it-again"></a>

A failed order does not stop its bot. On a bot's failed order, **Retry** sends that order again. **Fix failed** on the bot's card tries its failed orders again. For a manual order the exchange never placed, choose **Place again** to send it again or **Cancel order** to end it and move it to History. When a closed manual order only offers **Copy**, correct the problem below before sending the copy.

**Retry** and **Fix failed** send the same order again. Changes to DCA settings usually apply from the next cycle, so a failed order can still be refused this cycle. If a DCA entry is below the exchange minimum, choose **Edit**, update **Entry size** or **Investment**, then press **Retry** on the failed entry. A change to **Avg orders post only** applies from the next order the bot sends. If you switched between One-way mode and Hedge mode on the exchange after the order was made, an order that opens a position goes out in the mode your account is in now. An order that closes your position, or a DCA bot's, is sent again on its own, so you don't have to press anything. On a Grid bot, saving new settings or adding or removing a level clears its failed orders and lays the grid out again.

## Post only, but it would have filled at once <a href="#post-only" id="post-only"></a>

The order would have traded at once instead of resting on the Orderbook. Send it again once the price has moved back, or without post only. A DCA bot places its averaging order again by itself once the price is back.

## Not enough of the coin <a href="#funds" id="funds"></a>

The account did not have enough of the coin the order spends. Free or add that coin, then send it again.

## Not enough free margin <a href="#funds-margin" id="funds-margin"></a>

Other orders or positions leave too little margin for this order. Free or add margin, then send it again.

## Below the exchange's minimum order value <a href="#below-minimum" id="below-minimum"></a>

The order's value is below the exchange's minimum for this pair. Raise the order's value; on a bot, raise its order sizes in **Parameters**.

## Below the exchange's minimum order size <a href="#size-too-small" id="size-too-small"></a>

The order has fewer coins or contracts than the exchange accepts. Raise the size; on a bot, raise its order sizes in **Parameters**.

## Above the exchange's maximum order size <a href="#size-too-large" id="size-too-large"></a>

The order has more coins or contracts than the exchange accepts in one order. Lower the size; on a bot, lower its order sizes in **Parameters**.

## The exchange doesn't accept this size <a href="#size-step" id="size-step"></a>

The size does not fit the amounts the exchange accepts for this pair. On a manual order, choose an accepted size. On a bot's order, goodcryptoX rounded the size, so there is nothing for you to change.

## The exchange doesn't accept this price <a href="#price-step" id="price-step"></a>

The price does not fit the price steps the exchange accepts for this pair. On a manual order, choose an accepted price. On a bot's order, goodcryptoX rounded the price, so there is nothing for you to change.

## Price too far from the market <a href="#price-range" id="price-range"></a>

The price is outside the range the exchange allows around the market. Send it again once the market is closer, or choose a closer price.

## The price is already past the trigger <a href="#trigger-passed" id="trigger-passed"></a>

The order's trigger would fire as soon as the exchange took it. Choose a trigger on the other side of the current price; on a bot, change its settings.

## Reduce only, but it would have opened or increased a position <a href="#reduce-only" id="reduce-only"></a>

The order would add to a position rather than reduce it. Check the position, the side and the size before sending it again.

If it was a take-profit or stop-loss that triggered while your position was open, you don't need to do anything: goodcryptoX reads the position and sends the order again by itself, never for more than you hold, until the position is closed.

## Nothing on the Orderbook to fill it <a href="#no-liquidity" id="no-liquidity"></a>

There were no matching orders at the prices this order could trade at. Send it again later, or choose another price.

## This pair isn't trading on the exchange now <a href="#market-closed" id="market-closed"></a>

The exchange is not taking orders for this pair at the moment. Send it again once trading has resumed.

## The exchange doesn't take this order type on this pair <a href="#order-type" id="order-type"></a>

This pair does not support the order type sent. Choose a type the pair supports; on a bot, change its settings.

## Too many open orders on the exchange <a href="#open-orders" id="open-orders"></a>

The account has reached the exchange's open-order limit. Cancel orders you no longer need, then send it again.

## Over the exchange's position limit for this pair <a href="#position-limit" id="position-limit"></a>

This order would take the position past the exchange's limit. Reduce the order or the position, then send it again. On perpetuals the limit often depends on the leverage: a lower leverage can raise it.

## The exchange isn't taking new positions on this pair now <a href="#oi-cap" id="oi-cap"></a>

The exchange has limited new positions across this market. Send it again once the exchange allows new positions.

## Your API key can't trade on the exchange <a href="#key-permission" id="key-permission"></a>

The exchange did not allow this API key to trade. Check the key's trading permissions and restrictions on the exchange, then send it again.

## This IP address isn't allowed for the API key <a href="#key-address" id="key-address"></a>

The API key accepts orders only from the IP addresses listed on it, and this installation's address isn't one of them. Add it to the key's whitelisted IP addresses on the exchange, then send the order again.

## The exchange is unavailable from this installation's location <a href="#location" id="location"></a>

The exchange doesn't serve the place this installation connects from. Change its connection or proxy location, then send the order again.

## API wallet unknown to the exchange: expired, replaced or revoked <a href="#api-wallet" id="api-wallet"></a>

The exchange no longer recognizes the API wallet that sent the order. Press **Replace API wallet** on the Dashboard, or open the account's **Edit account › Replace API wallet** ([Replace API wallet](../venues/hyperliquid.md#renew-the-api-wallet)), then send it again.

## The exchange doesn't let this account trade this pair <a href="#account-restricted" id="account-restricted"></a>

The exchange has restricted this account's trading on this pair. Check the account's restrictions with the exchange, and send it again once it allows the trade.

## Your exchange account isn't set up for this market <a href="#account-type" id="account-type"></a>

The exchange refused the order because the account lacks the kind of account the market needs: futures not opened or not active, or a unified account the exchange asks for. Set it up on the exchange, then send the order again.

## The exchange needs you to accept its agreement first <a href="#agreement" id="agreement"></a>

Some exchanges ask you to accept an agreement before you trade certain markets. Accept it on the exchange, then send the order again. A bot whose entry was refused waits: press **Retry** once you have accepted it.

A stop loss, a take profit or a close that already triggered is sent again by itself, at most three times. If the exchange still refuses it, it waits for you.

## It would have traded with your own order <a href="#self-trade" id="self-trade"></a>

The exchange refused or canceled the order under self-trade prevention because it would have matched another resting order of yours on the same account. Cancel or move the opposite resting order, or choose a price that does not cross it, then send it again.

## The exchange didn't accept the order as goodcryptoX sent it <a href="#settings" id="settings"></a>

The fault is in how goodcryptoX built the order, not in your settings, so there is nothing for you to change. Sent again the same way, it is likely to be refused again.

## The exchange refused the order <a href="#unknown" id="unknown"></a>

The exchange gave no reason goodcryptoX knows. Its own words, behind the line, say more; check the order before sending it again.

## Solana swap errors <a href="#solana-swap-errors" id="solana-swap-errors"></a>

On Solana, a swap shows a plain reason when the router, provider or network could not complete it:

| You see | What to do |
|---|---|
| **Not enough funds. Reduce the size or add funds** | Add the coin the swap spends, or lower the size, then try again. |
| **Not enough SOL. Add SOL to this wallet** | Add native SOL for network fees, or turn on **Automatic SOL top-up** in **Settings › General › Trading**. |
| **The price moved. Try again** | The quote moved past your **Max slippage**. Check the new price or raise **Max slippage** in the order's **Settings** fold and try again. |
| **No swap route. Try again later** | No router could build a path for this pair and size right now. Try a smaller size, check **Fallback routing**, or try again later. |
| **Jito didn't take this swap. Set Broadcast mode to Priority, or try again** | The Jito bundle did not land. Switch **Broadcast mode** to **Priority** or raise the Jito tip and try again. |
| **This token account cannot trade. Check the token account** | The token account is frozen or closed and cannot move funds. |
| **You can't trade this coin here. Choose another coin** | This coin cannot be traded on Solana with this wallet. |
| **This wallet can't pay network fees. Use another wallet** | Another program owns this wallet's account on Solana, so the network takes no fee from it. Nothing was sent. Use another wallet; if you didn't set this up yourself, treat the wallet as compromised. |
| **Signing failed. Check the key and account** | Unlock the key store or restore the wallet's private key in **Settings › Accounts › Solana**. |
| **The provider key was refused. Check the provider key** | Check or replace the provider key under **Settings › Accounts › Solana › Power up Solana**. |
| **The provider is busy. Try again later** / **The provider did not answer. Try again later** | Temporary provider rate limit or outage. Try again shortly, or add your own provider key under **Power up Solana**. |
| **Checking this swap. Wait for its result** | The swap was sent and goodcryptoX is still checking confirmation on Solana. Wait for the result before retrying. |
| **This swap needs attention** | Solana or the router gave an error goodcryptoX does not recognize, or the swap returned no coins. The order shows the full error. |
| **This purchase didn't go through. goodcryptoX tries again by itself while the SOL top-up is on** | An automatic SOL top-up failed; goodcryptoX retries it while **Automatic SOL top-up** stays on. |

When a swap fails on the chain for a reason goodcryptoX doesn't recognise, goodcryptoX sends it again by itself, provided the new attempt passes its own check; if it doesn't, nothing more is sent and the order ends with **Swap didn't go through. Try again**. If it fails again for the same reason, it tries once more through a backup route when one is available: your second router if you've added its key and fallback routing is on, otherwise the main router's last-resort route, which isn't used in Jito mode. If that fails too, the order ends with **Swap didn't go through. Try again**. A swap that fails on the chain still pays its network fee, so each of these attempts costs one network fee. A failure goodcryptoX recognises follows its own line in the table above.

Automatic Solana orders (Limits, Trailings and bot swaps) also report retry alerts when the network is congested ("The network is busy and your Maximum priority fee is not enough. The swap keeps trying") or when three consecutive attempts exceed **Max slippage** without filling (the order stays armed and tries again when eligible).
