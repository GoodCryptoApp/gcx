# What is goodcryptoX 3.0

goodcryptoX 3.0 is goodcryptoX self-hosted: the trading app runs on your computer, a NAS at home or a server you rent, and you use it in a browser or on your phone. It trades on AsterDEX, Binance, Binance.US, Bybit, Bybit EU, Coinbase, Hyperliquid, Kraken, OKX and Solana, by hand and with DCA and Grid bots, and needs no servers of ours.

**[Download goodcryptoX for Mac](https://goodcrypto.app/download/mac?utm_source=docs&utm_medium=page&utm_campaign=first-release)** · [Windows](https://goodcrypto.app/download/windows?utm_source=docs&utm_medium=page&utm_campaign=first-release) · [Linux](https://goodcrypto.app/download/linux?utm_source=docs&utm_medium=page&utm_campaign=first-release) · or [set it up on a server](install/server.md), [on your own server](install/own-server.md) or [on a NAS](install/nas.md), and use it from any computer or your phone.

[Why we moved](#why-we-moved) · [What it is](#what-it-is) · [Supported exchanges](exchanges.md) · [Roadmap](#roadmap) · [How it works](#how-it-works) · [Secure and free to run](#secure-and-free-to-run) · [Set up on your Mac](install/mac.md) · [Set up on Windows](install/windows.md) · [Set up on Linux](install/linux.md) · [Set up on a NAS](install/nas.md) · [Set up on a server](install/server.md) · [Set up on your own server](install/own-server.md) · [Phone access](phone.md) · [Telegram alerts](telegram.md) · [AI agents and the API](#ai-agents-and-the-api) · [Moving](install/moving.md)

## Why we moved

goodcryptoX ran on our servers: the candles you saw came from our servers, your orders and bots lived there. That business model was not sustainable, and 2.0 was shut down. You asked us to bring it back, so we built goodcryptoX 3.0, a version you run yourself. It needs no servers of ours, so it is sustainable, and you do not depend on us: once installed, it works for you even if we disappeared tomorrow. We develop it AI-first.

## What it is

goodcryptoX 3.0 is goodcryptoX self-hosted: it runs on your machine, or on a server you rent, and it is yours to run. In the beta we started with Hyperliquid: manual trading and the DCA bot. The Grid bot joined in 3.1, and Binance in 3.2. In 3.3.0, you can also trade on [Solana](venues/solana.md) with a wallet, by hand or with DCA and Grid bots. 3.3.1 adds [Coinbase](venues/coinbase.md), [Binance.US](venues/binance-us.md) and the [Loyalty program](loyalty-program.md). 3.3.2 adds [AsterDEX](venues/asterdex.md), [Kraken](venues/kraken.md) and [OKX](venues/okx.md). See [Supported exchanges](exchanges.md).

What each version brings is in the release notes: Settings › General › Version history in the app, and [goodcryptoX's releases](https://github.com/GoodCryptoApp/gcx/releases).

This is goodcryptoX 3.0 beta: we fix what you find as it comes, and updates come often. Once installed, on your computer or on a server, it keeps itself up to date: new versions install by themselves, nothing for you to do. Support is where it always was: [t.me/goodcrypto](https://t.me/goodcrypto).

## Roadmap

We want to bring back everything we built in 2.0, and much more: with AI-accelerated development, the features that sat on the roadmap for years. The roadmap is public: [goodcrypto.app/roadmap](https://goodcrypto.app/roadmap?utm_source=docs&utm_medium=page&utm_campaign=roadmap-3-0). You vote by burning $GOOD: upvote or downvote the ideas on the board, or add your own, and we shape our work by it.

## How it works

goodcryptoX trades only while it runs, so once an order or a bot is in, you want it running day and night. Where it runs is up to you, and you can change your mind at any time.

The easy way to start is your Mac: install it, connect an account, see it work. A desktop Mac that is rarely off, with a reboot now and then, can be goodcryptoX's home for good. A laptop that travels and sleeps is a place to start, not to stay: while the computer is off or asleep, goodcryptoX is off too, and your bots go blind. Orders resting on the exchange still fill. A short break is fine: when the computer is back, goodcryptoX reads every position, order and fill and catches up.

When you are ready, move it to a [NAS at home](install/nas.md) or a [rented server](install/server.md): one file, a few minutes, accounts and bots included ([Moving goodcryptoX](install/moving.md)). Or start there: any computer sets up a server or a NAS, Windows and Linux included, and so does your phone alone. goodcryptoX also runs on [Windows](install/windows.md) and [Linux](install/linux.md).

Wherever it runs, you use it in a browser, and its notifications reach you in Telegram. On your Mac, click the icon. On a server, open the first link once, then my.goodcrypto.app ([more](install/server.md#sign-in)).

## Secure and free to run

There’s no subscription. The goodcryptoX trading fee is 0.03% on AsterDEX, Binance, Binance.US, Bybit, Bybit EU, Coinbase, Hyperliquid, Kraken and OKX in addition to the exchange’s fees. Hyperliquid takes it from trades (from sells on spot); AsterDEX takes it from [eligible trades](venues/asterdex.md#builder-fees). On Binance, Binance.US, Bybit, Bybit EU, Coinbase, Kraken and OKX you pay with [credits](credits.md) after your first 10,000 USD of volume. [Solana swaps](venues/solana.md#our-fee) have their own swap fee and pay network fees in SOL. See the [terms of service](legal/terms.md).

Your keys stay on your machine. They trade; goodcryptoX never withdraws.

## Set up on your Mac

Steps for your Mac: [Set up on your Mac](install/mac.md).

## Set up on Windows

Steps for Windows: [Set up on Windows](install/windows.md).

## Set up on Linux

Steps for Linux: [Set up on Linux](install/linux.md).

## Set up on a NAS

Steps for a NAS at home: [Set up on a NAS](install/nas.md).

## Set up on a server

Steps for a rented server: [Set up on a server](install/server.md).

## Set up on your own server

Steps for a Linux computer at home or a server you already have: [Set up on your own server](install/own-server.md).

## Phone access

Wherever it runs, your phone sees and does everything: pair it once in Settings › General › Devices (with trading or read-only access), then open my.goodcrypto.app ([Phone access](phone.md)).

## Telegram alerts

Alerts reach you in your own Telegram bot, with buttons to act on them ([Telegram alerts](telegram.md)).

## AI agents and the API

Give an AI agent or your own program a key in Settings › MCP & API. **Read** sees your orders, positions and bots; **Propose** also proposes orders and bots for you to launch; **Trade** places orders and runs its own bots within the accounts, markets and limits you set. A key never withdraws or moves funds, and you can suspend or revoke it at any time ([AI agents](agents/README.md), [API](agents/api.md)).

## Questions

### Is goodcryptoX free?

You can run goodcryptoX without a subscription. Trading charges depend on where you trade. See [Secure and free to run](#secure-and-free-to-run).

### Is goodcryptoX 3.0 self-hosted?

Yes: it runs on your machine, or on a server you rent, and needs no servers of ours. Once installed, it works for you even if we disappeared tomorrow.

### Which exchanges does goodcryptoX support?

AsterDEX, Binance, Binance.US, Bybit, Bybit EU, Coinbase, Hyperliquid, Kraken and OKX. You can also trade on Solana with a wallet. See [Supported exchanges](exchanges.md) for markets and account types.

### Does goodcryptoX hold my funds or keys?

No. Your keys stay on your machine, and goodcryptoX never withdraws.

### What changed from goodcryptoX 2.0?

goodcryptoX 2.0 ran on our servers and was shut down; 3.0 is a version you run yourself, with no servers of ours. Manual trading and the DCA bot do everything 2.0's did, and more, and the Grid bot joined in 3.1.
