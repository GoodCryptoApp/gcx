# Connect Kraken

Trade spot, xStocks and futures on your Kraken account from goodcryptoX, by hand and with the [DCA](../bots/dca.md) and [Grid](../bots/grid.md) bots, and see its balances in the Dashboard and Portfolio. One Kraken API key covers spot and futures.

## Make your Kraken key

**1.** Sign in to **Kraken Pro**, open **Settings › Connections & API**, and under **Spot trading API**, click **Create API key**.

<figure><img src="../pictures/kraken/01-connections-api.webp" alt="Kraken Pro Connections &amp; API page, boxes at Connections &amp; API and Create API key" width="563"><figcaption></figcaption></figure>

**2.** Name the key (for example `gcx`) and set these permissions:

- **Funds permissions:** tick **Query** (leave **Deposit**, **Withdraw**, **Internal transfer**, **Add withdrawal addresses**, and **Earn** off).
- **Orders and trades:** tick **Query open orders & trades**, **Query closed orders & trades**, **Create & modify orders**, and **Cancel & close orders**.
- **Data:** tick **Query ledger entries** (leave **Query affiliate participants** and **Export data** off).
- **WebSocket interface:** switch **On**.
- Leave **Custom nonce window** off (goodcryptoX tracks nonces automatically).

<figure><img src="../pictures/kraken/02-add-api-key.webp" alt="Kraken Add API key form, boxes at Query, the four Orders and trades permissions, Query ledger entries, WebSocket interface On, and Generate key" width="430"><figcaption></figcaption></figure>

**3.** Click **Generate key**, then copy the **API key** and **Private key** into goodcryptoX's Kraken form.

Kraken lets you limit a key to IP addresses. If you do, allow the IP address of the computer running goodcryptoX. A key with an end date stops working on that date; goodcryptoX reminds you before it does.

**What the key can do** is shown on the account's card once it is connected. Without **Create & modify orders** and **Cancel & close orders**, Kraken refuses orders; your balances show either way.

## Trade spot on Kraken

You can trade spot pairs and xStocks that Kraken makes available to your account. Prices, the orderbook, the trades list and the chart come from Kraken itself: a pair Kraken does not price shows as not up to date, never another exchange's price.

Kraken doesn't offer every pair in every country. Pick the country your Kraken account is registered in under **Country** on the account's card, in **Settings › Accounts**, and you'll see only the pairs Kraken offers there. A pair stays in the list while you hold its coin or have an order, a position or a bot on it. Country does not filter xStocks or futures. If Kraken disables futures trading on your account, you can still find futures by searching. The country only changes what's listed, never your orders. To see every pair again, pick **All countries**. While it says **All countries**, the list of pairs on **Trade** has a line under it with a link to your account's card.

Orders go to Kraken over its live connection. If that connection is down, spot orders and cancels go through Kraken's regular API instead, so a bot keeps trading. If an order's answer is lost, goodcryptoX checks Kraken for it; once Kraken shows the order was never placed, it is sent again with the same client order ID.

Fees are booked in the coin Kraken reports for each fill.

On a regular spot pair, Available is the coin you hold, less what your resting orders hold, plus your Kraken credit line if you have one. Margin and your other coins don't add to it: to buy, you need the pair's quote coin. Balances in Kraken's automatic Rewards count; staked and opt-in rewards balances don't.

## Margin trading on Kraken

Kraken's margin pairs aren't offered in goodcryptoX yet, so you won't find them in the market list. If you already have an order, a position or a bot on one, you still see it in goodcryptoX, and you can cancel the order, close the position or stop the bot.

A margin trade or position you make on Kraken's own site shows in goodcryptoX as margin, never as spot. If its pair doesn't end in `:BTNL`, close the position on Kraken.

## Futures on Kraken

If Kraken enables futures on your account, the same key trades perpetual and dated futures, by hand and with the DCA and Grid bots. Sizes are in the coin, not in contracts. Positions, margin and funding come from Kraken as they change. Funding needs **Query ledger entries** on the key: without it, a bot's funding reads **Not reported**. Turn it on at Kraken, then press **Check again** on the account's card.

Each futures market has its own margin mode and leverage on Kraken. An open position shows the margin mode and leverage Kraken reports. On a confirmed flat market, the form can show your last choice or offer **Isolated 5x** as a form default, subject to the market's leverage limit. A form choice is confirmed when Kraken accepts it. Unread or stale position data doesn't establish that the market is flat.

The DCA and Grid forms show Est. liquidation. On the Unified Wallet they show none for a coin you also hold in Kraken's Rewards or staking.

With one key, Kraken gives goodcryptoX the last 50 futures fills only. If an answer to a futures order is lost and those fills do not reach back to it, the order stays unknown and is not sent again: your position on Kraken is what the app shows, and the bot holds that step.

If Kraken says your account cannot trade futures, no futures balance shows and futures orders are refused with Kraken's reason. Your spot trading is not affected.

## Deposits and withdrawals

The Transfers list imports the last 24 hours of deposits and withdrawals when you connect Kraken. New ones appear as Kraken reports them. Money you move between your Kraken spot and futures wallets stays in your account, so it isn't listed. The same records are available through the API and the `transfers` MCP tool.

## Questions

### Can goodcryptoX withdraw from my Kraken account?

No. goodcryptoX never withdraws. Leave **Withdraw** off under **Funds permissions** when making the key.

### Do I need a second key for futures?

No. The one key trades spot and futures.

### Do I need a fixed IP address?

No. If you limit the key to IP addresses, allow the IP address of the computer running goodcryptoX.
