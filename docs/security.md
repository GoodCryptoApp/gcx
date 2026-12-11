# Security

goodcryptoX runs on your own computer, NAS or server. It keeps your wallet keys and API secrets there, encrypted, and signs your trades there.

## Where goodcryptoX keeps your keys

- Your wallets' private keys and your exchanges' API secrets are encrypted in the key store. Your computer can open it with its own protection, such as your Mac's login keychain, your Windows account or a Linux desktop keyring. Some installations use a local secret file or a key-store passphrase you type. Nobody at goodcryptoX holds a copy of what opens it.
- If you add wallets with a recovery phrase, goodcryptoX keeps the private key of each wallet you pick and forgets the words. It can't show you the words later.
- On Hyperliquid, your own wallet's key never reaches goodcryptoX. Your wallet approves a separate API wallet that can trade and cannot withdraw.
- Your exchange API keys (without their secrets), provider keys such as Helius and Jupiter, and node addresses are readable in your data folder, even while the key store is locked. On some exchanges an API key alone can give access to private account updates, such as futures updates on Binance. A copied provider key can use up your allowance. A provider key cannot move money from your wallet.

## What leaves your computer

- goodcryptoX signs trades on your computer and sends the signed request. The signing key stays there. An exchange that needs your API key gets it with the signed request. Solana services get your public wallet address or your signed swap when they need it. When goodcryptoX looks up balances for wallets from a recovery phrase, the node sees the public addresses it finds for the phrase, including ones you never add.
- goodcryptoX sends each provider key to its provider when making a request that uses the key.
- When you choose **Sign in with Binance**, our sign-in service briefly reads the new API key and secret to send them encrypted to your computer. The service keeps no copy.
- When we pay a Solana network fee for you, our server receives the purchase your wallet already signed and signs as the fee payer. It never receives your wallet's key.
- Adding a wallet puts neither its private key nor its recovery phrase in the log or a report. Daily usage records contain no wallet keys or exchange API secrets. A note you add can reach us with your report, so never type a key or recovery phrase in one. The [Privacy policy](legal/privacy.md#what-leaves-your-machine) says what goodcryptoX filters from reports and what each service receives.

## Your phone, other computers and agents

- A paired device with **Can trade** on can trade and add a wallet or exchange key. A **Read-only** device can view your accounts and orders. If you lose a paired device, remove it in **Settings › General › Devices**.
- **Ask for a passkey** is on by default for a device added through our relay. With it off, the device opens goodcryptoX without a passkey and asks once after 30 days without use. Anyone who can unlock the device can open goodcryptoX. Turn **Ask for a passkey** on to require it again. Remove a lost device in **Settings › General › Devices**.
- Someone who can open goodcryptoX on a device with **Can trade** on can add their own devices and remove yours. Remove that device from another device or the computer.
- If you sign in on another person's computer with a device passkey and **Ask for a passkey** is off, that browser can open goodcryptoX too. Turn **Ask for a passkey** on to require it again.
- With **Ask for a passkey** off, a copy of the browser's data can open goodcryptoX from another computer. Turn the switch on or remove the device to end that access.
- A key or recovery phrase you type on a paired device goes to the computer running goodcryptoX. On a direct home connection it goes straight there. Through our relay it's encrypted from the device to your computer. The form doesn't save it on the paired device.
- You can show, copy or download a saved Solana private key only on the computer running goodcryptoX, with **Export private key**. It requires a recent confirmation that it's you. Set up a passkey or passphrase first in **Settings › General › Privacy & security**.
- An AI agent or program with a **Trade** access key can trade within the limits you set. No access key can read, add or export a wallet key, an exchange API secret or a provider key. If someone may have your access key, press **Revoke** on it in **Settings › MCP & API**.

## Backups

Your backups can contain encrypted signing keys and readable provider keys. Keep them as private as the computer. On a NAS or server that stores the unlock secret on the same computer, a backup of the whole computer can contain both the keys and what opens them.

Only the computer running goodcryptoX can make the Move file. Its export passphrase protects the whole file, including the wallet keys. A private key you copy or download separately is readable by anyone who has that copy.

## What is still up to you

- A wallet's private key can move all its funds, and anyone with a copy can still use it after you remove the wallet from goodcryptoX. To watch a wallet, choose **Tracking wallet** and use its public address.
- An exchange API key can do what you allowed when you made it. Leave withdrawals off.
- A Solana private key opens one wallet. A recovery phrase can open every wallet made from it, with the extra recovery passphrase if you used one. To trade with one wallet, paste its private key. That way goodcryptoX sees only the key for that wallet.
- Keep your own copy of your recovery phrase and its extra passphrase if you set one. goodcryptoX can't recover them for you.
- Keep your computer locked when you step away, and run only software you trust. goodcryptoX signs for you, so you trust the copy you install. Its updater checks each build against a release signed with our release key.
- Trade a wallet from one copy of goodcryptoX at a time. Two copies with the same key can trade the same funds without knowing about each other. A copy restored from a backup can place the same bots' orders again.
- Nobody from goodcryptoX will ever ask you for a private key, a recovery phrase or an API secret.

## Questions

### Can someone take my funds through goodcryptoX?

Yes. A person who controls your computer while goodcryptoX can sign, or harmful software running under your login at that time, can take a wallet key you added and spend its funds. A person, device or agent with trading access can also place losing trades.

### Does the goodcryptoX team have my keys?

No. We keep no copy of your wallet keys or exchange API secrets. With **Sign in with Binance**, our sign-in service reads the new API key and secret briefly to send them encrypted to your computer. It keeps no copy.

### Can the goodcryptoX team move my funds?

Our servers have no key that can spend from your wallet. You trust the copy of goodcryptoX on your computer, including updates we publish, to use your key.

### What if my laptop is stolen?

If your computer's login protects the key store, the keys are as safe as your login password. If you set a key-store passphrase, that passphrase protects them. If the store opens with a local secret file, someone with both files can open it. Disk encryption such as FileVault or BitLocker helps protect the laptop's files if you turn it on before the laptop is lost.

If someone may have your wallet key, use a trusted device and move your funds to a new wallet with a new key or recovery phrase. If someone may have your recovery phrase, create the new wallet with a new recovery phrase. Revoke any exposed API keys at the exchange.

### Is it safe to add a wallet from my phone?

Yes, from a device you paired with **Can trade**. Through our relay, the page at my.goodcrypto.app comes from our server and handles the key or phrase you type before encrypting it. You can add the wallet on the computer running goodcryptoX.
