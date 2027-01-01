# Power up Solana

In goodcryptoX, trading and wallet tracking on Solana work out of the box, with no provider key. Each free key you add makes them faster and more reliable. Start with Helius.

**Power up Solana** is on **Settings › Accounts › Solana**, after your wallets. It lists every key worth adding, in the same order each time: Jupiter, Helius, CoinGecko API, Titan, Alchemy and one older-history key. Each says what you get and has **+ Add**. When you save a key, it moves to **Added**, with a green check mark. Helius also shows its plan and the day it resets. **Edit** opens the row's settings and **Remove**; to replace a key, remove it and add the new one. If a key needs your attention, its row says what happened. **More** holds your own **Custom RPC address**.

If you have a wallet that trades, Helius and Jupiter each show **Recommended** until you save that key. CoinGecko can show **Recommended** after charts have had to wait, and Titan can show it after orders have had to wait. The badge's tooltip tells you why.

- If swaps or prices feel slow, get a free [Helius](#helius) key. Add a free [Jupiter](#jupiter) key if you run several bots.
- While your trades go through a free public node, the trade form says "Free public nodes can delay your trades. Add a free Helius key"; with a Helius key saved, only the first sentence. While Jupiter is busy and you have no Jupiter key, the form says "Prices update more slowly. Add a free Jupiter key", but not while one of your nodes streams prices.
- If charts load slowly, get a free [CoinGecko](#coingecko) key.
- While a coin list is still loading and no Jupiter key is saved, the list says "Coins load faster with a key. Add a free Jupiter key"; the words "Jupiter key" open its row. The line goes once you save the key or the list loads.
- If you want a chart older than six months, add a free [Solana Tracker](#solana-tracker) key.
- For eligible swaps, [Titan](#titan) is available as a fallback router when Jupiter cannot complete a route.
- If you have your own Solana RPC address, add it as a [**Custom RPC address**](#custom-rpc-address).

If you pay for Jupiter, Helius or Titan, or run your own node, goodcryptoX uses all the speed it gives you.

Check each provider for its latest plans. The waits are estimates for the examples shown and depend on what you trade and how busy the services are.

| Service | What it does | Without a key | Free plan (Nov 2026) | Paid plans (Nov 2026) |
|---|---|---|---|---|
| Helius | Reads prices and trading wallet balances, and tells goodcryptoX when a wallet changes. Sends swaps. | Free public nodes can get busy and delay trades. | Live prices and wallet balances. 1 million credits a month. | Developer (49 USD a month) includes 10 million credits. |
| Jupiter | Finds swap routes and supplies prices and coin names. | 30 requests a minute. The last of 5 simultaneous bot orders waits an estimated 20–30 seconds. | 60 requests a minute, used beside the 30 that need no key. In the same example the last bot waits about 10 seconds. | Developer (25 USD), Launch (100 USD) and Pro (500 USD) per month. For a new paid key, goodcryptoX starts at the free rate. It uses your organization's shared rate once Jupiter reports it for the key. |
| CoinGecko | Price history for Solana charts. | About 5 requests a minute per IP address. A first chart load can take about a minute under heavy load. | Demo includes 100 requests a minute and 10,000 a month, or about 5,000 first chart loads if used only for charts. | Basic (35 USD a month) includes 300 requests a minute. Analyst (129 USD a month) has pool history from 2021. |
| Titan | Finds a backup route when Jupiter is busy, can't find one, or its route would fail its check. | Titan DART can route supported pairs when Fallback routing is on. | Titan lists 60 requests a minute for its free key. | Check [Titan's portal](https://developer.titan.exchange) for its plans. |
| Custom RPC address | Solana connections from a provider you choose. | For swaps sent through Solana nodes, goodcryptoX uses Helius if available, then the free public nodes. | A free node can send swaps and keep prices and trading wallet balances live if it streams. | Your provider sets the allowance. |

## Switch saved provider keys on or off

1. Open **Settings › General › For developers › Tools › Solana provider keys**.
2. Find **Use saved provider keys** and a switch beside each saved provider.
3. Switch a provider off to use its public fallback or skip its service. The key stays saved. Helius also stops using RPC addresses that contain the saved Helius key.
4. Switch **Use saved provider keys** off to use Solana's public services. This also pauses every custom Solana RPC address. Your individual choices stay visible and dimmed.
5. Turn **Use saved provider keys** back on to restore your previous choices, including any you left off. Your wallets, saved addresses and plans stay in place.

With Jupiter off, prices, token searches and swaps use Jupiter's public allowance. With CoinGecko off, charts use public GeckoTerminal. With Titan off, supported swaps can still use Titan's public routing. Birdeye, Solana Tracker, Codex and Mobula are skipped individually when off, so older charts may end sooner. While a key or RPC address is switched off, you can still save it for later. The save skips the provider check.

A Helius key in your main Helius RPC address also appears in the switch list. A separately configured Helius key stays available when you switch the main one off. If you saved a CoinGecko key while it was off, the first eligible read checks its plan once you turn it on again.

## Your plans <a href="#your-plans" id="your-plans"></a>

In **Added**, Jupiter, Titan, Solana Tracker and Birdeye show their key's plan, and an Alchemy node shows its account's plan, as Helius does: for example "Build · 25M credits a month · resets on the 10th". Each starts as the provider's free plan and the day you added the key. If the provider's dashboard shows another plan or renewal day, open **Edit** and pick them under **Plan** and **Day of the month your plan renews**. A plan with no monthly allowance, such as Jupiter's Free or Alchemy's Pay as you go, has no renewal day. CoinGecko reads its plan from your key, so it has nothing to pick.

goodcryptoX counts what it uses of each key from the renewal day, and where the plan states a rate, it paces its requests by it:

- **Solana Tracker and Birdeye.** Requests are paced by the plan's rate. When a key's month is used, charts use your next history key until the renewal day, and the coin card shows what it shows without a Birdeye key. A Birdeye chart read costs 40 CUs.
- **Jupiter.** Your key starts at the plan's rate. On a paid plan, at 95% of the month, coin lists and other lookups use only Jupiter's keyless allowance; everything an order needs keeps your key.
- **Alchemy.** Requests are not paced by the plan. At 95% of the month, the node takes no background reads; prices and trading stay on it.
- **Titan.** Lookups such as a coin's sale price are paced by the plan's rate; quotes for your orders are not. Its month is not counted.

An order never waits for goodcryptoX's count; only the provider's own answer can stop it. A new key starts its own month.

## Helius

<a href="#get-a-helius-key" id="get-a-helius-key"></a>

1. Open **Settings › Accounts › Solana** in goodcryptoX and, under **Power up Solana**, press **+ Add** on **Helius**.
2. Press **Get a free key** and sign up in the [Helius dashboard](https://dashboard.helius.dev/).
3. Open “API Keys” and copy the key.
4. Paste it in goodcryptoX and press **Save**.

While a coin is streamed, its candles include every price change the node reports. When its price is checked every few seconds, the candle can miss a high or low. A DCA or Grid form suggests the key when its TA rating uses 1m or 5m or it waits for a Price move ([The TA rating on Solana](../reference/ta-rating.md#on-solana)).

In the free plan above, Helius included 10 requests and 1 transaction sent per second, with 5 simultaneous streaming connections. Solana's public node listed 100 requests per 10 seconds per IP address, with up to 40 per method. Without a streaming node or a Jupiter key, goodcryptoX can check prices about every 5 seconds near a bot's order level and about every 10 seconds when all levels are more than 5% away. While the price stream is quiet, goodcryptoX can check prices about once a second near a bot's order level.

In **Added**, the Helius row shows its plan and the day it resets, for example "Free · 1M credits a month · resets on the 10th". goodcryptoX paces its use of Helius by them. They start as Free and the day you added the key. If your Helius Dashboard shows another plan or renewal day, open **Edit** and pick them under **Plan** and **Day of the month your plan renews**. Checking that a key works does not read its plan or billing cycle.

Your nodes share price updates according to what each has left for the day. Each plan carries its unused credits into the rest of its month. Each separate plan has its own monthly allowance. Keys on the same plan share it. Another compatible node can help keep more prices live. If you already have a different Helius project with its own allowance and permission to use both, you can add its **Custom RPC address** and turn on **This node has its own plan** under that node's **Edit**. Only use that setting when you know the project has its own allowance. Different addresses and keys can share one project.

If your only eligible Helius account reaches its effective budget or request limit and requested prices are delayed, goodcryptoX can offer **Add a second Helius account**. It explains which price work is waiting. Use this only for another account with independent capacity that Helius authorizes for this price workload alongside the first one. Copy its Solana mainnet RPC address and enter the plan and renewal day from the dashboard. goodcryptoX checks that the extra connection can stream and uses it only for prices. Addresses carrying that account's key share its local allowance. Removing an address preserves the account's consumed usage. See the [Helius terms](https://www.helius.dev/terms).

When prices were slowed for more than 2 hours today, the Helius row says so under its name, and the line stays for the rest of the day. It can also show the day your trades could use up the plan. Both lines can appear together. To add another node, open **More** in **Power up Solana**, press **+ Add** on **Custom RPC address**, paste the address and press **Add**.

Your own node tells goodcryptoX when any of your wallets changes, the ones you only track as well, and goodcryptoX reads every wallet's balances from your own node first, then from the free public nodes, so tracked wallets use your credits like trading wallets. If the nodes can't list a wallet's coins, goodcryptoX keeps the coins it already knows in that wallet up to date. A coin that has just arrived shows up once the nodes can list the wallet's coins again. Without your own node, or while it is unavailable, the free public nodes tell goodcryptoX instead. When a node reports a change, goodcryptoX can check the balance right away if the last check finished at least 10 seconds ago. It also checks every 5 minutes while it can listen for changes. If the listener stops working, it checks every minute, or every 10 seconds while the wallet card is open.

## Jupiter

1. Open **Settings › Accounts › Solana** in goodcryptoX and, under **Power up Solana**, press **+ Add** on **Jupiter**.
2. Press **Get a free key**, sign up in the [Jupiter developer portal](https://developers.jup.ag/portal) and create or join a team.
3. Create an API key: give it a name and choose **Server key**. A Publishable key uses the keyless limits and adds nothing here. Copy the key.
4. Paste it in goodcryptoX and press **Save**.

Swap quotes and builds, prices and coin lists share Jupiter's main allowance. Jupiter has a separate allowance for sending swaps itself. Without a key, goodcryptoX uses up to 5 main requests in any 10 seconds. With a key, goodcryptoX uses the key's allowance and the keyless one together: trading goes to your key first and your own lookups to the keyless one first, and each takes over when the other is busy. A new coin's name can take 10–70 seconds while requests wait. With one pair waiting for a price and no streaming node, goodcryptoX schedules a Jupiter price check every five seconds, with or without a key. The shared allowance can delay requests.

In the example above, five bots placed orders at once. Quotes and the requests to prepare those orders for sending used about 15 Jupiter requests in total. The estimated wait for the last bot was 20–30 seconds without a key and about 10 seconds with a free key. Jupiter shares each allowance across the teams in your organization. A second key on the same team adds nothing.

goodcryptoX uses one Jupiter key. Check your organization's key permissions, firewall and plan in the Jupiter dashboard.

For swap limits, Titan can help with eligible swaps when fallback routing is on. For prices, Jupiter Price and its existing market-data fallbacks supply updates. Token lists and search depend on Jupiter Tokens. The Coin card combines token details and price data, which can wait or recover separately. Titan does not supply these data reads. See [Jupiter's rate limits](https://developers.jup.ag/docs/portal/rate-limits).

## CoinGecko

1. Open **Settings › Accounts › Solana** in goodcryptoX and, under **Power up Solana**, press **+ Add** on **CoinGecko API**.
2. Press **Get a free key** and sign in to the [CoinGecko developer dashboard](https://www.coingecko.com/en/developers/dashboard), or create a free account there. CoinGecko asks for a team and a project name when you sign up; any name works. A new account starts on the free Demo plan. The key is a CoinGecko API key; with it, goodcryptoX reads GeckoTerminal's Solana pools through CoinGecko's own API.
3. Choose “+ Add New Key” and copy the key.

   If your CoinGecko account had a paid plan before, the dashboard may show **Reactivate** and no Demo plan. A new account gets the Demo plan.
4. Paste it in goodcryptoX and press **Save**.

CoinGecko issues the API key. GeckoTerminal supplies the onchain chart data. Without a saved CoinGecko key, goodcryptoX uses GeckoTerminal's public API. With a key, goodcryptoX uses GeckoTerminal's free service beside it: while a bot waits on a signal, your key goes first; otherwise the free service does, and your key takes over when it is busy or does not answer. DEX Screener and Raydium supply public reads and need no key in Settings.

With public chart data, the estimated first chart load is 1–2 seconds when requests are available, 15–30 seconds under load and about a minute in the busiest example. The Demo plan above includes 6 months of pool history. Basic includes 100,000 requests a month. For a verified paid key, goodcryptoX uses the lower of the plan's rate and any separate limit on the key. If CoinGecko gives no rate, goodcryptoX uses 300 requests a minute.

A first chart load for a new coin usually takes 2 requests. In our examples, chart loads use at most about 450 requests a month for light use, 1,350 for typical use and 5,700 for heavy use, less when the free service has room. Price reads when Jupiter is slow can use extra requests. The coin list's 24h figures and its small 24h lines use none of your key's allowance. If your key's monthly allowance runs out, charts use the free service until the month ends. If CoinGecko says the key is used up sooner, goodcryptoX tries it again after an hour.

## Titan

1. Open **Settings › Accounts › Solana** in goodcryptoX and, under **Power up Solana**, press **+ Add** on **Titan**.
2. Press **Get a free key**, sign in to the [Titan developer portal](https://developer.titan.exchange) and choose the free **Sandbox** plan (**Start Building**).
3. Create a key and copy it.
4. Paste it in goodcryptoX and press **Save**.

With **Fallback routing** on, goodcryptoX can try Titan DART on its supported pairs without a key. A Titan Portal key gives it access to more pairs under that key’s own allowance. The swap's details name Titan on the **Route** row when it supplied the route.

A request-limit message can mean Jupiter is busy finding a route or building your swap. With fallback routing on, goodcryptoX can try Titan.

## Older history <a href="#older-history" id="older-history"></a>

Every Solana chart goes back six months with no key. A free key from Solana Tracker or Birdeye takes it further back. **Power up Solana** suggests one at a time: Solana Tracker first, then Birdeye once Solana Tracker is saved. If you saved Birdeye earlier, it suggests Solana Tracker. When a chart reaches its six months, the line at its left edge says **Get older history with a free key**. Press it to open the suggested key's row.

Charts use Solana Tracker first. When its free allowance is used up, Birdeye takes over. A Codex or Mobula key you saved earlier stays in **Added** and charts use it after those two. **Power up Solana** no longer suggests them.

A chart load here is one older stretch of up to 1,000 candles, asked when a chart reaches past its six months or GeckoTerminal cannot serve an older page within those six months. Once read, a coin's older candles stay on your computer with its other candles, for two days after you last open it, and draw again with no new request. In our examples a typical day uses about 23 of them, a light day 4 and a heavy day 120. Older candles come from the service's price of the coin, so where they meet the six months you can see a small step, up to about 1%.

### Solana Tracker <a href="#solana-tracker" id="solana-tracker"></a>

Solana Tracker gives your charts history older than six months on its free plan.

1. Open **Settings › Accounts › Solana** in goodcryptoX and, under **Power up Solana**, press **+ Add** on **Solana Tracker**.
2. Press **Get a free key** and sign up for the free plan on [Solana Tracker's Data API](https://docs.solanatracker.io/pricing).
3. Create an API key and copy it.
4. Paste it in goodcryptoX and press **Save**. goodcryptoX checks the key with one chart read. If Solana Tracker says the key's plan doesn't include charts, you can still save it.

### Birdeye <a href="#birdeye" id="birdeye"></a>

Birdeye takes over your charts' older history when Solana Tracker's free allowance is used up.

1. Open **Settings › Accounts › Solana** in goodcryptoX and, under **Power up Solana**, press **+ Add** on **Birdeye**. It shows there once Solana Tracker is saved.
2. Press **Get a free key** and sign up on [Birdeye](https://data.birdeye.so). When Birdeye asks you to select a subscription package, turn on the **FREE** switch at the bottom of the Lite plan: it becomes the free **Standard** plan. Press **Try for free**.
3. Create a key and copy it.
4. Paste it in goodcryptoX and press **Save**. goodcryptoX checks the key with one chart read. If Birdeye says the key's plan doesn't include charts, you can still save it.

Birdeye's free plan allows 1 request a second, so when you open many old coins at once, their older candles arrive one a second. Birdeye goes as far back as it has the coin; SOL goes back to December 2021.

### Codex

Codex is a paid history service. A Codex key saved earlier stays in **Added**, where you can remove it. Codex's Solana data starts on 20 March 2024.

### Mobula

A Mobula key saved earlier stays in **Added**, where you can remove it.

goodcryptoX checks a saved history key with a chart read when the key is enabled. If one provider has no usable data or reaches its limit, charts can use another eligible saved provider.

On a check or history read, the service receives the provider key, public token or pool addresses, and the time range where applicable. It sees your connection's IP address, or the proxy's if you use one. The chart request does not need your wallet's private key.

## Alchemy

Alchemy is a second Solana node. It keeps prices live when Helius is down or out of credits.

1. Open **Settings › Accounts › Solana** in goodcryptoX and, under **Power up Solana**, press **+ Add** on **Alchemy**.
2. Sign up in the [Alchemy Dashboard](https://dashboard.alchemy.com/), create an app with Solana Mainnet enabled and copy its HTTPS RPC address.
3. Paste the address and press **Add**. goodcryptoX uses the same checks as for a custom RPC address. A node that passes the streaming check can keep prices and balances live when another node is unavailable.

Once added, it stands in **Added** as **Alchemy**.

## Custom RPC address

<a href="#custom-rpc-node" id="custom-rpc-node"></a>
<a href="#your-own-nodes" id="your-own-nodes"></a>
<a href="#get-a-free-node" id="get-a-free-node"></a>

An RPC address is a Solana connection from a provider you choose. Add the address of a free or paid node so it can send your swaps.

1. Open **Settings › Accounts › Solana** in goodcryptoX. Under **Power up Solana**, press **More**, then **+ Add** on **Custom RPC address**.
2. Paste the node's address.
3. Press **Add**.

Each address you add stands in **Added**, after your keys. You can add several.

goodcryptoX checks the address. If it cannot verify the node, it can offer **Add anyway**. Use a provider you trust. It sees your public wallet addresses, and a bad node can show you wrong balances.

## Which node trades <a href="#which-node-trades" id="which-node-trades"></a>

For swaps sent through Solana nodes, goodcryptoX first tries the node you picked with **Use for trading**. You can pick a free or paid node. If you picked none, it tries your first available own node, then Helius if available, then the free public nodes. With Jito, Jito sends the swap. Jupiter supplies the first route. When **Fallback routing** is on, eligible swaps can use Titan as a second router. When Jupiter sends an order itself, its own broadcast settings apply.

If the first node is busy or unavailable, goodcryptoX tries your other available nodes in order, then the free public nodes. It sends the same signed transaction, which Solana can confirm only once.

For swaps sent through nodes, **Send each trade to all nodes at once** tries all available nodes from the start, the free public nodes included. It's faster when a node is slow, and can use up free plans sooner.

## What each state means <a href="#what-each-state-means" id="what-each-state-means"></a>

A key or node that works shows a green check mark. Its **Edit** offers **Use for trading** on a node that trades don't go through first.

- **Limit reached** means the node is limiting requests. If it's your trading node, pick another or check your plan.
- **Access refused** means the provider refused access to the node or its key. Check your provider's settings, or remove it and paste a new key.
- **Not answering** means goodcryptoX couldn't get a usable reply from the node. It can try another available node.
- **Not on Solana mainnet** means the address is for another network. goodcryptoX leaves that node out. Remove it and add the mainnet address.

## Questions

<a href="#can-i-trade-without-a-provider-key" id="can-i-trade-without-a-provider-key"></a>

### Which key should I get first?

A free Helius key can stream prices and trading wallet balances and send your swaps. Add a free Jupiter key next if you run several bots.

### Can a provider key move my funds?

No. It lets goodcryptoX use that service. See [Security](../security.md).

### Does a Helius key help a wallet I only track?

Yes. With your own node, goodcryptoX hears about a tracked wallet's changes and reads its balances through that node first, as for a trading wallet. Without one, the free public nodes do it, which can be slower.

### What happens if I use up my CoinGecko allowance?

If your key's monthly allowance runs out, charts use the free service until the month ends. If CoinGecko says the key is used up sooner, goodcryptoX tries it again after an hour.

<a href="#older-history-used-up" id="older-history-used-up"></a>

### What happens when a key is used up?

When an older-history provider reaches its limit, its row says **Limit reached**. The chart can continue with another eligible saved provider. If none can serve more candles, the chart shows **Check your keys for older history** at its left edge. The six months still show. After an hour, the next chart that reaches past six months can try the key again. A successful response clears **Limit reached**.
