# Supported exchanges

goodcryptoX trades on AsterDEX, Hyperliquid, Binance, Binance.US, Bybit, Bybit EU, Coinbase, Kraken, OKX, OKX Europe and OKX US, by hand and with the DCA and Grid bots, from your own computer, NAS or server. It trades through a key kept on your machine, never withdraws, and charges up to 0.03% on trades it places for you. A wallet's recovery phrase or private key is never an exchange key: pasted into a key, secret or account name field of any exchange, it is emptied at once and never sent, kept or logged.

| Exchange | Spot | Perpetuals and futures | Accounts | goodcryptoX's fee |
|---|---|---|---|---|
| [AsterDEX](venues/asterdex.md) | Yes | Perpetuals | One account for spot and perpetuals, connected with an EVM or Solana wallet | AsterDEX's builder fee, taken from eligible trades |
| Binance | Yes | USD-M and COIN-M | Accounts and sub-accounts, each with its own key | Paid with [credits](credits.md) |
| Binance.US | Yes | No | Accounts and sub-accounts, each with its own key | Paid with [credits](credits.md) |
| Bybit | Yes | USDT and USDC futures; coin-margined inverse futures | Accounts and sub-accounts, each with its own key | Paid with [credits](credits.md) |
| Bybit EU | Yes | No | Accounts and sub-accounts, each with its own key | Paid with [credits](credits.md) |
| Coinbase | Yes | US and European futures: dated and perpetual-style; Global Derivatives perpetuals on eligible accounts | Portfolios, each with its own key, and the futures account beside them | Paid with [credits](credits.md) |
| Hyperliquid | Yes | Yes | Main accounts, sub-accounts and the vaults you lead | Hyperliquid's builder fee, taken from each trade |
| Kraken | Yes | Perpetual and dated futures on eligible accounts | Your Kraken account, one key for spot and futures | Paid with [credits](credits.md) |
| OKX, OKX Europe, OKX US | Yes | Perpetuals and dated futures when your account can trade them | Accounts and sub-accounts, each with its own key | Paid with [credits](credits.md) |

When you add a Binance, Bybit or OKX account by pasting a key, goodcryptoX can switch registrations if the one you chose refuses the key and another registration of the same exchange accepts it. **Replace API key** keeps the account on its existing registration.

## Hyperliquid

* **Markets:** perpetuals, HIP-3 markets included (names like `xyz:TSLA`), and spot.
* **Accounts:** your main account, its sub-accounts and the vaults you lead, each its own account in goodcryptoX, all trading with one API wallet.
* **Margin:** cross and isolated, as each market allows.
* **The fee:** Hyperliquid collects goodcryptoX's fee for us as its **builder fee**: 0.03% of each trade goodcryptoX places, on top of Hyperliquid's own fees, Stop Losses, Take Profits and closes included. On spot only sells pay it. You approve it once, with your wallet, when you connect.
* **Connect:** your wallet approves an API wallet goodcryptoX makes for you; no gas ([Connect Hyperliquid](venues/hyperliquid.md)).

## Binance

* **Markets:** Spot, USD-M and COIN-M futures (quarterly contracts included) and TradFi perpetuals, which sit under Perps.
* **Accounts:** a Binance account or a sub-account, each connected with its own key. Classic, Multi-Assets, Portfolio Margin and Portfolio Margin Pro accounts all trade.
* **Margin and positions:** cross and isolated, per futures market; **One-way mode** or **Hedge mode**, switched with the cog at the end of the order form's Position row. Binance's Margin trading, borrowing on spot, is not offered; its balance shows with your other wallets.
* **The fee:** Binance has no way for goodcryptoX to take its fee from each trade, so the same 0.03% of each trade goodcryptoX places, buys and sells, is paid with [credits](credits.md) you buy upfront and spend as you trade. Your first 10,000 USD of CEX volume costs nothing.
* **Connect:** **Sign in with Binance**, or a self-generated API key, set up on Binance in a minute ([Connect Binance](venues/binance.md)).

## Binance.US

Binance.US supports spot trading by hand and with the DCA and Grid bots. Connect each account or sub-account with its own API key ([Connect Binance.US](venues/binance-us.md)). You pay goodcryptoX's fee with [credits](credits.md).

## Bybit and Bybit EU

Bybit supports spot, USDT and USDC perpetuals and dated futures, and coin-margined inverse perpetuals and dated futures. Bybit EU supports spot only. Trade by hand or with DCA and Grid bots; connect each account or sub-account with its own API key ([Connect Bybit](venues/bybit.md)).

On Bybit, change leverage and supported contracts’ hedge mode in goodcryptoX. Change a Unified Trading Account’s margin mode on Bybit. On both exchanges, you pay goodcryptoX's fee with [credits](credits.md).

Trades you place outside goodcryptoX pay us no fee. A [referral code](referral-program.md) lowers goodcryptoX’s fee on your trades.

## Kraken

Kraken supports spot and xStocks, plus perpetual and dated futures on eligible accounts. The same API key covers manual trading and the DCA and Grid bots on both ([Connect Kraken](venues/kraken.md)). You pay goodcryptoX's fee with [credits](credits.md).

## OKX, OKX Europe and OKX US

All three OKX registrations support spot and the perpetuals and dated futures your account can trade, by hand and with DCA and Grid bots. Connect each account or sub-account with its own API key and passphrase ([Connect OKX](venues/okx.md)). Choose the registration where you opened the account. If OKX US's contract list hasn't been read, contract availability is unknown. goodcryptoX shows your account mode. Change the account mode on OKX. You pay goodcryptoX's fee with [credits](credits.md).

## Coinbase

* **Markets:** spot, US and European futures (dated and perpetual-style contracts) on an eligible Coinbase futures account, and Global Derivatives perpetuals on an eligible account.
* **Accounts:** each Coinbase portfolio, connected with its own key; an approved US or European futures account appears beside the portfolio and uses the same key. If your account has no margin window, no trading window or margin estimate is shown.
* **The fee:** Coinbase has no way for goodcryptoX to take its fee from each trade, so the same 0.03% of each trade goodcryptoX places, buys and sells, is paid with [credits](credits.md) you buy upfront and spend as you trade. Your first 10,000 USD of CEX volume costs nothing.
* **Connect:** an API key you make on Coinbase in a minute ([Connect Coinbase](venues/coinbase.md)).

## Solana

On Solana, connect your own [trading wallet](panel/solana-wallets.md) to swap tokens by hand or with DCA and Grid bots. The wallet pays the network fee in SOL. The goodcryptoX swap fee comes from the trade. See [Connect Solana](venues/solana.md#our-fee) for the fee and [Trading credits](credits.md) for trading on Binance, Binance.US, Bybit and Coinbase.

## Is my IP address fixed?

Exchanges see the IP address of the computer running goodcryptoX. A fixed IP address is one that stays the same for months, so a key tied to it keeps working. Some keys, like the ones Binance makes (Sign in with Binance and System-generated API keys), trade only from IP addresses you whitelist, so it matters whether that address stays the same. goodcryptoX shows the address it read and asks if it is fixed. If you can't tell, here is how to check:

* **On a server or VPS** (Hostinger, DigitalOcean, Hetzner and others), a VPS usually keeps its address as long as you rent it. Look in your hosting panel for a dedicated or static IP, or ask your provider "Is this IP address static?".
* **At home,** most lines change their address from time to time, for example when the router restarts. Some providers sell a fixed address (a static IP) as an extra.
* **On a laptop,** the address changes with the network.
* **By asking.** Your internet provider or hosting company can tell you if the address is fixed, and sells one if it is not.
* **By looking.** Open the exchange's page in Settings › Accounts and note the address on the question. Look again in a few days, and after the machine restarts. If it never changes, it is probably fixed.
* **With a proxy,** exchanges see the proxy's address. It is fixed if your proxy provider keeps it; ask them. Put the proxy login and password in the address, as in `socks5://login:password@host:port`.

**Yes:** whitelist the fixed IP address for the key. **No** or **Not sure:** choose a key that works without a whitelisted address; the form tells you whether it expires.

**If the address changes later,** a key tied to it stops trading until the new address is whitelisted. The account's card in Settings › Accounts shows the new address with **Copy**. On Binance, open **API Management**, edit the key's trusted IPs and add it, or press **Replace API key** and connect again.

**If an exchange stops taking your API key,** goodcryptoX tries the key again by itself and carries on as soon as it works. If the key is gone for good, press **Replace API key** on the account's card. A stop-loss, a take-profit or a bot's exit that triggers meanwhile waits, and goes out as soon as the key works. A bot whose new order is refused because of the key stops.

## Removing an account

In **Settings › Accounts**, open the account's removal dialog. Removing it stops goodcryptoX from following or trading that account. It leaves positions and orders resting on the exchange as they are; stops watched by goodcryptoX end and its bots stop. The dialog says what is open on the account: its running bots, its open orders and its open positions. Check it before removing it. Other connected accounts keep their own records.

**Keep account history** decides what stays on this computer. Ticked, the removed account's balance history stays in the Dashboard's history and its orders and bots remain available for reference, without trading actions. Unticked, every balance, order, trade, bot and note of that account is erased permanently, while goodcryptoX keeps running. This cannot be undone.

Where an API wallet is used, **Also remove the API wallet** is a separate choice. Unticked, that wallet stays approved on the named exchange until it expires or you remove it there. Ticked, your wallet asks you to revoke it. If other accounts share that approval, the dialog says they stop trading: revoking the shared API wallet also takes away their ability to trade with it. Removing one account and revoking a shared trading key are different actions.

Where each account has its own API key, as on Binance, there is no shared approval to revoke: goodcryptoX deletes its copy of the key; the key stays on the exchange until you delete it there.

## Questions

### Which exchanges does goodcryptoX support?

[AsterDEX](venues/asterdex.md), Hyperliquid, Binance, Binance.US, Bybit, Bybit EU, Coinbase, Kraken, OKX, OKX Europe and OKX US. See the table above for their markets and accounts. You can also trade on [Solana](venues/solana.md) with a wallet.

### What does goodcryptoX cost on each exchange?

On AsterDEX and Hyperliquid, goodcryptoX's builder fee is taken from eligible trades, on top of the exchange's own fees. See [AsterDEX builder fees](venues/asterdex.md#builder-fees) for the approved rate. On Binance, Binance.US, Bybit, Bybit EU, Coinbase, Kraken, OKX, OKX Europe and OKX US, the standard fee is 0.03%, paid with credits after the first 10,000 USD of CEX volume, which costs nothing.

### Can goodcryptoX withdraw my funds?

No. goodcryptoX never withdraws or moves funds; the keys it makes cannot withdraw, and every key stays on the machine goodcryptoX runs on.

### Can I connect several accounts on one exchange?

Yes. Each account, sub-account or vault is its own account in goodcryptoX, with its own balances, orders and bots. Adding the same account twice is allowed too: goodcryptoX warns that its balance and trades then count twice on the Dashboard.
