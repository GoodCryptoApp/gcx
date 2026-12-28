# Connect Hyperliquid

goodcryptoX trades your Hyperliquid account through an **API wallet**, Hyperliquid's version of an API key: goodcryptoX makes it on your machine, your wallet approves it once, and it can place orders but never withdraw. Your main wallet's key never reaches goodcryptoX. Connecting takes a few clicks and two free signatures, no gas.

Though fully on-chain, Hyperliquid trades like a centralized exchange. With goodcryptoX you can place [stop orders](../trading/stop-orders.md) and [trailing orders](../trading/trailing-stops.md) or run [DCA](../bots/dca.md) and [Grid](../bots/grid.md) bots.

## How to connect

You need the wallet that controls your Hyperliquid account: a browser wallet (MetaMask, Rabby, Phantom and others) or a phone wallet through WalletConnect.

**Tip:** if you created your Hyperliquid account with **email**, export your wallet to MetaMask (or another wallet) first: in Hyperliquid's Settings, choose "Export email wallet".

<!-- Picture placeholder: Hyperliquid's Settings with Export email wallet, MH's hands -->

**1.** In goodcryptoX, open **Settings › Accounts › Hyperliquid**:

<figure><img src="../pictures/hyperliquid/hl-1-exchanges.webp" alt="Settings, Accounts, the arrow at Hyperliquid" width="563"><figcaption></figcaption></figure>

**2.** Press **Connect automatically** (**Add Hyperliquid account** for the next ones):

<figure><img src="../pictures/hyperliquid/hl-2-connect.webp" alt="The Hyperliquid page before the first account, the arrow at Connect automatically" width="563"><figcaption></figcaption></figure>

**3.** Select the wallet that controls your Hyperliquid account. Connecting signs nothing:

<figure><img src="../pictures/hyperliquid/hl-3-steps.webp" alt="The connect steps, the arrow at Connect wallet" width="563"><figcaption></figcaption></figure>

**4.** Leave **Pay 4% less on Hyperliquid fees** ticked to get our [referral discount](#referral-discount), or untick it before the last step. If your account already has a referrer, the line goes away by itself. The steps go on by themselves.

**5.** goodcryptoX makes the API wallet. Sign **Approve API wallet** in your wallet (no gas). If your account already has the most API wallets Hyperliquid allows (3), goodcryptoX asks which one to replace.

<!-- Picture placeholder: the wallet's "Approve API wallet" prompt, MH's hands -->

**6.** Sign **Approve builder fee** to approve goodcryptoX's [builder fee](#builder-fees) (no gas). If you approved it before, this step is skipped.

<!-- Picture placeholder: the wallet's "Approve builder fee" prompt, MH's hands -->

When the account's card reads **Ready for trading**, you are set. The card shows the API wallet's name, which identifies it in Hyperliquid's own app, and its expiry date:

<figure><img src="../pictures/hyperliquid/hl-4-account.webp" alt="The account's card, the arrow at Ready for trading" width="563"><figcaption></figcaption></figure>

## Sub-accounts and vaults

Once your main account is connected, goodcryptoX lists its sub-accounts and the vaults you lead. Tick the ones to add and press **Add**: each becomes its own account in goodcryptoX, with its own balances, orders and bots. Nothing more is signed. To add more later, press **Add Hyperliquid account**, connect the same wallet and choose **Add a sub-account or vault**.

* Your main account's API wallet trades them all, and one renewal covers them all.
* **Keep some funds on the main account.** Hyperliquid removes a main account's API wallets when it holds no funds, and its sub-accounts and vaults stop trading too.
* Create sub-accounts and vaults, and move funds between them, in Hyperliquid's app.

Another main account? Press **Add Hyperliquid account** and connect its own wallet. Each account is separate: removing one leaves the others trading.

## Replace API wallet <a href="#renew-the-api-wallet" id="renew-the-api-wallet"></a>

Hyperliquid's API wallets expire after 180 days. From 30 days before, the account's card says so, the Dashboard shows one row per API wallet with **Replace API wallet**, and reminders arrive through your alerts. Press it, or open the account's **Edit account › Replace API wallet**, and sign with your wallet as when you connected; trading goes on until the new one is ready. **Edit account** also renames or removes the account. The reminder shows the time left, such as “API wallet expires in 30 days”, then “API wallet expires within 24 hours” and “API wallet expired”.

<figure><img src="../pictures/hyperliquid/hl-5-edit-account.webp" alt="Edit account opened, the arrow at Replace API wallet" width="563"><figcaption></figcaption></figure>

If the API wallet expires anyway, orders still go to Hyperliquid and it answers them; a DCA bot already waiting keeps waiting until you replace the wallet or press **Retry**.

## If something goes wrong

| You see | What to do |
|---|---|
| "Connect the wallet that owns the Hyperliquid account" | You connected a sub-account's, a vault's or an API wallet's address. Switch your wallet to the main account and press **Try again**. |
| "Waiting for first deposit" on the account's card | Deposit on Hyperliquid with this wallet, 5 USDC or more: Hyperliquid doesn't credit a smaller deposit, and it is lost. Once it arrives, the card says **Waiting for approval**: press **Try again** and confirm in your wallet. If you deposited from another wallet, connect that one. |
| "You rejected the request in wallet" | Press **Try again** and sign. |
| "Your wallet didn't answer. Sign again" | Your wallet gave no answer for a minute. Sign in the wallet window that is still open, or press **Sign again** for a new one. |
| "Incorrect wallet connected" | Your wallet switched to another address. Press **Disconnect & retry**. |
| "Hyperliquid doesn't take this kind of wallet. Connect another one" | You connected a smart contract wallet, such as a Safe. Press **Disconnect & retry** and connect an ordinary wallet. |
| "Hyperliquid API wallet limit reached" | Pick an API wallet to replace in the list; it stops working. |
| You signed or left, and no account shows | The account shows once Hyperliquid lists the API wallet. If you did not sign, press **Connect account** and sign. |
| "Allow builder fees to enable trading" on the Trade page | Press **Fix** and sign the builder fee. |

## Builder fees

Hyperliquid calls the trading fee an app collects **builder fees**. goodcryptoX is a builder: it charges a fee on top of Hyperliquid's own, in exchange for its advanced orders and trading bots, and Hyperliquid collects it from each trade. No subscription.

Hyperliquid asks you to authorize the fee once, with your wallet, when you connect (step 6).

* **The fee** is 0.03% of each trade's value, Stop Losses, Take Profits and closes included. Hyperliquid charges no builder fee on spot buys.
* An approval you gave goodcryptoX before at a higher rate stands: goodcryptoX charges 0.03% whatever the approval allows.
* A [referral code](../referral-program.md) can lower it.

**Tip:** to check, approve or revoke a builder fee by hand, goodcryptoX's or any other builder's, use our [builder fee tool](https://goodcrypto.app/hype/builder-fees). You sign with your own wallet; no gas. Revoking goodcryptoX's stops every order it sends, stop-losses and closes included.

## Referral discount

Join as our referral through <https://app.hyperliquid.xyz/join/GOODCRYPTOX> and pay `4%` less on Hyperliquid fees on trades placed outside goodcryptoX. The discount covers your first $25M traded and does not apply to vaults or sub-accounts. On orders placed through goodcryptoX, our builder code takes precedence.

If your main Hyperliquid account has no referrer yet, goodcryptoX offers the discount when you connect (step 4). You can also enter the code yourself: open <https://app.hyperliquid.xyz/referrals>, click "ENTER CODE" and enter `GOODCRYPTOX`.

## Stops on Hyperliquid

On perpetuals, including HIP-3 markets, Hyperliquid can hold stop-market and stop-limit orders, market take-profits and stop-losses. They fire on the mark price and set aside no margin while they wait. Hyperliquid stops accepting new trigger orders once the account has 1,000 open orders. A stop can fire as soon as you place it if the mark has already passed its trigger.

For a native stop-market that opens a position, goodcryptoX sets a limit 1% beyond the trigger. A gap past that limit can leave the order unfilled.

The form starts with goodcryptoX for those stops. You can choose Hyperliquid in the field. Spot stops run in goodcryptoX. On perpetuals a trailing stop can also run on Hyperliquid.

goodcryptoX tells you if the mark passes a Stop Market running on Hyperliquid and it hasn't fired. It has no such check for a trailing stop there.

If goodcryptoX takes over a stop from Hyperliquid, it watches the last trade from then on. It can fire only while goodcryptoX runs.

See [Where a stop runs](../trading/take-profit-stop-loss.md#where-a-stop-rests) for how to choose.

## Good to know

* goodcryptoX keeps every connected account's orders, fills and positions up to date while it runs, including what you do in Hyperliquid's own app.
* A coin shows what you hold of it: your spot balance and the money in your perp accounts, without your open positions' profit or loss. Total balance and the account include that profit or loss.
* On a portfolio margin account the DCA and Grid forms show Est. liquidation by Hyperliquid's own rule. The coins that back your positions count, and when you long one of them, its fall counts too. If both HYPE and Bitcoin back them, those two markets show none, and neither do markets that don't settle in USDC.
* The smallest order on Hyperliquid is 10 USDC.
* On spot, while you have other orders on the same coin, your bots place their limit orders as post-only and check your balance before a market buy. So a bot's order your balance doesn't cover is refused instead of canceling your other orders. Stops and closes go as they are.
* How goodcryptoX reads Hyperliquid, its limits and its maintenance windows: the [Hyperliquid reference](../reference/hyperliquid.md).

## Questions

### Can goodcryptoX withdraw from my Hyperliquid account?

No. The API wallet can place and cancel orders, never withdraw, and your main wallet's key never reaches goodcryptoX.

### Does connecting cost gas?

No. Both signatures, the API wallet and the builder fee, are free.

### Can I trade my sub-accounts and vaults?

Yes: after the main account, tick them in the list goodcryptoX shows. Only vaults you lead are listed.

### What happens when the API wallet expires?

It expires after 180 days. goodcryptoX reminds you from 30 days before; press **Replace API wallet** and sign once to renew it for every account under that main account.
