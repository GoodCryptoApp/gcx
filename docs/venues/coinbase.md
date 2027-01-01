# Connect Coinbase

Trade spot, US and European futures, and eligible Global Derivatives perpetuals on your Coinbase account from goodcryptoX, by hand and with the [DCA](../bots/dca.md) and [Grid](../bots/grid.md) bots, and see its balances in the Dashboard and Portfolio.

Futures you turn on later appear by themselves within an hour: US, European and international.

## Connect your Coinbase account

Open **Settings › Accounts › Coinbase**. With no account yet, **Add Coinbase account** is open; with accounts, press it under them.

1. Sign in to the [Coinbase Developer Platform](https://portal.cdp.coinbase.com/api-keys/secret) (CDP) with your Coinbase login (coinbase.com). Open **API Keys › Secret API Keys**, press **Create API key**, give it a nickname, and expand **API restrictions** and **Advanced Settings**.
   <!-- picture slot: coinbase-key-create (Coinbase's Create API key dialog, API restrictions and Advanced Settings open) -->
2. Choose the portfolio you want to trade, tick **View** and **Trade**, leave **Transfer** and **Receive** off, and keep **Signature algorithm: Ed25519 (Recommended)**. Press **Create API key**. goodcryptoX never withdraws and never uses Receive.
   <!-- picture slot: coinbase-key-settings (portfolio, View and Trade ticked, Transfer off, the signature algorithm) -->
3. Copy the API key name and the whole private key as Coinbase shows them into **API key name** and **Private key** in goodcryptoX. Include the BEGIN and END lines if your private key has them. Give the account an **Account name**, or leave the suggested name, and press **Save and validate**.
   <!-- picture slot: coinbase-key-copy (Coinbase showing the API key name and the private key, and goodcryptoX's form with both fields) -->

goodcryptoX accepts an ECDSA key too.

If the key name has an unusual format, “This does not look like an API key: copy it again from Coinbase” appears. Check the copied name, or press **Save anyway** to continue. An empty name or an invalid private key cannot be saved.

Coinbase recommends an IP allowlist but does not require one. If you add one, use the IP address of the computer running goodcryptoX. Coinbase does not document an expiry for these keys ([Coinbase's key guide](https://docs.cdp.coinbase.com/coinbase-app/authentication-authorization/api-key-authentication)).

**What the key can do** is shown on the account's card after **Save and validate**: whether it can read your account, has **Trade** enabled, and can transfer funds. A key without **Transfer** is safer.

Spot and US or European futures use the same account in Settings, Portfolio and Trade. Choose that account, then a spot pair or futures contract. Apply for futures in Coinbase first; once approved, futures appear on the connected account.

## Several accounts and portfolios

Connect each portfolio with its own key, through **Add Coinbase account**. Choose the portfolio when making its key on Coinbase; there is no portfolio to choose in goodcryptoX's form. Each portfolio is a separate account in goodcryptoX, with its own balances. The card shows the portfolio's name as Coinbase names it, below your account name.

## Trade on Coinbase

Your key needs **Trade** to place orders. With **View** alone, you can still see your balances. Eligible Coinbase US and European futures accounts can trade dated and perpetual-style futures by hand and with DCA and Grid bots.

A pair shows its last price as soon as you open it. Selector volumes use your base currency when a conversion price is available. The portfolio groups matched coins such as BTC across exchanges, keeping each holding’s own exchange value. USD and USDC remain separate holdings.

If an order's answer is lost, goodcryptoX checks Coinbase for it. Once Coinbase shows the order was never placed, it is sent again. A market close of a futures position, an order being modified and a stop that has already triggered are not sent again: use Refresh on the card.

The pair selector follows your account's available Spot pairs, including search. Saved favourites, recents and pairs used by your orders, positions and bots remain accessible. For USD/USDC pairs that Coinbase identifies as aliases, USD accounts show USD and other accounts show USDC. Both appear if you hold at least 1 of the other dollar currency, or your account currency could not be read. An order you send still goes to Coinbase for its answer.

Programs can read the same facts with `GET /api/v1/instruments?venue=coinbase&sourceId=<sourceId>` or the MCP `instruments` tool: optional `accountProducts` supplies `viewOnly`, `aliases`, `currency` when known and total `holdings`. The catalogue rows remain complete. The `balances` topic pushes updated facts for this account; an absent field means no signed products answer yet. Failed reads retain the previous facts.

Coinbase's USD and USDC alias pairs share live prices, books and trades. US and European futures size can be entered in the underlying asset or USD; both are converted to whole contracts. Bot investment uses the settlement currency. Where the account has no intraday margin window, an available standard margin rate supplies the estimate.

## Stops on Coinbase

Across Spot, US and European futures, and Global Derivatives perpetuals, stops and trailing stops are held by goodcryptoX. Native venue stops are not used. Keep goodcryptoX running, connected and authorized for them to fire. Closing the browser leaves goodcryptoX running. Leverage and margin settings are read-only.

If two bots hold the same coin on one Coinbase account and you sell some of it by hand, a bot's stop still sells its full size at once. Coinbase doesn't tell goodcryptoX right away what is left, and a stop never waits to ask, so the sale can take coins the other bot counts on.

## If something goes wrong

| You see | What to do |
|---|---|
| "Coinbase is unavailable from this installation’s location. Change its connection or proxy location" | Change the connection or proxy location of the computer running goodcryptoX. |
| Available is grey | Balances cannot be read. The last Available and its Since time are kept; max still uses it. A successful balances read updates them. |
| Coinbase adjusted a trade | goodcryptoX does not apply the adjustment automatically. |
| Some trades aren't shown in goodcryptoX | goodcryptoX does not include them in its records. |
| "Copy the complete API key name from Coinbase" | Copy the whole key name from Coinbase into **API key name**. |
| "Copy the complete private key from Coinbase" | Copy the whole private key from Coinbase into **Private key**, with its BEGIN and END lines if it has them. |
| "Use an account name of up to 50 characters" | Shorten **Account name** to 50 characters or fewer. |
| "Coinbase's account identity could not be verified. Check the portfolio and try again" | Check the key's portfolio on Coinbase, then try connecting again. |
| "The Coinbase key file needs a newer goodcryptoX. Update before changing its keys" | Update goodcryptoX before replacing the key. |
| "Waiting for Coinbase account confirmation before replacing this key" | Keep the current key; goodcryptoX cannot confirm this replacement. |
| "This key belongs to another Coinbase account. Copy a key for this account" | Copy a key for the portfolio named on this card. |
| "Coinbase could not verify this request. Check this computer's clock and try again" | Set the time automatically on the computer running goodcryptoX, then try again. |
| "Coinbase refused this key's access. Check its permissions or replace it" | Turn on **View** for the key on Coinbase. |
| "Coinbase could not be reached. Try again" | Check the internet connection of the computer running goodcryptoX and try again. |
| "Unlock the key store and try again" | Unlock the key store in goodcryptoX and try again. |
| "The Coinbase key file could not be read. Restore a readable copy and try again" | Restore the Coinbase key file from your backup and try again. |
| "The Coinbase key could not be saved. Check the data folder and try again" | Check that goodcryptoX can write to its data folder and that the disk has space, then try again. |
| "Can read" | No action is needed: the key has **View** enabled. |
| "Reading is not enabled for this key" | Enable **View** for the key on Coinbase. |
| "Can trade" | No action is needed: this reports the key's **Trade** permission. |
| "Read only: Coinbase will refuse orders" | To place orders, turn on **Trade** for this key on Coinbase. Your balances show either way. |
| "Can transfer: goodcryptoX never transfers or withdraws funds" | Turn off **Transfer** for the key on Coinbase. |
| "Cannot transfer" | Leave **Transfer** off. |
| "Needs a newer goodcryptoX" | With a working key, open **Dashboard** to see the balances. |
| "Not up to date: the last values received are shown" | Check the connection and any key warning on this card; the figures shown may be old. |
| "Not read yet" | Check that goodcryptoX is running and connected to the internet, then reload the page. |
| "Not done. Try again" | Try connecting again. |
| "goodcryptoX did not answer. Is it running?" | Open goodcryptoX on the computer where it runs, then try again. |
| "Not signed in: open goodcryptoX from its menu or run gcx open" | Open goodcryptoX from its menu or run `gcx open`, then try again. |

## Global Derivatives perpetuals

Eligible Coinbase accounts can trade Global Derivatives perpetuals with the same key, by hand and with DCA and Grid bots. Choose the account and contract under Coinbase. The available products come from your account's reads, not a country list. Separate sub-accounts keep their own funds; removing one account does not remove another.

Size is in contracts. For BTC/USDC, 10 contracts of 0.0001 BTC give 0.001 BTC; at 80,000 USDC the order value is 80 USDC. Reversed contracts use their USD face value and settle in the coin shown. Close reduces the selected position; a bot closes only its share. Modify cancels the old order before placing the remaining amount. Stops and trailing stops need goodcryptoX running, connected and authorized.

On cross margin the DCA and Grid forms show Est. liquidation, and it counts the coins you hold as collateral. If you hold BTC and go long BTC, that BTC loses value too when the price falls, so liquidation comes sooner. On a very large position (about 100 BTC and more on one market) Coinbase's own liquidation price can come sooner than this estimate.

Fees stay in the coin Coinbase reports, including rebates. Funding history is incomplete, so bot profit may be incomplete. Available margin and position value are not extra balances. A failed read keeps the last figures stale; it does not mean the account is empty.

If an order's answer is lost, use Refresh on its card. goodcryptoX reads the order and its trades and does not send another copy. The result, including a triggered stop, can remain unknown indefinitely.

## US and European futures <a href="#us-futures" id="us-futures"></a>

Choose your Coinbase account and futures contract on Trade. You can trade by hand or with DCA and Grid bots. Size is in contracts. Order value is the position's value, not the margin you need. Three contracts of 0.01 BTC each at 80,000 USD represent 0.03 BTC and 2,400 USD. You can also enter a coin amount or Order value; the whole contracts and coin equivalent stay visible. A market order's final value depends on its fill price. Seeing a contract in the list does not mean your account can trade it. Coinbase decides which orders it accepts.

When Coinbase reports trading windows, goodcryptoX shows the estimated margin for your contract and direction, the reported window and its end time, and the known overnight requirement. Your account may have no margin window. In that case, an available overnight rate supplies the estimate. goodcryptoX does not change your margin setting. For futures, Available is Coinbase's buying power, falling back to available margin. It is not multiplied by leverage. For spot, Available remains the free balance of the coin you spend. If the first read fails, the figure says Not read yet. If a later read fails, the last value stays, marked stale with its read time. You can still send an order. Without a connected account, you see public estimates and Connect replaces Send or Launch. When Coinbase reports overnight margin rates, a bot set to **% of account** is sized so that Coinbase's overnight margin for its direction, plus what it could lose at its stop loss, is that share of your account.

Close in Positions requests the whole position shown. If bots own part of it, choose whether to keep or stop them. A bot's Close requests only its own contracts. The order can close fewer contracts, and it can close your current position even if that position has reversed. For a partial reduction, open the position, press Add, choose the opposite side and enter the amount. An opposite market order for exactly the position's size uses the same Close action. This also applies to stop-market and trailing orders that execute at market when triggered. Limit orders have no reduce-only protection, even at the exact size: they can open or add to an opposite position. This includes bot limit take-profits, stop-limit and trailing-limit exits. You can still send them. A smaller fill or a refusal does not trigger a replacement ordinary order. The receipt keeps your request and shows the actual fill direction. If that direction changed, the bot's share may be unknown and its profit incomplete.

Coinbase charges 0.0200% maker and taker on US and European futures, plus 0.12 USD per contract on each fill (0.10 USD exchange fee and 0.02 USD clearing fee). Three contracts worth 2,400 USD cost 0.48 + 0.36 = 0.84 USD. goodcryptoX records the fee Coinbase reports for each fill; if its currency is not stated, the fee stays incomplete.

Account funding PnL belongs to the account, not to a bot: Coinbase does not give each funding payment, so a bot's profit may be incomplete. Dated contracts have no periodic funding; their date stays beside the name, and an expired contract does not roll into the next one. Coinbase reports one combined position, so a bot's share may be unknown; neither a flat position nor a cash balance change tells a bot's settlement PnL. Spot and futures belong to the same connected account: replacing its key or removing it applies to both. Its total includes all spot holdings plus futures equity, including unrealized PnL. Spot cash mirrored in the futures summary and leveraged buying power are not added again.

## Questions

### Can goodcryptoX withdraw from my Coinbase account?

No. goodcryptoX never withdraws. Leave **Transfer** off when making the key.

### Can I connect several Coinbase portfolios?

Yes: each with its own key, through **Add Coinbase account**. Each portfolio has its own balances in goodcryptoX.

### <a href="#do-i-need-a-fixed-internet-address" id="do-i-need-a-fixed-internet-address"></a> Do I need a fixed IP address?

No. Coinbase recommends an IP allowlist but does not require one; if you use one, allow the IP address of the computer running goodcryptoX.
