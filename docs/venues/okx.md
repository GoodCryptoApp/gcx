# Connect OKX

Trade spot on OKX in goodcryptoX, by hand or with the [DCA](../bots/dca.md) and [Grid](../bots/grid.md) bots. You can also trade the perpetuals and dated futures your account can trade, including coin-margined contracts. You can see your balances, positions and orders. Choose **OKX**, **OKX Europe** or **OKX US** to match where your account is registered.

## Connect your OKX account

**1.** On OKX, open the account menu (the person icon at the top right) and choose `API and connections`.

<figure><img src="../pictures/okx/01-account-menu.webp" alt="OKX's top bar, a box at the person icon" width="563"><figcaption></figcaption></figure>

<figure><img src="../pictures/okx/02-api-and-connections.webp" alt="OKX's account menu, a box at API and connections" width="257"><figcaption></figcaption></figure>

**2.** Press `Create API key`.

<figure><img src="../pictures/okx/03-create-api-key.webp" alt="OKX's API and connections page, a box at Create API key" width="563"><figcaption></figcaption></figure>

**3.** `API key name`: anything you will recognise, for example `gcx`. `Account`: your main account, or the sub-account you want goodcryptoX to trade on.

**4.** `Used for`: `API trading`.

**5.** `Permissions`: `Read` and `Trade`. Leave `Withdraw`, `Transfer` and the rest off: goodcryptoX never needs them. In some areas, OKX creates a key with Trade only on an account that holds at least 100 USD in total.

**6.** Under `Trade`, tick the markets you trade: `Spot & Margin`, `Perpetual`, and `Expiry` if you trade dated futures. Then press `Edit` next to `Crypto` and select `All`: OKX does not create the key until at least one is chosen, and a coin left out cannot be traded with this key.

<figure><img src="../pictures/okx/04-key-form.webp" alt="OKX's API key form, boxes at API trading, Trade, the Spot &amp; Margin, Perpetual and Expiry markets, and Edit next to Crypto" width="563"><figcaption></figcaption></figure>

**7.** `Trusted IP addresses`: if goodcryptoX runs somewhere with a fixed IP address, such as a server, turn this on and enter that address. If not, turn it off and accept OKX's warning. OKX deletes a trading key without IP addresses after 14 days unused; while goodcryptoX runs and reaches OKX, its own reads keep the key in use.

**8.** `Passphrase`: make one up and write it down. OKX does not show it again, and goodcryptoX asks for it together with the key.

**9.** Press `Create`. OKX takes you back to the list of your keys without showing the new key.

**10.** In the key's row, press the first of the three icons at the right (View): that is where you copy the API key and the secret key. The passphrase is not shown there or anywhere else: it is the one you typed in step 8.

<figure><img src="../pictures/okx/05-key-row-view.webp" alt="The right end of the key's row in OKX's list, a box at the first of its three icons" width="140"><figcaption></figcaption></figure>

**11.** In goodcryptoX, open **Settings › Accounts**, choose **OKX**, **OKX Europe** or **OKX US**, paste the API key, the secret and the passphrase, name the account and save it. The passphrase is kept with the key and secret, encrypted, on your computer.

If OKX refuses a key on the registration you chose during Add, goodcryptoX can connect the account under another OKX registration that accepts the key. **Replace API key** keeps the account on its existing registration.

These steps and pictures are from OKX's global site. On OKX Europe and OKX US, the markets you tick in step 6 and where you copy the secret in step 10 may look different.

## Account modes

goodcryptoX shows the account mode OKX reports. Change the account mode on OKX. On OKX US, the account's contract list shows which perpetuals or dated futures it can trade. If the contract list hasn't been read, availability is unknown.

| Account mode | What you can trade |
|---|---|
| Spot mode | Spot |
| Futures mode | Spot and the account's eligible futures markets, one-way or hedge, cross or isolated |
| Multi-currency margin | As Futures mode, with shared collateral; OKX opens no new isolated position |
| Portfolio margin | As Multi-currency margin, one-way only |

Select **Spot** or **Perps** in Trade. For stock perpetuals, open **Perps** and select **TradFi**. For tokenized stocks, open **Spot** and select **TradFi**.

A cross and an isolated position on the same contract are two positions in goodcryptoX, as on OKX: the form's **Cross** or **Isolated** picks which one an order goes to, and a bot keeps the one it started on. In hedge mode, Long and Short are separate positions on the same market. Pre-market dated futures trade in isolated margin on Futures mode.

Cross margin is shown in USD. Isolated margin and P&L use the contract’s settlement currency.

Every exit of a one-way position goes reduce-only, so it can never open a position the other way. On spot, an order always says which coin it is paid in, never another.

## Stops on OKX

On futures, OKX can hold stop-market and stop-limit orders, take-profits and stop-losses and trailing stops. A stop fires on the price you choose: last, mark or index; a trailing stop on the last price. OKX holds a stop-loss beside a take-profit as on every exchange.

On spot, OKX can hold stop-market and stop-limit orders on the last price; it holds the coins until the stop fires, so the form starts with goodcryptoX.

goodcryptoX holds the stop itself where OKX holds none for your account and market: in Portfolio margin, on pre-market futures, and on an isolated position in Multi-currency margin. If OKX cancels a stop it held, goodcryptoX sees it and tells you once. See [Where a stop runs](../trading/take-profit-stop-loss.md#where-a-stop-rests) for how to choose.

## Orders awaiting confirmation

If OKX's answer is missing, the order shows **Checking with OKX** while goodcryptoX finds out what happened. It shows **Unknown** only if goodcryptoX still could not find out, usually after two minutes. This includes stops held by OKX. goodcryptoX can send an order again once it confirms that OKX never placed it.

## Fees

OKX's trading fees apply to manual orders and both bots. goodcryptoX's fee on OKX is 0.03% of each trade it places, paid with [credits](../credits.md). Your first 10,000 USD of CEX volume is free.

## Good to know

* **Transfers** shows deposits and withdrawals from your connected OKX account. Agents can read them through [Transfers](../agents/api.md#transfers).
* When OKX ends an order, goodcryptoX shows OKX's own reason: cancelled by you, for margin, for a liquidation, as a post-only order that would have traded at once, for self-trade prevention, or by OKX.
* The [privacy policy](../legal/privacy.md) describes how keys are kept and which OKX services goodcryptoX contacts.
