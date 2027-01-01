# The Dashboard

Total balance and its change over the selected period share the balance header. Positions, Orders and Bots shortcuts sit at its bottom. Collapsed setup moves beside the page title. A coin list still waiting for balances keeps its loading state; it does not announce no coins. Worth a look explains what changed, with the money figure ahead of its percentage. Approve opens the existing wallet flow for that account and keeps any retry on the row.

The Dashboard is the first page of the panel: what you hold, what changed since your last visit, and what needs your attention, on one screen. It is made of blocks; each one fills in as its data arrives from your runtime. With no connected account, the summary and Worth a look answer empty rather than failing to read; your remembered visit remains kept when the last account is removed.

With no account, every block stays: setup, the zero Total and its change, both empty grey rings, the Positions / Orders / Bots shortcuts, Since you were last here, Worth a look and Needs your attention. The change's percentage is a dash because there is no value to count it from. The grey loading shapes appear only while a read is pending.

Expanded setup stays at the top at every width; collapsed setup sits beside the page title. The change over the period shares the balance header with Total balance. Since you were last here shares the top section on a wide screen. Worth a look is left of Needs your attention; on narrow screens attention follows underneath. Opening either pie’s list puts it directly under those charts.

## What your goodcryptoX shows today

On your goodcryptoX today:

- **Total balance** values every coin on connected exchange accounts at its last spot trade against USDC, with USDC at 1. It includes **HYPE (staked)** and what you put into vaults you do not lead. Each coin shows what you hold of it. Total balance and each account also include the unrealized PnL of your open positions, which you see on Positions. Vault shares still arrive as equity without that breakdown, so their part of Total can move with open-position value. Money you put into someone else’s vault is USDC of that account: in its Total, never in what is available, and the Total balance’s tooltip says how much of it sits in vaults. A vault you lead is never part of your account, added or not (not in its USDC, its Total or any line of it); add it as an account and it counts on its own row, showing your share as its balance, like a sub-account. A vault you have not added appears nowhere as a vault. Staked HYPE is its own entry, **Staked HYPE**, in the By coin ring and list and on the account’s page: valued at HYPE’s price, never available, not inside HYPE. A coin without a price has a dash and is named in the total’s tooltip; a coin with no price yet counts as zero in the total, which waits only for the first holdings read. Failed staking or vault reads grey the figures.
- On a phone an account's page shows Spot over Futures (Perps on a perp DEX) in one column, then the value in your base currency (no Total column), and a coin's page Total over Available in one column, then the value in your base currency; wider screens keep a column for each.
- **Tap Total balance** to hide your balances for a screenshot; tap it again to show them. A dot for each character then stands in for the total, the change beside it, the open PnL on the Positions shortcut, the amounts in the portfolio lists and, on Trade, Available and the forms' available lines (a tap on Available does the same); the dots take the figure's place and carry no green or red; names and the lists' percentages stay. Each browser keeps its own choice.
- Every change in the lists comes from goodcryptoX's own daily record of your balances, the same for every exchange. The figure beside Total balance is the chart's own change over the period you pick, as in goodcryptoX; the period pills switch it, the chart and the lists' changes.
- A coin on a futures account used to show the exchange's figure, which moved with your open positions; it now shows what you hold. Its change for a period that began before the update reads **since** the update's date, and its chart begins there. Every other coin keeps its whole history, and the Total, the accounts and their charts do not change.
- When the Dashboard opens, the Total and the pie charts load until all your accounts have answered, then appear together; after that only the figures move. An account whose read fails stands at its last recorded figures, marked with their time. An account never read yet shows the loading shape, and its Settings card always does until its own read comes. The Total, the pie charts and the chart are never drawn for only some of your accounts: while one has not answered they load, then say **Not read yet** until it does or you leave it out of the portfolio. Your other accounts stay open in **All accounts** meanwhile. An account you connect or put back into the portfolio while the Dashboard is open joins them once its balance, its vaults and its prices are in; until then the Total, the pie charts and the chart stay as they were. A coin that still has no price after 30 seconds joins as **No price**. If an optional wallet or token list couldn’t be read, the account can join without it once 20 minutes have passed since that read first failed. An account you leave out goes from the Total, the pie charts and the chart at the same moment. A card says it could not be read only after a failed read or the wait for data expires, rather than showing a number. An account whose mode Hyperliquid reports as never set is counted as a standard account (spot plus the perp account), the way Hyperliquid treats it.
- **PnL** is your realised profit and loss in your base currency over your counted accounts: closed trades after their fees, and funding, which goodcryptoX records itself. The period's amount is in the tooltip of the change beside Total balance; the amount since your last visit is in the summary heading, without account-read counts or explanatory sentences underneath; the percentage’s own small ring shows its pending read.
- **Since you were last here** counts from the last real absence of at least 30 minutes, across panels. It summarizes events and opens their places on Trade. With nothing to report it says **Nothing new**.
- **Worth a look** shows the open positions, running bots and manual orders you would step in on, each with its reason in words; the old Positions/Bots previews and four bot filters are gone.

## How figures update

Total, both rings and their account and coin lists share one shown snapshot. While the Dashboard is visible they refresh on the minute from frames already received. A frame may refresh them earlier when equity has moved at least 0.5% **and** 1 USD from the shown Total, or when a coin's amount, as the list writes it, has changed; comparisons run at most once a second. An order placed by you is not a separate trigger. First reads, returning to the page, membership changes and read-state changes appear immediately. Hiding the page stops its minute timer.

The realised PnL arrives in the Dashboard’s existing five-second pulse and shows immediately; no thirty-second PnL retry poll is needed. The **Positions** shortcut shows counted accounts’ live unrealised PnL (each position’s figure as the venue serves it, USDC and a dex’s collateral token at 1; a vault you lead is not counted: its positions are the vault’s, not your share) beside its word, at the word's size, grey until its sign colours it. Positions, Orders and Bots stay three equal cells; where the figure does not fit beside the word it goes under it. With no open position in a counted account it shows no figure, just the word; open positions that add up to zero read 0 USD. The figure alone has a tooltip: "Unrealized PnL of your open positions", without repeating the amount; opening the shortcut goes to the Positions list. Total’s tooltip says your open positions’ unrealized PnL once. Order-form Available, Settings account cards and Trade prices keep their existing cadence.

Solana wallets you include count towards your Portfolio and realised PnL, even while their signing key is locked. If you add the same wallet twice, both records count. Swaps use the amounts you paid and received and your average purchase cost. Wallet-paid costs reduce your PnL once. Fees already taken from the coins you receive are not deducted again. Costs paid by a sponsor do not reduce your PnL. Returned rent, deposits and withdrawals do not count as profit or loss.

**History incomplete** shows when some purchase prices, costs or transfers are missing, so part of your result isn't counted. History starts when you add the wallet. Trades and transfers made elsewhere may be missing. If goodcryptoX was off when you swapped and you didn't pay in USDC or USDT, it can't know what you paid. Selling that coin adds nothing to your PnL. Your balances come from the chain. An unknown purchase cost does not turn a sale into pure profit. Where a period has no starting balance, its change stays zero until a daily record is available. Daily records already kept remain through updates and restarts. Wallets are left out of the percentage; other accounts with a measurable return still count.

## Needs your attention

Rows appear once here, red before yellow and oldest first within each colour. The block is on the Dashboard only while something needs you: it appears under Total balance the moment a row does, and goes when none is left. A row is two lines, as Worth a look's are: what it is about (the market, the order's kind or the bot, and the account), then what happened, grey. Hover the row for the whole sentence and since when; press it to open the order or the bot. Every row has a small **×** at its end, the same one Worth a look has, which hides it. A hidden row stays hidden on every device and after a restart; what caused it stays, and the row shows again when it happens again: for a key, the builder fee, keep-alive or credits, that is a renewed key, a later stage, a new deadline or a payment. With 30 days or less left, an expiring key has one red row per shared credential, naming the main account. **Replace API wallet** or **Replace API key**, matching the account’s signing wallet or key, opens that credential’s Settings card and starts its replacement flow. The row stays through expiry and clears when the replacement’s verified deadline is outside the window. Sub-accounts and vaults sharing the same key do not repeat it. A failed refresh keeps the last verified row; before the first fact, no expiry row appears.

On a Solana wallet, expand **Hidden** to open [Reclaim SOL](solana-wallets.md#reclaim-sol) when the wallet has accounts or rewards to reclaim, coins to inspect, or results to see.

Simple answers such as Retry, Close position and Stop bot act here through the existing Trade commands. Complex position repairs share **Repair**, which opens the bot’s Needs you block with its figures and choices. A manual order in repair has Retry and Cancel. A bot ended by liquidation, ADL, error or dust offers Relaunch, and Close position while it still holds one. Relaunch previews the copied strategy using the current account leverage before asking; it does not copy a past start or end time. Replace opens that account’s Settings card and starts the existing renewal flow. Builder-fee approval opens and focuses that account’s existing action in Settings. Allowance, maintenance and an unclosed rest use their existing runtime row and its Open and × controls.

**An agent's proposal waits for you** shows one row for each order or bot that a Propose or Trade key prepared, yellow, oldest first: the key's name, what it proposes and on which account ("Morning report proposes Buy 0.5 ETH · Main") and since when. **Open** brings you to the Trade page's **Proposals** tab with the proposal in its form, on its account; **Discard** ends it. A proposal for an account that is not open here says so and has **Discard** only. It has no **×**: the row goes when you launch or discard the proposal, from the form or from here.

**Still checking the orders in {account}…** is a yellow row for an account goodcryptoX could not fully check when it got the account ready. goodcryptoX reads that account's orders again by itself until it knows every one, and the row goes away by itself the moment it does. When several accounts are being checked they share one row: "Still checking the orders in Main and 2 more…". **Open** takes you to the first account's open orders in Trade; the × hides the row for every account in it. If an account's orders are still not known after 10 minutes, goodcryptoX sends one alert and keeps checking.

An account that is slow to get ready shows **Waiting for {exchange} to answer** instead, until it is ready. When goodcryptoX already knows what holds the account, such as an API wallet that is no longer approved, you see that reason instead.

The same words appear on the account's row in the account selector, on its card in Settings › Accounts, and under the buttons of the order form and the bot forms. While an account gets ready, those places say **Starting** (the forms say "{account} is starting"). An order or a bot you send then is not placed. You see the reason when goodcryptoX knows it, otherwise **Not sent. Try again**.

**Another copy of goodcryptoX trades on this account** shows while orders placed by another copy of this same goodcryptoX are on that account: the move's file brought into two machines, or back here as well, or a backup put back, each copy placing its bots' orders. Open shows them in Trade's open orders, as orders placed elsewhere; nothing is held or cancelled. Keep one copy. On the other machine, export it again (that copy then stops trading) or remove the account there; removing a main account also revokes its API wallet, which stops this copy too until you approve a new one here, and revoking the API wallet on the exchange does the same for both. The orders that copy left on the exchange stay in Trade's open orders as placed elsewhere: cancel them there. The row leaves by itself once the account's open orders hold none of them, and Telegram tells you once when it appears.

## Notices

What needs your attention is a few lines under the page's title, one block, each with its button where there is something to press; a line goes as soon as it is no longer true.

- **What keeps goodcryptoX from trading**, for example exchange maintenance. The Trade page keeps this line and the one below.
- **Hyperliquid's request allowance is used up** (the Trade page only; the Dashboard has its row in Needs your attention): how many actions wait and, once Hyperliquid has said it, how much was used.
- Wallet expiry and builder-fee approval appear in **Needs your attention** on the Dashboard; elsewhere their existing notices remain.
- **A new version is available**: **Update** installs it, **What's new** opens the version history.

With more than one account connected, each wallet and fee line names its account.

goodcryptoX 2.0 showed these as small messages at the bottom right; goodcryptoX puts them on the Dashboard, because that is the page you look at. The message that the connection to goodcryptoX is lost stays at the bottom right. On a Mac there is no status light in the page: the goodcryptoX icon in the menu bar is the status.

## Your base currency

Every figure the Dashboard shows in dollars is shown in your **base currency**: US dollar until you choose another in **Settings › General › Base currency** (one of 45 currencies). The code follows the figure ("11,250 EUR"). It covers the Total balance and each account's value, the By coin value column, the PnL and the amount since your last visit, the open PnL beside Positions, and the sums across your bots and orders in the summary. A figure is converted at today's exchange rate, not at the rate of the day it was earned; the percentages do not change, since one rate scales a profit and its base alike.

- The rate is read only when something needs it, at most every 12 hours (a coin's price every minute); the Total's tooltip names the day it is of. If goodcryptoX cannot read a new rate it keeps the last one and tells you the day: nothing goes blank.
- A trade stays in its own currency: a price, a size, a bot's own figures and the value cell of a position keep the coin and the quote of the market. The equivalent beside them ("≈ 1,530 EUR") is the base currency's.
- A coin with no price known stays in its own name. It is never written under a base currency it was not converted to.
- With Bitcoin or Ethereum as the base, figures are read as a coin balance is, at the coin's price from your exchange.
- The exchange balance on an account’s card uses your base currency.

## Your portfolio

**Total balance** is valued in your base currency. It counts the coins you hold and the unrealized PnL of your open positions, once. Dust and staking are included. Coin holdings and vault shares are valued at current prices, so their value can still move. Vault shares have no separate unrealised-PnL breakdown.

Money in columns uses the old app’s smart rule: k/M/B above 21,000, no cents from 100, more precision for smaller amounts. A rounded figure in a list carries no tooltip repeating it with cents. Money in sentences keeps full figures and cents. A gain reads 5.26% or 337.01. A loss keeps its minus. A coin amount is shown to five significant digits, so a HYPE balance of 9.9965 reads 9.9965; the USDC amount follows the money-column rule.

Beside Total's figure, behind a thin line, is how much your portfolio changed over the selected period, as a smaller figure under the period's name (**24 hours**, **Week**, **Month**, **YTD**, **Year** … **All**), green or red by sign: the chart's own change, from its first point to now, the same as the line under it, as goodcryptoX's head was. It counts everything the Total counts, so money you put in or took out moves it, as it moves the chart. The percentage comes first; click it for the amount, which carries no unit, as goodcryptoX's change did; the choice is remembered in this browser. The pill at the right switches the period of the chart, this figure and the lists' changes. The total and both rings stay on the current snapshot. The figure's tooltip says since when, where the record is shorter than the period, and the period's closed trades and funding (your realized PnL), with the accounts that are not in it. The Total, the chart and this figure count the same accounts: every account with a balance, one goodcryptoX cannot read right now at its last known value, so the line always ends at the Total; the Total's tooltip says how many accounts goodcryptoX has not read yet. Total’s tooltip says what the total is (everything you hold, with unrealized PnL counted in), then the exact figure and the unrealized PnL. An account's own value has the same tooltip.

The two rings show where your money is:

- **By account**: each account is its own slice, sub-accounts and vaults included.
- **By coin**: each coin summed across your accounts.

The three largest are shown by name, and everything else together as **Others**. Each ring is one button: click anywhere on it, a slice, the middle or the names, to open its list in the rings' place, inside the same block (**All accounts** for the left ring, **By coin** for the right). The arrow at the top of the block goes back one step; from a list it brings the rings back.

### Your portfolio over time

The chart under Total balance shows what your portfolio was worth over the period you pick. goodcryptoX records it on this computer every five minutes while an account is connected, from the day you updated to the version that records it; nothing before that is shown.

- **24h**, **Week**, **Month** and **All** are always there.
- **YTD**, **1Y**, **2Y**, **5Y** and **10Y** appear once your history goes back further than them. YTD appears on 1 January if your history started last year; 1Y once you have a year of history and a few minutes more. Before that they would show the same chart as All.
- A period you picked that is not there any more shows All.
- The pills stay on one row. Where the full names do not fit, the ones you have not picked shrink to **D**, **W**, **M** and **All** and the one you picked shows in full.
- The change beside Total balance and the changes in the account and coin lists follow the same picker.
- Pick another period and the chart clears and shows it's loading until the new one is drawn whole; a period you already looked at during this visit comes back at once. If the chart can't be loaded it says **Not read yet**, and goodcryptoX tries again by itself.

Each chart has about 170 points on a computer and half that on a phone: a point every 10 minutes for 24h, every hour for Week, every 4 hours for Month, every 2 days for 1Y, and 4, 10 and 20 days for 2Y, 5Y and 10Y. YTD and All run from their start to now with as many points as your history has kept for that stretch. If your history is shorter than the period, the line covers the part you have.

goodcryptoX keeps every five-minute point for 25 hours, then one an hour for 8 days, one every 4 hours for 32 days, and one a day for good.

Hover or drag along the chart to see the value at that moment and the three largest coins you held then. Where goodcryptoX was off, the line is filled in afterwards from the exchange's records and prices as far as they go, and anything they don't date shows up as a step when goodcryptoX is back; where it could not read an account, the chart uses that account's last full reading at that moment's prices. On **PnL**, money that came in or went out is kept out of the figure for a few minutes while goodcryptoX records it; if recording takes longer, it shows as a gain or a loss until goodcryptoX records it, and from then the line is right. Money that was in an account all along and is read for the first time, or that moves between parts of one account while one of them could not be read, is never PnL: the Balance line moves, the PnL line does not, and the amount counts with **Deposits and withdrawals**.

The chart is in your base currency, each moment at its own rate: a currency such as the euro at that day's rate (a weekend or a holiday keeps the last rate before it), and Bitcoin, Ethereum and Solana at their price then. So if the euro falls 1% against the dollar in a week, a portfolio that kept its dollar value rises 1% on a chart in euros. The first time you pick a currency, the chart can take a few seconds to load.

Beside **Total balance**, the period’s change runs from the first value drawn on the chart to your live Total. It includes deposits and withdrawals. Click the change to switch between the percentage and the amount in your base currency. The tooltip shows the start date when your history covers less than the selected period.

When goodcryptoX was off, the chart can fill in points if the account's balances, positions, fills and prices support them, with funding where needed. A deposit or withdrawal during that period leaves the gap as it was.

Use **Balance | PnL** beside the chart to switch between two views:

- **Balance** shows what your accounts are worth over time, with deposits and withdrawals included.
- **PnL** shows what your trading made over the selected period, with deposits and withdrawals left out. Its heading reads the period's PnL (for example **24h PnL** or **1M PnL**), and hovering along the chart shows the PnL at each point.

Hover the period change or PnL figure to see **Closed trades and funding**, **Open positions, coin prices and the rest**, and **Deposits and withdrawals** for the selected period. Without a separate closed-trade record, hovering the **Balance** change shows **PnL** and **Deposits and withdrawals**, and hovering **PnL** shows **Deposits and withdrawals**.

### An account's and a coin's chart

The chart at the top of the block always shows what the list under it adds up to.

1. With the rings, and in **All accounts** and **By coin**, it is your whole portfolio.
2. Click an account: the chart becomes that account's, headed **Total {account} balance**, with its value and its change for the period beside it, and its coins are listed under it.
3. Click one of its coins: the chart becomes that coin on that account, headed **{coin} balance on {account}**, with how much of the coin you hold under the value.
4. From **By coin**, click a coin: the chart is that coin across your accounts, headed **Total {coin} balance**, with the accounts that hold it under it. Click an account there to see the coin on that account.

The periods and the hover are the same on every chart, and picking a period here changes it everywhere on the Dashboard. On a coin's chart the hover also shows how much of the coin you held, except where the coins it adds up are not one for one (their prices per coin more than twice apart), as in **By coin**; across accounts it names the accounts that held the most. **Under 1 USD** means the account was read at that moment and the coin was worth less than one dollar, had no price or was not held; the line is drawn at zero there. An account you left out of your total still has its own chart, and its coins open on it. A coin's chart groups holdings as **By coin** does. If an exchange reuses a ticker for a different coin, each coin has its own history.

Click the value or the change to switch, as on the total: the value hides your balances, the change switches between the percentage and the amount. Both the whole portfolio and an individual account's chart show the **Balance | PnL** switch once the history has loaded; a coin's chart stays on Balance. Every head reads the same way: a change of zero shows as 0; where the PnL of the Total or an account is not known yet, the period's name shows with a dash; the percentage or the amount you chose holds on every head.

### The lists

- **All accounts**: every account with its value and its change for the period. A sub-account or a vault is shown under its main account; a vault you lead counts your own share of it, never your followers' money. Up to two coin icons show what the account holds most, then "+N" for the rest. Every account is listed. The total is the Total balance at the top of the block, the figure above the chart.
- **One account** (click it): each coin with **Spot** (total and what is available, not held by open orders) and **Futures** (**Perps** on a perp DEX), and **Total**. Each of Spot and Futures shows the total with the available under it in grey, and beside each of the Spot and Futures names, small and grey, **Total** over **Available** says which is which. A figure the venue did not give is a dash in both parts of its cell; a zero is always written 0, and a total of 0 has an available of 0. A coin you never held has no row. **Total** is what you hold of the coin in this account; the unrealized PnL of open positions is not in it. The last column is the coin's value in your base currency, with its change for the period in small type under it; a coin with no price shows a dash, with the tooltip **No price**. The account's total is the figure at the top of the block, with its change for the period beside it, the same figures as its row in All accounts: its coins that have a price plus the unrealized PnL of its open positions; hover it to see whether some have none. A Solana wallet's coins have **Spot**, **Total** and the value, with no **Futures** or **Perps** column. Click a coin to see its chart on this account.
- **By coin**: each coin with the amount you hold and what is available, its value, and its change for the period. The total is the Total balance at the top of the block, which also counts the unrealized PnL of your open positions.
- **One coin** (click it): every account that holds it, each with its own change. The coin's amount and value are at the top of the block. Click an account to see the coin's chart on it.

**Changes.** goodcryptoX records each account's balances once a day, each coin's amount and its value, the first time the Dashboard shows them that day. A change is the value now against that record at the period's start: 24 hours, 7 days or 30 days ago, 1 January for YTD, this date 1, 2, 5 or 10 years ago for the years, or the first day recorded for All. Until the record reaches back that far, the change counts from its first day, and its tooltip says since when; so does a 24-hour change whose record is not from about this time yesterday. A coin you sold or moved since shows as a zero row with its change. A coin you did not hold when the period began has no percentage.

Coins with zero holdings now and in the record are omitted, including from Hidden. The arrow at the top left of a list goes back one step.

### Hidden coins

At the end of each list, **Hidden (n)** with its arrow collects the coins your total does not count; click it to open or close the list, and the choice is remembered in this browser. On an account whose rows have no **⋯**, Hidden collects coins worth less than 1 USD and coins with no price, and they still count in your Total; there **Show dust** and **Hide dust** open and close it. When every coin of a list is hidden, it opens by itself. A hidden coin is still in your account; it is out of the Total balance, the rings, the account's value, its change and a bot's share of the account.

- **Dust**: a coin worth less than 0.10 USD. Its value is shown.
- **Hidden by you**: a coin you hid. Its value is shown.
- **Low liquidity** (a wallet that anyone can send coins to, such as a Solana wallet): a coin with too little money in its market to sell at its price. Its value is a dash.
- **Frozen** (the same wallets): a coin its issuer froze in this wallet, so it can't be sold. Its value is a dash.
- A coin still being checked shows a dash until it is; one with no price shows **No price**.

Where a coin's row has **⋯** at its right end, **Hide** puts it under Hidden, **Show** brings a hidden coin back to its place in the list by value (its value is a dash until it is known). The Total changes at once. A coin's view, opened from By coin, lists each account that holds it with its own **⋯**: you can hide a coin on one wallet and keep it on another, and By coin counts only where it is shown; a coin hidden everywhere is under By coin's Hidden. A debt (a negative balance) is always counted and has no Hide. On a read-only device the menu is off. If a change does not go through, **Not changed. Try again** stands under the row.

## PnL

Once a real account is connected, the selected period's realised PnL is one line of the tooltip of the change beside Total balance: **Closed trades and funding**, with its amount in your base currency. The since-visit amount remains in the summary heading.

Your PnL counts what is closed: each trade's closed profit or loss after its fees, and funding paid or received, on accounts whose history goodcryptoX can read, bots and orders placed elsewhere included, in your base currency (dollar stablecoins such as USDC and USDT count one to one). An open position's move is not in the amount until it closes; Worth a look shows it. Solana swaps count towards realised PnL. Hyperliquid and Binance spot trades, and Bybit accounts, are not counted yet. goodcryptoX keeps this record itself from the moment you connect an account. It counts that account's trades and funding from then on, including those made elsewhere and those made while goodcryptoX was off, which it reads from the exchange when it starts again. Nothing from before you connected an account counts; a position you opened before and close after counts when it closes. If the exchange no longer keeps part of a period, the figure says from when it counts. The percentage is your realised profit on the money that was there, period by period. Each stretch between deposits and withdrawals counts the closed trades and funding over the stablecoin balance at its start, open positions not included, and the stretches are chained. goodcryptoX samples your stablecoin balance every quarter hour while it runs; a time it was not running counts as one stretch. Coins you buy, vault deposits, staking and a liquidation's seized margin count as money moving, not as profit or loss. An account in portfolio margin, and for now a Binance account, is not in the percentage.

- **Since you were last here (from 3 Oct, 14:15)** counts from the last moment a goodcryptoX panel was open before an absence of 30 minutes or more, on any device: your phone and your computer count as one. A panel counts while its page is on screen (any page: going to Trade and back changes nothing; a browser tab in the background or a closed panel does not count), and goodcryptoX remembers the moment through a restart. The line is not shown until your first absence of 30 minutes, since before that goodcryptoX has no earlier visit to count from. It counts every trade closed and every funding payment after that moment, exactly, and names the moment.
- **24 hours**, **Week**, **Month** and **All**: the last 24 hours, 7 days and 30 days, and everything since you connected each account. A period with nothing closed is 0.00.
- **YTD**, **1Y**, **2Y**, **5Y** and **10Y**: since 1 January, or since this date 1, 2, 5 or 10 years ago, each from midnight. A trade closed on this date last year counts in 1Y until midnight tonight. An account you connected more recently counts from when you connected it.

An account counts from the moment you connected it. One you remove leaves every period. One you remove with its account history kept and put back counts again with everything from before, but not the time it was out; one removed with its history deleted starts again from 0 when you add it. A newly connected account counts at once, from 0. The line counts how many accounts are not in it (switched off, or accounts goodcryptoX could not record), never their names. While a period's PnL is not known, the line is left out.

The realised PnL of every period, its percentage and what each covers stay readable by programs and agents (`GET /api/v1/portfolio`, MCP `portfolio`).

## Since you were last here

An update during this window adds “goodcryptoX updated to 3.0.1” using your current version; on an Internal build it also names the build, “(build 10290)”. **What’s new** at its right opens About’s Version history at the current release. This line leaves when the window moves past the update. The first-opening What’s new window is unchanged.

The head names the last real absence in small grey text and shows the since-visit PnL on the same line where it fits. Accounts still reading keep their unknown figures waiting; the since-visit amount in the header is in your base currency. If those PnL facts may be behind, its amount and date turn grey; fresh summary sentences remain unchanged. The first three sentence families show first; **More (n)** opens the remaining families, rather than counting their individual lines. The sentence families are: things that need you; liquidations and ADL; completed bot cycles; your executed orders and the largest; stopped bots; positions opened and closed. A zero count adds no sentence. Positions that were already open at the first read have no known opening time and are not counted as newly opened. First visit has no invented earlier date. An empty summary keeps its heading and Positions, Orders and Bots links. Attention says what needs an answer; opened and closed symbols group by account, with full names wrapping rather than an arbitrary three-name cutoff.

Each sentence opens its place: a bot’s details, History for fills, liquidation and closed positions, or Positions for new positions. These links and Telegram links share one reader; on a narrow screen it selects and scrolls to Lists. The request is consumed only after its actual row opens. Failed reads keep the requested link and say why; returning normally to Trade preserves your later tab choice.

## Worth a look

The block keeps its place when nothing stands out and says so, so the blocks never move.

A row shows when something happened that a trader would step in on, and says what in one line. Each reason weighs the money it is about (a profit given back, the margin a liquidation would take, a bot's whole holding) times how strong it is, against your portfolio's total, the one the Portfolio block shows: a row shows at 0.5% of it. So a small position that ran to a large profit shows, and four large positions moving a little on an ordinary day do not. On 100,000 USDC the bar is 500 USDC; on 1,000 USDC it is 5.

The reasons:

- **A profit given back:** half of the highest profit seen, three quarters, or all of it ("Profit almost gone: 312 USDC, down from 2,617"). A take-profit that closed part of the position does not count as giving back: the profit taken stays in the figure.
- **A loss won back:** most of a loss recovered, or back in profit, since you last saw the row.
- **The profit or loss moved** since you last saw the row ("Loss deeper: -5,000.00 → -15,000.00 USDC"). A slow drift adds up until it shows; an old loss that does not change is never news.
- **Near liquidation:** halfway, three quarters and nine tenths of the way. An isolated position risks its margin; a cross position risks all the money in its cross margin, so the cross positions that share one margin are one row naming the nearest. Which positions share one is the exchange's rule. On Hyperliquid each dex has its own (one for the account in unified or portfolio margin). On Binance each margin coin has its own (one for all USDⓈ-M coins in Multi-Assets mode), and so have AsterDEX in Single-Asset mode and OKX in Futures mode. On every other exchange the account has one. Where an exchange gives no liquidation price and states the account's margin as a ratio instead (portfolio margin and Cross Margin on Binance, portfolio margin on Bybit and OKX, Kraken's Unified Wallet, US futures on Coinbase), the account has one such row of its own (in OKX's Futures mode one for each coin), at the same three steps of the way to the exchange's liquidation level: its name, then the exchange's own figure and where that exchange liquidates: **Near liquidation: MMR 75%, liquidates at 100%** on Bybit, **Near liquidation: uniMMR 1.33, liquidates at 1.05** on Binance. While the Dashboard is open, that figure is read again at least once a minute; when a read fails, the last one stays until the next. The steps measure the maintenance margin the exchange requires as a share of the account's equity, the way to the exchange's own liquidation level, so on Binance they are at uniMMR 2.1, 1.4 and 1.17. Its button opens your Positions. While the exchange's ratio has not been read, the row does not show.
- **A take-profit or a stop-loss nearly reached:** a take-profit at 90% of the way, a stop at 75% and 90%.
- **A DCA bot deep in its ladder:** at three quarters of its levels or more, with the price back near its average, or with its cycle's loss down by three quarters from its worst: a moment to cut it. Its last two averaging levels show whatever the bot's size, once each.
- **A bot stuck in one cycle:** after 3, 7 and 30 days, each once.
- **Quiet, now moving:** a coin that stayed within a narrow range for at least a week and now moved at least twice that range and 3%.
- **Funding paid** since you last saw the row, from 0.5% of your portfolio.
- **A resting order about to fill:** within 2% and 0.5% of the price, weighed more the longer it has rested. An order placed near the price is not news.

At most ten rows show, liquidation first, then by weight; on a phone five, and **More (n)** opens the rest in place. A row counts as seen once at least half of it has been on your screen for five seconds in all during a visit, with the goodcryptoX tab in front and its window focused; a row you have not seen comes back at your next visit, with its figures as they are then. Once seen, a reason does not come back until it grows (a higher band, a further move) or a new one appears; a liquidation or a price hovering at a band shows once. A row stays until the visit ends, while its figures move. The small **×** at a row's top right says "seen, not needed": the row counts as seen with what it shows then and goes at once, on every device, for the rest of the visit; it comes back at a later visit only when its reason grows. A position held wholly by one bot appears as that bot. Manual orders appear unless they are an exit already measured with a position. Subjects needing attention are shown in the attention block instead. While your portfolio's total is still being read, the rows are greyed and nothing counts as seen.

The figure is unrealized PnL in the quote currency and its existing percentage convention: a position’s return on its admitted margin, or a bot’s return on Invested. An unavailable or zero base adds no invented percentage.

Click a subject to open its details. **Close**, the same button as in a position's details (its cross and the word on a faint red wash; a word too long for the room fades out, the whole word in its tooltip), uses a fresh position read and the same confirmation as Trade. When bots own a part, the existing keep/stop-bots choice always appears, even if plain Close was remembered. The command names the account and pair; the runtime sizes it when sent. Refusals appear on that row. Other subjects have Open. Demo subjects carry their own badge.

## Transfers

**Transfers** lists the money that came into and went out of your accounts and wallets, newest first, in the same kind of list as Orders and Positions.

The row over the list:

- **All accounts**: open it to pick one account or several; a check mark shows each one picked, and the list stays open until you click outside it. Picking **All accounts** clears the others and closes it.
- **In | Out | All**: only what came in, only what went out, or both.
- **Dust on | Off**: **Off** (the default) leaves out every transfer worth less than 1 USD at today's price, and every transfer of a coin with no price. **Dust on** shows them.

The list has four columns: **Time**, **Account**, **Type** and **Amount**. Sort by **Time** or by **Amount**, either way; Amount sorts by what each transfer is worth in your base currency, so 0.1 BTC comes before 1,000 USDT. Sorting by Amount, or by Time oldest first, orders your latest 2,000 transfers, and each **Show more** takes in 2,000 older ones.

- **Type** is **Deposit** or **Withdrawal** for an exchange, **Received** or **Sent** for a wallet. A transfer that has not finished normally shows its state under it: **Pending**, **Requested**, **Failed**, **Canceled** or **Reversed**.
- **Amount** is signed, green when it came in, with its worth in your base currency under it and the coin's icon beside it. A coin with no trusted name shows as **Unknown coin**; its contract is in the details.

Click a row to open its details under it; click it again to close them. The details show the exact **Amount**, **From**, **To**, **Network**, **Token contract**, **Fee**, the **Transaction hash** with **View in explorer** beside it, and the **Exchange reference**, each with a copy button where it has one; with six rows or more, thicker lines part what moved, from and to, the fee, and the hash and reference. For a move between two of your own accounts, **View other side** opens the matching entry. A link to a transfer (from a notification, for example) opens the Dashboard with that transfer open.

**Show more** at the bottom adds older transfers. New transfers appear at the top by themselves. While an account's first history is still being read and nothing is listed yet, the list shows its loader; if the list can't be read, it says so and goodcryptoX reads it again by itself.

Programs and agents read the same transfers with `GET /api/v1/transfers` and `GET /api/v1/transfers/{id}` (MCP `transfers` and `transfer`); `hideDust=true` leaves out the same dust as **Off**.

## MCP & API

The Dashboard shows an **MCP & API** block, last on the page: one row per key, with its name, what it may do (Read, Propose or Trade), and its last action and when, or when it was created. Beside them, under column names, are the key's own figures: **Active**, the orders it has open and the bots it runs right now ("3 orders", "2 bots"; a bot's own orders count with the bot), then **Volume**, the value its orders and bots traded, and **Real PnL**, what they earned on what they closed, after fees, and funding, each in total with the last 24 hours under it. A key that trades in several currencies shows each one; nothing is added across keys. On a phone the figures sit under the name. The agents that need you come first: a suspended one or one at its limit, marked in yellow. At most five rows; a click on a key with a proposal waiting opens that proposal, as **Open** in its row does; **Show more**, or a click on another row, opens Settings › MCP & API, where each key's limits, use, holdings and P&L are, and where **Create key** makes a key. With no key the block shows **Create key**. The set-up has no agent step.

## Setting up

The Dashboard starts with **Set up goodcryptoX**. Press **Connect an exchange account**, choose your exchange in **Settings › Accounts**, and connect it. Back on the Dashboard, its card is gone. **Connect a DEX trading wallet** opens **Settings › Accounts › Solana**, where you add a wallet or create one. **Set up notifications** opens your Telegram setup; after connecting one exchange kind, a card offers the other kind.

The ring counts each kind you can connect: a perp DEX account, a centralized exchange account, a Solana wallet that trades, and notifications. Each connected kind fills one segment. A Hyperliquid account and Telegram give **2 of 4**, with **Connect a centralized exchange** and **Connect a DEX trading wallet** still offered. You can use goodcryptoX with whichever kinds you choose. A mandatory card has no ×; a completed card leaves.

- Before you add a Solana wallet, *Power up Solana* opens the service settings at the Helius row. It appears when you have no saved Solana service key or node of your own. After you add a trading wallet, *Power up Solana* says "Add free Helius, Jupiter and CoinGecko keys for faster, more reliable trading and tracking" while none of the three is saved, and opens Helius's row; it goes once one of them is saved. Both cards are optional and share the same ×. [Power up Solana](blockchain-nodes.md)

A wide screen shows four cards. A narrower screen shows two; on a phone they sit in one column. Free places take the next optional card: **Bring goodcryptoX from another machine** while nothing is connected, **Connect an agent** while no key exists, **Move to another machine** on a laptop, and **Add credits** while a connected exchange has starter CEX volume left and you have not bought credits yet; once you buy credits it does not come back. Each opens its page in Settings. An optional card’s **×** closes it on every device using this installation.

The block’s **×** folds it into the ring beside the page title. Press the ring to open it for this look; leaving the Dashboard folds it again. A disconnected account or unlinked Telegram lowers the count without reopening a folded block. A new optional card that the folded block never showed opens it once, until you fold it again or close that card. Once every kind is done, the ring stays beside the page title. On a Read-only device, the setup and e-mail ×s are disabled; the roadmap × remains available.

The e-mail signup card sits under the setup cards and folds with them. With no setup card left, it stands alone until its own **×**. The roadmap card takes its place next, until its own **×**, remembered in this browser. **News by e-mail** and the roadmap remain available in Settings. Pressing Send sends only your e-mail address to the goodcrypto.app waitlist; to be removed, write to info@goodcrypto.app ([Privacy policy](../legal/privacy.md)).

## While data is on its way

A Dashboard block awaiting data keeps its frame and title with grey bars that slowly brighten and dim while they wait. The pies keep their grey ring in place and turn once every 1.5 seconds, just as before; reduced-motion mode keeps the bars and the ring still. Fast data appears immediately. A true empty answer keeps the existing empty message; a failed read replaces the waiting shapes with the existing notice. If updates stop after data arrived, the last values or true empty message remain greyed; hover or tap explains their state. With no account connected, nothing is expected for the real total and rings: they keep their zero and empty states without a busy spinner. The summary waits for account and bot names before painting its contents; Worth a look waits for the account names only, and a bot's name not in yet shows a small ring in its place. Needs your attention has the same waiting frame, never an early “Nothing needs you”. Setup waits for its inputs; the e-mail slot waits for its visibility setting.

The source tooltip on each PnL amount says what it counts: closed trades and funding, after fees, across the counted accounts, bots and orders placed elsewhere included, in your base currency. Each of the four period percentages is the realised profit's time-weighted return, with an explanation on hover or tap. Since you were last here stays amount only. Reconnect notices wait for the three-second heartbeat window; a reconnect within it causes no notice flash. A confirmed unreachable runtime or expired session is shown immediately.

A bot’s preview Total PnL includes its realized trading PnL, funding and unrealized PnL, matching its details.

Unified and portfolio accounts show their shared balance in both Spot and Perps. Total counts that balance once.


Dashboard block headings use the same compact size; large text is reserved for figures.

The PnL figure for 24 hours, week, month and All switches between the amount and the time-weighted percentage, over exactly the accounts whose PnL is counted. A deposit counts from the start of its quarter hour, so a flow never inflates the return. With no measurable interval the percentage is a dash. Since you were last here stays amount only. A total loss keeps any period containing it at −100% even after later deposits and gains; switching back to the amount shows the money.

### Which accounts count

In Settings › Accounts, each account's card has **Include in portfolio** under its status line: one switch, on by default, for the balances and the PnL together; it takes effect when you next show the Dashboard. An account whose two preferences differ (set before the one switch) shows its balances preference, and the first press sets both.

With the switch off, the account stays greyed in its place in the by-account list, with its own value and change and “Not in your total”. Its holdings still open. It is left out of the total, its change, both rings, the coin lists and a coin's page across your accounts. If every account is out, the total is `0.00` with no change. Every PnL window, its percentage base, the since-last-visit figure and the accounts-read count leave the account out; the names remain in the PnL figure's coverage tooltip.

A vault you lead has the same switch as any account: its switch decides whether its share counts, and the account that deposited never counts that share itself. Trading, Needs your attention and Worth a look keep working for every account. These preferences move with your data to another computer.

Click a coin in the By coin list or in an account's holdings to see it across your accounts, each holding with its value. Accounts left out of your total aren't listed, and their coins don't open this page. Demo balances stay separate.

If a held coin has no known price, its quantity still shows, while the page’s total and change stay unknown. A missing price never becomes a zero holding.

Dates use the same month names in every browser; English short dates use “Sep”.

Approve in Needs your attention opens that account in Settings › Accounts and starts its wallet approval there. Cancel stays on the account page while the steps run; the Dashboard row has no steps. Ordinary actions are white at rest. A card’s single Close, Cancel or Stop action may be red; other actions stay white. Hover colours the text and edge green or red by action, without a fill. Dismiss is a small ×.

Solana wallets appear beside other accounts and contribute their spendable holdings to the same Total balance. SOL and token identities stay separate by network, program and mint; a matching ticker alone does not combine assets. Rent is excluded. A failed read retains the last amount marked **As of**; a balance never read contributes display zero marked **Not read yet**, and a missing price contributes display zero marked **No price**. Junk a stranger sends to the wallet, frozen coins and dust are under **Hidden** and out of the total (see [Hidden coins](#hidden-coins)); a coin your wallet bought stays in the list at what it would sell for. These display fallbacks are not spendable funds. A Solana account’s holdings show Spot, with no Futures column. Price coverage follows the shared reference-price feed; unavailable prices remain marked rather than assuming a stablecoin peg.

When no Solana period-start value is known, its current value is used as the estimate, contributing zero estimated change, marked **History incomplete**. Importing existing funds is not treated as profit.

Credits stay quiet while you have volume left. When less than a fifth of your latest top-up remains, **Needs your attention** shows one warning and **Add credits**. Before a top-up, that warning starts below 2,000 USD of CEX volume. At zero or while you owe, the row shows the current state; adding enough credits clears it. Trading credits is also in Settings › General and Trade’s settings cog.

## Coin identity

By coin puts a coin you hold on several exchanges in one row when goodcryptoX knows it's the same coin, such as Hyperliquid's UBTC and Binance's BTC. Each part is valued at its own exchange's price. On centralized exchanges, coins with the same ticker are one row unless their prices show they're different coins. A token anyone can list, as on Hyperliquid spot or Solana, joins another only when both have the same contract address on the same network, or goodcryptoX has checked they're the same coin. A token whose contract matches two different coins goodcryptoX has checked keeps its own row, as does a company's or a fund's token until goodcryptoX knows how many shares one token is. A coin shows its ticker. When two different coins you hold or held share a ticker, the one with the bigger market keeps the ticker and the other also shows its exchange's name. A size prefix like 1000 never joins two coins, and USDC and USDT stay separate. A holding with no price shows its amount and **No price**, in Hidden with the dust, and adds nothing to the known total. A coin has the same icon everywhere in the app, or its letters if the picture doesn't load.

A company's or a fund's tokens are one row too, whatever exchange issued them: Bybit's METAX and Binance's METAB are one row, **META**, when their issuers say each token is one share. Open the row to see each token on its own line, named by its account and code ("Binance Main · METAB"), in that token's own amount. Each token is valued at its own price, so the row's value is always right; when the tokens' prices per share are more than twice apart, the row shows no total amount, only the value. A leveraged or inverse fund (MUUB, a 2x fund on Micron) is never added to the stock it follows: it has its own row. If you also hold a crypto coin with the same ticker, the coin keeps the ticker and the stock's row reads **META · stock**.
