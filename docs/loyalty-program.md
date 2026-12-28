# Loyalty program

Earn lifetime fee discounts as you trade with goodcryptoX. Open the robot at the top right of any page to see your rank, gcx fee discount, volume traded, Ultimate NFT status and Trading credits.

## Volume traded

CEXs and Perp DEXs count 1× toward your lifetime level; AMM DEXs count 10×. For example, 50,000 USD on a CEX plus 5,000 USD on an AMM DEX earns 100,000 points. The volume tile shows actual dollars traded, before the 10× weighting.

Only eligible volume earns the trading-volume discount: trades where a gcx trading fee was charged. Where eligible volume differs from total volume, the drawer shows a muted checkmark and the eligible amount below the total. Missing volume buckets show zero. Both tiles start closed. Select a tile to see its breakdown. Once the snapshot has loaded, counted volume and progress stay visible while earlier trades are still being counted.

## Points and levels

A dollar of eligible exchange or Hyperliquid volume earns one point. A dollar swapped on Solana earns ten points. goodcryptoX's server counts paid trades and swaps from verified fee receipts. The level goodcryptoX's server answers is the one your goodcryptoX uses.

| Level | Points | Off goodcryptoX's fee |
|---|---|---|
| Explorer | 100,000 | 10% |
| Trader | 500,000 | 20% |
| Ape | 1,000,000 | 30% |
| Degen | 5,000,000 | 40% |
| Trencher | 10,000,000 | 50% |
| Whale | 50,000,000 | 60% |
| Legend | 100,000,000 | 75% |

A level is yours for good: it never goes down. Its discount applies from your next order after you reach it, and goodcryptoX sends you one message: "Congrats, you reached Ape: 30% off our fee from your next order." Your robot's eyes change colour with each level; an active Ultimate NFT gives it a golden head. The rank and discount follow goodcryptoX's server answer.

## Fee discounts

Discounts apply sequentially, to the fee remaining after the previous discount:

`total discount = 1 - (1 - volume discount) × (1 - NFT discount) × (1 - referral discount)`

With Ape (30%), an Ultimate NFT (50%) and a referral discount (10%), you pay 0.7 × 0.5 × 0.9 = 31.5% of the original fee: a total discount of 68.5%. Two 50% discounts reduce a 1% fee to 0.25%. Referral appears in the breakdown only when its discount is above zero. The volume bar shows progress to the next rank; Legend shows 75%.

## Ultimate NFT

An Ultimate NFT halves your trading fees on top of your volume discount. It is resellable anytime on [OpenSea](https://opensea.io/assets/ethereum/0xa216e6bc6b446133513314314fa0b2f81bc2d6a9/1).

### Already own an Ultimate NFT

Hold it in any Ethereum wallet you control, or move it there. Open the robot, press **Connect wallet**, connect that wallet and sign the text goodcryptoX shows. This EIP-191 signature proves the wallet is yours; it is not a transaction and moves no funds.

goodcryptoX sends a Telegram message and a Notice when the NFT leaves the wallet or its benefit moves to another goodcryptoX. When the wallet no longer holds the NFT or it is linked elsewhere, your fee returns to your level discount (and any referral discount still applies). To keep it after moving to another wallet you control, reconnect the new wallet. One NFT counts for one installation at a time; linking it to another installation moves the benefit there, at most once every 48 hours. A successful link refreshes the runtime's fee terms before returning, so your next order can use the updated discount.

### Don't own an Ultimate NFT

Press **Buy on OpenSea ↗**, buy into any Ethereum wallet you control, then return to the drawer and **Connect wallet** to connect and sign.

### Ultimate NFT in the old GoodCrypto app <a href="#ultimate-nft-in-the-old-goodcrypto-app" id="ultimate-nft-in-the-old-goodcrypto-app"></a>

If you left your Ultimate NFT in your old GoodCrypto app wallet, open **Loyalty program → Connect wallet**. Connect the Ethereum wallet you originally used to send the NFT into the old app - usually the wallet you bought it with - and sign the free verification message. If you're unsure which wallet you used, check your wallet's Ethereum history. As long as the NFT remains in that old app wallet, your 50% fee discount activates automatically.

If you don't know that wallet or have lost access to it, email [support@goodcrypto.app](mailto:support@goodcrypto.app) from the email address of your old GoodCrypto account. Include your 16-character **goodcryptoX ID**, found in **Settings → General → Trading credits**.

Manual links are granted only after verifying the email from the original GoodCrypto account. GoodCrypto support will never ask for your seed phrase, private keys, or any transfer or payment.

## Trading credits

Trading credits are prepaid credits for exchanges where fees aren't taken per trade - spend as you go. The drawer's unified Trading credits card shows **Volume left** and **Credits balance**. **Volume left** adjusts automatically with your Loyalty level and Ultimate NFT discounts, using your effective fee rate. Press **Add credits** to go straight to Settings › General › Trading credits. See [Trading credits](credits.md) for payment instructions.

## USD 1,000 a month <a href="#usd-1000-a-month" id="usd-1000-a-month"></a>

The **Monthly fee cap** strip below Trading credits shows the applied fees against the monthly ceiling, with a thin progress bar. Unknown figures show a spinner. Once the cap is reached, the strip and a green pill in **gcx fee discount** show when fees resume: for December, “Free until Jan 1”. The reset follows the UTC calendar month in the loyalty answer.

The USD 1,000 monthly cap covers goodcryptoX's fees in credits, Solana swap fees, and Hyperliquid and AsterDEX builder fees. goodcryptoX can also count recent local swap and builder fees while server verification catches up. Once the cap is reached, goodcryptoX can waive new Solana and builder fees for the rest of the UTC month. The server applies the cap to fees charged in credits. An order or a swap already signed can still pay its fee after the month reaches USD 1,000. From the first of the next month the fee is back.

## For agents

`GET /api/v1/loyalty`, the `loyalty` tool, returns the level, the points, whether the server is still counting your earlier trades, the referral code's discount and the effective local or partner discount used for pricing, the linked NFT and this month's fees toward USD 1,000. It answers 404 while the program is unavailable: switched off at goodcryptoX's server. Right after goodcryptoX starts, `lastKnown: true` means these are the last figures it had; the fresh ones follow by themselves. The answer also includes verified lifetime eligible volume in USD (`volume`), the sum of exchange/perp volume (`trade`) and swap volume (`swap`), and `volumes: { cex, perpDex, ammDex }` as USD decimal strings. Volume has no points multiplier: USD 5 swapped is volume 5 and 50 points; points equal CEX plus Perp DEX volume plus ten times AMM DEX volume. Older servers may omit `volume` or `volumes`. Historical swaps remain pending while receipt verification retries an archive reader; no referral join is needed. The answer's shape is [loyalty.schema.json](reference/schemas/loyalty.schema.json).

Eligible centralized exchange volume comes from credits fees paid to goodcryptoX; free starter fills earn no points. A fee left unpaid by a negative credits balance can earn points once the debt is paid. Eligible Hyperliquid volume comes from our builder's official daily fee records matched to your signed orders, including installations without a referral code. Historical and new paid trades count once at the fee rate in force when they occurred.

## Questions

### How do I earn loyalty points?

Eligible paid CEX and Perp DEX trades earn one point per USD; AMM DEX swaps earn ten. Free starter trades earn no points.

### Does my loyalty level expire?

No. Your level lasts for good, and its discount applies from your next order after you reach it.

### Can I claim an Ultimate NFT from the old app?

Yes. Press **Connect wallet** with the wallet that originally deposited it. If the claim cannot be resolved, contact support with your goodcryptoX ID.

### Why did my Volume left change?

It uses your effective fee rate. A Loyalty or Ultimate NFT discount lets the same credits pay for more trading volume.
