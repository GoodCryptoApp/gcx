# Stock data

In goodcryptoX, the **Coin** tab on a token of a US-listed stock shows company figures from SEC EDGAR filings out of the box, with no API key. Add a free Finnhub key to see the stock's own last price, the token's premium against it, and the company's next earnings date.

## Finnhub

1. Open [finnhub.io](https://finnhub.io/register) and sign up for a free account.
2. Your API key is on your Finnhub Dashboard. Copy it.
3. In goodcryptoX, open **Settings › General › Stock data**, press **+ Add** beside **Finnhub**, paste the key and press **Save**.
4. Open **Coin** on a token of a US-listed stock: the stock's price shows, and the premium where the token's share basis is known.

Finnhub's free key is for your own personal, non-professional use, as its terms set out (a registered securities professional or a business needs Finnhub's written approval); its figures stay on your goodcryptoX, shown to you only; it covers US-listed stocks.

## Company figures

Without a key, goodcryptoX reads public SEC EDGAR filings for US-listed companies and computes:

- **Market cap**: the selected token's price per share multiplied by the company's common shares outstanding from its latest SEC filing.
- **P/E**: Market cap divided by the company's trailing 12-month net income (or `—` when trailing 12-month net income is zero or a loss).
- **Revenue (12M)**: trailing 12-month revenue as reported in the company's SEC filings, in its filed currency.
- **Dividend yield**: trailing 12-month cash dividends declared per share divided by the selected token's price per share.
- **Sector**: the company's SEC SIC industry description.

Market cap, P/E, and Dividend yield are shown only for single-class US filers reporting in US dollars with a known per-share token basis and no intervening split filing since the share count date. Multi-class US companies and foreign filers still show Revenue (12M) and Sector. ETFs and non-US stocks have no Company block.

## Stock price and premium

With your own Finnhub key saved under **Settings › General › Stock data**:

- **Stock price**: Finnhub's last price for the underlying US-listed stock (shown while the quote is no more than 4 days old).
- **Premium**: how far this token's price per share is above or below the stock's last price from Finnhub, where the token's share basis is known.
- **Next earnings**: the company's upcoming earnings date from Finnhub, when verified for that stock.

When you replace or remove your Finnhub key, every held Finnhub quote is cleared immediately.
