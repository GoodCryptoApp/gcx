# Connect AsterDEX

Use the wallet that controls your [AsterDEX account](https://www.asterdex.com/en/referral/HgfAZK), EVM or Solana. One account card in goodcryptoX covers **Spot** and **Perps**. You can browse the markets before connecting.

## How to connect

1. Open **Settings › Accounts › AsterDEX** in goodcryptoX. Choose **Connect automatically**, or **Add AsterDEX account** if you already have one.
2. Select your account in a browser wallet or connect a phone wallet through WalletConnect. Check that the address is the one you use on AsterDEX. An EVM wallet and a Solana wallet have separate AsterDEX accounts, even in the same wallet app: if you deposited from Solana, connect that Solana wallet. A line stands under **Connect wallet**, ticked: **Pay 5% less on AsterDEX fees**. It joins you to AsterDEX as our referral. Untick it to stay out. If AsterDEX already has an account for your wallet, the line goes away by itself.
3. If AsterDEX already has your account, or you unticked the line, your wallet asks once: review the **ApproveAgent** request. goodcryptoX creates a separate API wallet on the computer running goodcryptoX. The signature lets it trade Spot and perpetuals and approves the [builder fee](#builder-fees) for both. Check that **CanWithdraw** is false. Your main wallet keeps its private key. A Solana wallet shows plain text instead and signs it three times: once for the API wallet, then the builder fee for Perps and for Spot. With the line ticked, our referral code is in the first one.
4. Sign within a minute and wait for goodcryptoX to check the API wallet with AsterDEX. If AsterDEX is slow to answer, goodcryptoX reads AsterDEX's API wallets until it knows whether the approval went through. The account card shows **Ready for trading** when the checks pass.

If AsterDEX doesn't know your EVM wallet yet and the line is ticked, your wallet asks twice. The first request makes your AsterDEX account with our referral code and creates the API wallet, with no withdrawals. The second is the **ApproveAgent** request for the same API wallet, with the builder fee. Close the second one and your account is connected with **Builder fee not approved**. If AsterDEX won't take the code, you connect without it.

**First deposit.** AsterDEX approves an API wallet before your first deposit, but opens balances and orders only after it. Until then the card says **Waiting for first deposit**. Make a deposit on AsterDEX: goodcryptoX sees it by itself, or press **Check again**. There is nothing more to sign. If only Spot or only Perps answers at first, you see that part's balance on the trade form, and the account's total appears once both have answered. If AsterDEX stops listing the API wallet meanwhile, the card says **Waiting for approval**: press **Try again** and sign once more.

If you declined a signature, choose **Try again**. Nothing is stored before you sign, so you can also just leave. If the wallet is already connected, a pop-up says so, with the account's name: **Replace its API wallet** makes a new one for that account, and **Cancel** changes nothing. If the wrong address is connected, choose **Disconnect & retry** and select the account owner.

### If something goes wrong

| You see | What to do |
|---|---|
| "AsterDEX doesn't take this kind of wallet. Connect another one" | You connected a smart contract wallet, such as a Safe. Press **Disconnect & retry** and connect an ordinary wallet. |
| "Your wallet didn't answer. Sign again" | Your wallet gave no answer for a minute. Press **Sign again** and sign in your wallet. |
| "The signature expired. Sign again" | AsterDEX takes a signature for about a minute. Press **Sign again** and sign in your wallet straight away. If you sign an old request too late, your wallet gets one new request by itself. |
| "AsterDEX didn't confirm the approval. Sign again" | AsterDEX didn't approve the API wallet. Press **Sign again**. |
| "AsterDEX refused the approval" | Hover over the message to see AsterDEX's own words, then press **Sign again**. |
| "AsterDEX API wallet limit reached. Remove one you don't use on AsterDEX, then sign again" | An AsterDEX account holds up to 31 API wallets. Remove one you no longer use on AsterDEX, then press **Sign again**. |

## Builder fees

The approval sets a maximum goodcryptoX fee of **0.03%** per trade on both Perps and Spot. Your wallet shows each as `0.0003`. If your account approved a lower rate, its trades never pay goodcryptoX more than that rate. AsterDEX charges its own trading fees separately. [Loyalty discounts](../loyalty-program.md) can lower the goodcryptoX fee. The monthly $1,000 limit on builder fees covers AsterDEX and Hyperliquid together.

If the card says **Builder fee not approved**, open that account in **Settings › Accounts › AsterDEX** and choose **Allow builder fees**. Review the builder and maximum rate in your wallet before signing.

## Referral

New to AsterDEX? Sign up through <https://www.asterdex.com/en/referral/HgfAZK> (referral code `HgfAZK`) before making your first deposit. If you connect a wallet AsterDEX doesn't know yet, you can also join while you connect: leave the line under **Connect wallet** ticked. AsterDEX decides whether the code counts.

## Position mode

On a perpetual market, open the gear in the **Position** row. The mode applies to **all perpetual markets on this account**. Close open positions and cancel open orders across those markets before switching.

* **One-way mode** keeps one position per market. An opposite order reduces it and can reverse it if the order is larger.
* **Hedge mode** lets you hold a long and a short at the same time. Pick **Long** or **Short** first. On Short, Sell opens or increases the short and Buy closes or reduces it.

Margin mode and leverage are set per market. AsterDEX can refuse a lower leverage while an isolated position is open.

## Single-Asset and Multi-Assets

AsterDEX has one more setting for all perpetual markets on an account: which coins stand behind your positions. Change it on AsterDEX. goodcryptoX reads it, and trades by hand and with the bots in both.

* **Single-Asset:** a perpetual uses only the coin it settles in. **Available** on the order form is what you have free of that coin on Futures.
* **Multi-Assets:** every coin in your Futures wallet backs your cross positions together. **Available** is one amount for all of them, shown in the coin that market settles in. A loss on one cross position can use any of those coins.

Coins in your Spot wallet stay out of it in both. Your balances and total don't change when you switch.

## Orders and bots

Select **Spot** or **Perps** in Trade. For stock perpetuals, open **Perps** and select **TradFi**. For tokenized stocks, open **Spot** and select **TradFi**.

A pair such as BTC.USDT can appear in both. Check the market before placing an order or starting a [DCA](../bots/dca.md) or [Grid](../bots/grid.md) bot.

AsterDEX supports [stop orders](../trading/stop-orders.md) on both markets. Spot stops use the last trade. For perpetuals you can also choose the mark price and use a native [trailing stop](../trading/trailing-stops.md). Modifying an order can cancel it and place a new one, which loses its place in the queue.

**Transfers** shows deposits and withdrawals from your connected AsterDEX account. Agents can read them through [Transfers](../agents/api.md#transfers).

## Replace or remove the API wallet

AsterDEX's API wallets expire after 365 days. The account card shows the expiry date. From 30 days before, the card says so, the Dashboard shows a row with **Replace API wallet**, and reminders arrive through your alerts. Press it, or open the account's **Edit account › Replace API wallet**, and sign with the same main wallet as when you connected. The reminder shows the time left, such as "API wallet expires in 30 days", then "API wallet expires within 24 hours" and "API wallet expired". AsterDEX can still accept the old API wallet for up to ten minutes after you replace it.

If the API wallet expires anyway, orders still go to AsterDEX and it answers them.

To disconnect, choose **Edit account › Remove account**. Review the open orders and positions first. Select **Keep account history** if you want to retain it. To revoke the API wallet on AsterDEX as well, select that option and sign the removal request. If you skip revocation, the API wallet can remain authorized on AsterDEX until it expires or you revoke it there.

## Questions

### Do I need separate accounts for Spot and Perps?

No. One AsterDEX account card and one API wallet cover both markets in goodcryptoX.

### Why does goodcryptoX ask for a deposit after I approve the API wallet?

AsterDEX opens balances and orders only after your first deposit. The card says **Waiting for first deposit** until it arrives, and you keep the same API wallet.

### Can I change position mode for just one market?

No. The mode applies to all perpetual markets on the account, so close all perpetual positions and cancel pending perpetual orders before switching.

### Does removing my account from goodcryptoX revoke the API wallet?

Only if you select the revocation option and sign the request. Otherwise, the API wallet can stay active until it expires or you revoke it on AsterDEX.
