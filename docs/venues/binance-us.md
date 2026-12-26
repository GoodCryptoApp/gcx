# Connect Binance.US

goodcryptoX trades spot on your Binance.US account, by hand and with the [DCA](../bots/dca.md) and [Grid](../bots/grid.md) bots, through an API key kept on your computer. goodcryptoX never withdraws.

## Connect your Binance.US account <a href="#connect-your-binance-us-account" id="connect-your-binance-us-account"></a>

Open **Settings › Accounts › Binance.US**. With no account yet, **Add Binance.US account** is open; with accounts, press it under them. Choose either way:

* **Self-generated API key:** trades from any IP address; its private key stays on your computer.
* **System-generated API key:** trades from any IP address; you copy the API key and secret from Binance.US.

## Self-generated API key

**1.** In goodcryptoX, choose **Self-generated API key** and press **Copy** under the public key.

**2.** Log in to Binance.US, open your profile menu and choose **“API Management”**. Press **“Create API”** and choose **“Self generated”**.

**3.** Name the key, paste the public key from goodcryptoX and press **“Verify & create API”**.

**4.** Complete Binance.US's two-factor and email verification.

**5.** Open **“Edit restrictions”**, turn on **“Enable Spot Trading”** and leave withdrawals off. Save your changes and complete any verification Binance.US asks for.

**6.** Copy the API key Binance.US shows into goodcryptoX's **API key** field, name the account and press **Save**.

## System-generated API key

**1.** In goodcryptoX, choose **System-generated API key**.

**2.** Log in to Binance.US, open your profile menu and choose **“API Management”**. Press **“Create API”** and choose **“System generated”**.

**3.** Name the key, press **“Create”** and complete Binance.US's two-factor verification.

**4.** Copy the API key into goodcryptoX's **API key** field and the secret key into **API secret**. Binance.US shows the secret key only once, so copy it before leaving the page.

**5.** Open **“Edit restrictions”**, turn on **“Enable Spot Trading”** and leave withdrawals off. Save your changes and complete any verification Binance.US asks for.

**6.** In goodcryptoX, name the account and press **Save**.

## Which permissions?

Turn on **“Enable Spot Trading”** and leave withdrawals off. A key that can only read shows **Read only: Binance.US will refuse orders**.

## Keep your API key alive

Binance.US's support page says it resets an API key to read-only when the key has been unused for 90 days and is not secured by IP whitelisting.

goodcryptoX keeps your key in use: when it has placed no order in goodcryptoX for three weeks, goodcryptoX places the smallest order Binance.US takes, on the Spot market where that order costs least: a buy at about half the price or lower, or a sale of a coin you hold at about twice the price or higher. It is a maker-only order, so it never trades when placed, and goodcryptoX cancels it ten seconds later. If the price reached it within those seconds it would fill like any order of yours, and the coins and the fee would be yours. If goodcryptoX stops within those seconds, the order stays on Binance.US until goodcryptoX starts again and cancels it. It looks at Spot markets priced in USD, USDT or USDC, never a market where you have an order or run a bot, and needs that order's value free for those seconds. In your Orders and History it is tagged **Keep-alive** and ends **Canceled**. Any order you or your bots place in goodcryptoX counts, so an account that trades never sees one. If goodcryptoX can't place it, the account's card says so at once, and the Dashboard and Telegram tell you a week ahead and the day before. goodcryptoX can only do this while it runs: if Binance.US has turned trading off on the key, the account's card says so; turn trading back on for the key on Binance.US, or press **Replace API key**.

**Keep my API key alive** is ticked when you add either key type. Untick it there, or switch it off on the account's card, to stop it. A key that can only read needs none, and its card shows no switch.

## Several accounts

Connect each Binance.US account or sub-account with its own API key through **Add Binance.US account**. If goodcryptoX already has the account, it says so and asks: **Use this key for it**, or **Add as a second account**, which counts twice on your Dashboard.

## Fees

Binance.US's own trading fees apply. Each fill shows what Binance.US charged, in the coin it names. You pay goodcryptoX's fee with [credits](../credits.md).

## Deposits and withdrawals

The Transfers list imports the last 24 hours of crypto deposits and withdrawals when you connect Binance.US. New crypto transfers appear as Binance.US reports them. The same records are available through the existing Transfers API and the `transfers` MCP tool.

## Questions

### Which API key type should I choose?

A self-generated API key keeps its private key on your computer; with a system-generated API key, you copy the API key and secret from Binance.US. Both trade from any IP address.

### Can I connect a sub-account?

Yes, with its own Binance.US API key through **Add Binance.US account**.

### Can goodcryptoX withdraw my funds?

No. Leave withdrawals off when you create your Binance.US API key.
