# Solana wallets

Add a wallet in **Settings › Accounts › Solana**. Press **Add wallet**, then choose **Trading wallet** to paste its private key or recovery phrase. You can also paste the contents of a key file. With a private key, the form shows the one wallet you are adding. With a recovery phrase, it lists the phrase's wallets: tick the ones you want. Each wallet shows its total in your base currency, or how many coins it holds when none of them has a price; **Empty** marks a wallet that holds nothing. Hover over the total to see its biggest coins. To see a wallet's coins in your portfolio, choose **Tracking wallet** and paste its address. To trade with that wallet and keep its history and settings, add its key through **Add wallet › Trading wallet**. Each address is an independent account. See [Settings](settings.md#solana-wallets) for import, export and key store options.

In Phantom, open the wallet's settings and show its private key. If you use a recovery phrase, enter the 12 or 24 words from your wallet backup. See [Security](../security.md) for where goodcryptoX keeps the key.

## Fund a trading wallet

Copy the wallet's public address from its account card and send funds to it on Solana. You need the coin you plan to spend and native SOL for network fees. If you hold wrapped SOL, its balance is separate from the native SOL that pays fees. See [SOL for network fees](../venues/solana.md#sol-for-network-fees) for the in-app top-up.

## Your account card

The cards are already visible on **Settings › Accounts › Solana**. Each shows its name, masked address and **Copy** for the whole address. See the wallet's balance on the Dashboard.

The card shows whether the wallet is ready to trade. You can still see its known balances when the key is missing or the key store is locked.

**Include in portfolio** is one switch for both your portfolio value and its results. **Edit account** opens **Rename account** and **Remove account**. On the computer running goodcryptoX, a trading wallet also offers **Export private key**. If the key is missing, press **Add key** on the wallet's card or on Trade to restore the key for the same address. See [Security](../security.md#your-phone-other-computers-and-agents) for what you need to export a private key. If you remove the wallet, goodcryptoX waits for its pending transactions to finish. Your other wallets stay visible.

On **Accounts**, a healthy wallet shows **1 trading** or **1 tracking**. With both kinds, trading comes first in its own badge. A lone wallet that needs attention or is still being checked shows its state. With several wallets, the counts stay visible and a warning appears when one needs attention. Browsing public Solana markets creates no account card or account controls.

## Adding the same wallet again

Choose **Add wallet** and **Trading wallet**. Paste its private key or recovery phrase. You can also paste the contents of a key file. Press **Add wallet**. If goodcryptoX already has this wallet, it says “This is already connected as” with the account's name and keeps the form as it is. **Use this key for it** puts the key on that account; a wallet you only tracked can trade from then on. **Add as a second account** adds a separate account with its own key record, bots and history. If you include both accounts in your portfolio, the Dashboard counts the balance twice. Both accounts draw on the same wallet balance. goodcryptoX accounts for pending swaps from either account before sending another.

Removing one account waits for its sent transactions and deletes its key from goodcryptoX. Another record of that wallet keeps working. Keep your own copy of the key to retain access to the wallet. Deleting the removed account’s history does not make its old transactions appear as outside trades on the remaining record. Restoring retained history restores the selected record with its bots stopped.

## Hidden coins

Anyone can send any coin to a Solana wallet. So goodcryptoX doesn't count a coin your wallet didn't buy when it has no real market: it goes under **Hidden** and adds nothing to your Total. SOL, USDC and well-known coins count at their price, and a coin you bought counts at what you could sell it for. A coin under 10 cents, a frozen coin and a coin with no price are hidden too.

To count a hidden coin, press **Show** in the **⋯** at the end of its row. To leave a coin out of your Total, press **Hide** there. Each wallet keeps its own choice, and a percentage-sized bot counts the same coins as your Total. You get no message when a hidden coin arrives.

An unasked-for coin can also be hidden when its name or ticker resembles a different coin you traded in goodcryptoX and Jupiter's last verified list omits it. A trade you signed, a receipt from another connected wallet, an order or bot on the wallet, or **Show** keeps the coin visible under this rule. Find it under **Portfolio → By account → Hidden**, even after the wallet empties that holding. A definite hide applies to the current Total, new history points, coin pickers, transfers and Telegram alerts. Earlier points keep their recorded values.

## Your keys and your nodes <a href="#your-keys-and-your-nodes" id="your-keys-and-your-nodes"></a>

See [Power up Solana](blockchain-nodes.md#helius) for provider keys and [Custom RPC address](blockchain-nodes.md#custom-rpc-address) for adding your own RPC address.

## Swaps when Jupiter is busy

See [Titan](blockchain-nodes.md#titan) for another way to route swaps when Jupiter is busy.

## Faster Solana charts

See [CoinGecko](blockchain-nodes.md#coingecko) for faster Solana charts and how to get a free key.


## Reclaim SOL

Open your Solana wallet on the Dashboard, expand **Hidden**, then choose **Reclaim SOL**. The amount beside it is an estimate of what the wallet could receive before network fees.

Choose empty accounts, extra rent, a supported PumpSwap creator reward, or a coin worth less than $1. Each coin is a single choice covering the entire holding and all its token accounts. The wallet checks a fresh quote for that exact holding when you select it. A frozen coin, a coin in use, or a coin without a usable quote cannot be selected for burning. USDC, USDT and SOL are protected from burns and extra rent. Eligible empty USDC and USDT token accounts can still be closed.

**Review** shows the wallet, accounts, amount to burn, estimated network fees and estimated SOL back. Burned coins are gone permanently. Reclaim SOL charges only network fees. The wallet needs enough SOL for those fees and any temporary account rent.

**Confirm** once. Each transaction settles independently. The results show what landed, failed, changed, or is still checking, and use the actual fees and returned SOL when the receipt proves them. If you close the dialog during a request, reopen **Reclaim SOL** to see its results. Review changed or unsent actions again before confirming.
