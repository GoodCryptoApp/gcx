# Trade screen: the chart

The chart shows the candles of the instrument you are looking at, and on top of them your orders, your position and whatever you have open in the lists below it. It is the TradingView chart goodcryptoX 2.0 used, with the same drawings.

## What you see

**Candles** come from your goodcryptoX runtime, never straight from the exchange: your browser shares your runtime's IP address, and the exchange limits requests per address, so the runtime fetches and caches the bars and puts chart requests behind your orders. Between two candles, a period with no trade is drawn flat at the previous close. The intervals in the toolbar under the chart are the exchange's own (on Hyperliquid 1 minute to 1 month, no seconds). The exchange keeps the most recent 5,000 bars per interval, so a fine interval does not reach far back. Scrolling back stops at a stretch with no trade longer than 500 bars (about 8 hours at 1 minute). Candles and volume bars use the panel's colours (up green, down red); the volume bars are a faint layer under the candles. The current candle refreshes at most once a second, retaining the high, low and volume from every trade between draws. A new candle opens immediately. Hidden pages do not draw live updates.

Other manual orders and their TP/SL legs appear as locked side-coloured markers; the detailed order and its related orders keep their full guides, and DCA bot fills are excluded. Each order is drawn once: a selected position's TP/SL orders are its lines, not markers too, and an order under the pencil is its native line alone. A bot's own chart marks that bot's filled orders of its other cycles instead, as goodcryptoX did; the cycle on screen keeps its full lines, and your manual orders are not marked there. A bot, grid or order charted with its row's Chart button while its details are closed shows all its orders as these markers only, as goodcryptoX's Trade page did; its full drawing is in its details. Nearby completed orders in one candle merge into a marker with a count at their average time and price, separating again as you zoom in; open orders stay separate. Picking another interval updates the grouping for that interval. Chart fitting waits for the new period’s candles before applying its range.

**Price tags** use the same price precision as the header and keep trailing zeros: 80.970, 79.109. This applies to orders, levels, your position's average, stops, liquidation and TP/SL, including while dragging. Averages are rounded for display. The scale's gridlines keep only their step's digits, such as 85 and 83.

**Hovering a candle** shows that candle in the price header above the chart, in the header's own lists and type (label muted, value plain, as Index and Mark): Volume and Close, High and Low, and Change coloured by its sign; a wider header adds the candle's Time and its Open. The header keeps its height, so the chart does not move.

**The toolbar** under the chart keeps goodcryptoX 2.0's order and icons, with compact native menus. A menu opens above its button, which turns green; press the same button again to close it. The symbol and OHLC legend start hidden; the volume label stays small and light:

| Where | What |
|---|---|
| Intervals | The quick row starts with 1m, 1h and 1D. Star a period in the native menu to add it; unstar to remove it. Your favourites survive a reload. A period you pick that is not a favourite shows in the row at once, in its place by duration (1m 15m 1h 1D), until you pick another. The current period stays visible in its selector even when it is not a favourite. The native menu keeps every venue interval; group headings are hidden. |
| Chart type | Bars, candles, hollow candles, columns, line, line with markers, step line, area, HLC area, baseline, high-low, Heikin Ashi and the others; each in the panel's colours. |
| Indicators | The ƒx icon opens the library's whole searchable list, with compact rows and a readable background. |
| Undo, redo | For the drawings and indicators you added. |
| Chart settings | Symbol (candle colours), status line, scales (including the countdown to the bar's close, the price scale's log and percent modes, and the date format), canvas. |
| Eye | goodcryptoX 2.0's Hide menu: Orders hides both full order guides and markers; Open orders rays controls only the dotted rays of short open-order markers. The other switches control your position, the order form, your drawings, indicators, the price line (named **Pool price** on a Solana pair), and the countdown. Saved choices stay; without a saved choice the countdown and short open-order rays start hidden. |
| Full screen | Expands the same chart, with the instrument selector above it and this bottom bar below it. The × returns to the page. |
| Camera | The screenshot: Download image saves a PNG in your downloads, Copy image puts it on the clipboard. It is made on your machine with the goodcryptoX watermark across the middle, in the light or dark version to match your theme, and nothing is uploaded. The file is named `Screen Shot 2026-10-03 at 14.05.09.png`. |
| Modify | Eligible selected manual orders show the pencil control. It opens the order's Modify in its details; press it again to cancel. While Modify is open, the order's lines follow the form and can be dragged. It does not change your general order form. |
| Fit | Shows everything drawn on the pair: the selected order, position or bot with its levels and stops, your position, your resting orders and the order form, the candles made as small as that needs. The liquidation line comes into view only while the candles still fill at least half the chart. With nothing drawn, it returns to the recent candles. |
| Left column | Drawing tools start closed. The drawing button opens or closes the native tools (lines, Fibonacci, shapes, text, patterns, measure, zoom, magnet, lock, hide, remove). |
| Right-click | The library's context menus on the chart, the scale and the legend. |
| Bottom right of the chart | On hover, the arrows and zoom. |
| Middle right of the chart | When you are more than two bars behind, the latest-bar arrow returns to the usual recent view. Enter and Space work when it is focused. The modern 3m, 3D and 1M intervals retain their native control. |

**On a Solana pair** the chart has four views, in the menu after the price: BONK / USD (the default), BONK / SOL, SOL / BONK and SOL / USD. The price above the chart follows the view. BONK / SOL is BONK's dollar price divided by SOL's, candle by candle; a period with no BONK / SOL candle is drawn flat at the pair's previous close. On a pair paid in USDC or USDT, BONK / USDC is BONK's dollar price, and the menu has BONK / USDC and USDC / BONK. BONK order levels and the selected bot's levels show on BONK / SOL, SOL / BONK and BONK / USD. Picking an order or bot keeps the view you chose. On BONK / USD, a price set in SOL moves with SOL's dollar price. A level set by market cap follows that cap as the price and supply change. On the dollar view, a fill marker uses the dollar price recorded at the fill when available; on a pair paid in USDC or USDT, the fill's own price. On the turned view a line is drawn as what it is there: your BONK buy is drawn as a sell of SOL, in the sell colour, and a line that names its side says Sell; the order itself, its row and its details keep its side. The view stays while you're on the pair; another pair, or the same pair opened again, starts on its default view. If just one coin is a stablecoin, the pair is priced in that stablecoin, whichever box it sits in. With no stablecoin, if just one coin is SOL, WBTC or JUP, the pair is named with that coin second. In all other cases the coins stay in the order you picked them, as with USDC / USDT, SOL / JUP or GOOD / BONK. USDC / BONK opens on BONK / USDC, USDC / SOL on SOL / USDC and SOL / BONK on BONK / USD. The top names them BONK.USDC, SOL.USDC and BONK.SOL. On a view that shows a coin in dollars (BONK / USD and SOL / USD; BONK / USDC on a pair paid in USDC or USDT), **Price | Market cap** after the dropdown switches the chart and the figure above it to the coin's market cap: its price times its total supply today, as the blockchain states it (its circulating supply when the blockchain can't be read; the tooltip then says so). The whole chart uses today's supply: if coins were burnt since, earlier candles read low; if coins were minted since, they read high.

Each coin's candles are its price in the pool where it traded most over the last 24 hours, not a last trade. A wick through an order's level does not mean the order filled: a fill is drawn only where a swap landed, once, at the price it traded.

Rate changes move order and bot guides at most once a second. Edits move them as you make them. A trailing distance set by market cap is measured from its Start in cap, or from the recorded extreme once it is running. A running cap Grid shows its actual Follow limit and effective stop. Fit includes the recorded execution prices drawn in the time window it opens.

On Solana, candle volume is in USD in both **Price** and **Market cap**. On a crossed pair view it shows volume for the coin’s own market, in USD. When one side is USDC or USDT, the pair views use the other coin’s volume. An unread volume stays blank.

A Solana chart goes back six months; with a Solana Tracker or Birdeye key in **Power up Solana** on **Settings › Accounts › Solana**, as far back as that service has the coin (see [Power up Solana](blockchain-nodes.md#older-history)). While a key would show more, the line at the chart's left edge says so, and pressing it takes you to the suggested key's row.

A Solana coin you opened in the last two days opens faster: its candles are kept on your computer, and only the new ones are asked for. They stay while you have an order or a bot on the coin, and for two days after it ends.

Choosing another instrument resets the price scale and visible time range after its candles arrive; live updates on the same instrument preserve your zoom. Opening a working copy or named layout saved on another coin also resets its retained scale after the current coin’s candles arrive; a layout for the same coin keeps its manual zoom. The symbol is chosen on the trade screen, not in the chart, so the chart has no symbol search and no compare. Ranges by date are not there yet. goodcryptoX 2.0's Hide menu also had alerts, the index price line and the min and max arrows; the chart has none of those yet, so the menu does not list them. **Shapes** in the Hide menu hides your drawings on every coin: the chart lists only the coin on screen, so the choice is applied again as each coin arrives.

**The selected order** has a line starting where it was placed, labelled with what it does:

| Line | Meaning |
|---|---|
| Solid, "Buy" or "Sell" | A limit order the exchange has taken. It is dotted while it is being sent. |
| Dotted | An order goodcryptoX watches and sends itself when its price is reached (a stop, a trailing stop, a bot's level on Solana), or one that is not on the exchange yet. |
| Solid, "Trigger" or "Start Trail" | A stop or a trailing order placed on the exchange itself. |
| "Start Trail" | Where an ordinary trailing order starts. Its admitted current waiting stop is grey while it waits; older records without that fact keep only the guides their recorded values support. |
| "Activate" | An improve-only order’s recorded activation price: side colour while waiting, grey after trailing starts. |
| Solid with a small circle and "Buy" or "Sell" | The next averaging order of a DCA bot that goodcryptoX sends itself. The later ones are bare dotted lines. |
| Grey and dotted with a warning sign | An order in error. The line keeps its own name ("Buy", "TP: Sell"); what happened is in the list, the order's details and its Event log. |

A waiting Stop Limit has two lines. Its trigger is solid when the exchange holds it and dotted when goodcryptoX does; the limit it will place is dotted. Once it fires, its limit starts at the recorded fire time, dotted until the exchange takes it and solid from then on. A fired trailing limit keeps its earlier stop path grey, with a side-coloured duration through its recorded end. Cancel and error marks remain at the recorded stop.

A small hollow circle marks where an order was placed. A filled averaging Stop Market keeps that circle; a live averaging Stop Market has one only when it is the next to go, and an order rejected as it was placed has none. A running bot uses its recorded Entry and VWAP as grey lines across the chart, labelled at the right end: the higher line's label above it, the lower one's below it. Each averaging order of the cycle is a dotted line in its side's colour, starting where the cycle entered, with its price on the right axis. Once it is on the exchange, a solid Buy or Sell line runs on top from the moment it was placed; the next one has that line also where goodcryptoX sends it itself; a level that filled is dotted in its side's colour until its order was placed, solid while it rested, and dotted after the fill. A level goodcryptoX sent itself as a swap ends at the dot of its fill. A refused or cancelled level is grey dotted before and after. Take-profit and stop-loss captions follow their order state, such as TP: Trigger. Resting rays are solid; the other watched or pending guides are dotted. A bot re-sends its resting take-profit or stop-loss after each averaging fill; its line starts where it was last placed.

An eligible selected manual order’s static ray shows a pencil. Click it, or the chart’s Modify button, to open the order's Modify in its details; pressing Modify in the details does the same. While Modify is open, each of the order's lines moves as you type, and dragging a line changes its field. A take profit or stop loss you add there shows its line too, and you can drag it once you save it. In full screen, the pencil leaves full screen so you see the form. The matching venue position stays visible without Close. Your general order draft stays intact. Configured TP/SL settings edit only through their actual served bracket and eligible child identities. Entering this mode sends no order or modification.

Selecting an editable manual order line makes its badge opaque and its line thicker; deselecting restores its normal appearance without changing the price.

While configuring a manual order, the × on a draft TP removes that target only, without changing the other targets’ shares. The × on draft SL switches SL off. These controls change the form; they send no order or cancellation. Removing the last TP leaves TP enabled with an empty target list for you to edit. Bot levels and existing orders keep their own controls.

**Your position** is a line at your entry price with its signed, localized size and the unrealised profit or loss the runtime computed at the mark price, and, in the ordinary form view, a close button (it asks first). Selected Order and Bot details keep the matching venue position without Close. When the profit or loss is shortened, hover over the position line for the full figure. Long positions use goodcryptoX’s original green, shorts its original red. The liquidation price, when the exchange reports a nonzero figure, is a dashed red line with its label below on the left and its price on the right axis.

**What you open in the lists** is drawn in full:

- an order: its last recorded fill at each price as a circle (half circles when there are several prices); several accepted fills keep the supplied average ray. A filled parent shows its actual TP/SL orders. A trailing order keeps its recorded stop path, start and applicable best-price guide (Max or Min); the path has one point per candle of the chart's interval, at the stop the order had when that candle closed, joined by straight lines;
- a bot: the selected cycle’s recorded Entry/VWAP and actual orders, including averaging fills. There is no synthesized parent fill dot or classic market-entry child. An averaging order not sent yet is the same dotted line from the cycle's entry.
- in History: where the order ended, with a mark for cancellation, rejection or replacement. Known-state captions follow the original order-specific drawing rules. The exchange’s full rejection message remains in Details.

An order needing repair keeps its warning sign and the fills the runtime has confirmed. In Order details, several confirmed fills keep their supplied average line.

Opening a filled manual parent shows its actual attached orders’ recorded trails and fill marks. An open or partially filled parent shows its configured settings guides instead. Old records without admitted child facts do not invent a path.

Changing a trailing or reverse trailing order keeps a change mark at its recorded old stop, with its earlier Trail start or Activate guide. Waiting changes keep their earlier grey dotted duration; fired trailing limits use Buy or Sell at the old stop. Missing older facts do not create past marks. Take-profit and stop-loss change captions keep the full source state label where that caller supplies it; fired limit history uses the source Buy or Sell caption.

An order or bot on another account or instrument is not drawn; use its Chart button to switch the screen to it.

**While you fill in a form**, its preview replaces the selected bot, order or position. On the Orders tab, your manual orders and venue position remain alongside the preview, even when its levels are empty. In Bots, the DCA preview and matching venue position remain. Opening another item or returning to the form replaces the prior selection. A DCA preview uses locked native badges: Entry has the shorter original badge, averaging badges have no invented Avg number, and separate left text shows each averaging order's % from the entry, whatever the Orders list's % / Size shows. On a perpetual a dashed grey line "Est. liquidation" with its price marks where the bot would be liquidated after its last order if nothing else in the account changes (its tooltip says so); it is never the red of the real liquidation line, is hidden with New order, and comes into view with the price scale when it is near enough to keep the candles readable; a far one stays off screen. TP uses its configured positive distance on either side; SL keeps its entry-relative distance. Every generated price is visible even below the sending minimum. A Manual Limit preview shows Limit and the draft quantity in its tag, including zero; Market adds no entry guide. Stop and trailing previews name their trigger, distance and optional start. Manual TP badges show the target share; SL badges show the configured value and unit. The trailing exits show their draft activation or initial distance, never an active path before the order exists.

The chart waits for its first candles before fitting the form’s preview levels. A changed setting or level count fits against the current instrument’s visible candles; market ticks preserve your zoom. An empty form or a sole level at the current price returns to the default chart view.

## Layouts

The layers icon, after the eye in the toolbar, is goodcryptoX 2.0's layouts menu. A **layout** is one chart as you left it: the chart type, indicators with their settings, the drawings you made, panes, scales and colours. Layouts are kept by your goodcryptoX runtime, not in a cloud, and there is no limit on how many. The lines goodcryptoX draws itself (orders, position, planned levels) are never part of a layout: they always follow your orders.

**What is kept without asking.** Each browser keeps a working copy of the chart, and the chart comes back as it was when you reload the page. It follows every change (the library reports them at most every 5 seconds), and at once when you change the interval, the chart type or the Hide menu. It stays in this browser only, and in one chart place at a time: the runtime never sees it, and another browser or your phone starts from the default chart. Clearing the browser's site data loses the edits made since the last save. A browser that will not keep it (storage blocked or full) says so once, "Changes to this chart are not saved in this browser". The instrument and the interval on screen always win when the page opens: the copy is opened on them.

**The menu.**

| Item | What it does |
|---|---|
| Save layout *name* | Only while a layout is attached (the one you loaded or saved last). Saves the chart into it. Shows "(changed)" while the chart differs from the saved layout: a drawing, an indicator or the chart type you changed counts; moving to another coin or interval does not. If another device saved that layout since you loaded it, goodcryptoX asks: **Overwrite** it, or **Save as new**. |
| Save as new layout... | Asks for a name and makes a new layout; the chart follows the new one from then on. Two boxes, both off: **Save Instrument** (loading the layout switches the chart to this instrument) and **Save interval**. The dialog lists the indicators the layout holds. |
| Load layout... | A list with search (from two characters); each row shows the instrument and interval it pinned, if any, and its indicators. Click a row to load it; the trash icon deletes it after a question. |
| Reset to defaults | Candles, no indicators except Volume, none of your drawings on this coin, the Hide menu back to its default (the countdown off). It asks first when this coin has drawings of yours, and says how many. |

Loading asks "Discard changes to *name*?" while the chart has changes the attached layout does not. Deleting the layout you are on keeps the chart as it is and detaches it from any name. Loading a layout that did not pin the instrument or the interval keeps the ones on screen; one that pinned them switches the chart to them (an instrument that is no longer listed is ignored). Drawings belong to their coin inside a layout: they show only while that coin is on screen, and are still saved with it.

A layout can hold up to 4 MiB; a larger one is refused with "This layout is over 4 MiB and was not saved". When the disk is full, layouts are not saved until goodcryptoX is started again.

The manual position's **Close** asks “Are you sure?” before sending. **Do not ask again** remembers your choice in this browser. Turn the question back on in **Settings › General › Trading › Confirmation dialogs › Closing a position**. This setting applies only to the chart. A position a bot holds always asks the keep or stop choice instead, whatever you chose for **Do not ask again**. A bot's Chart view does not offer manual-position Close. Changing the account or instrument before answering cancels that pending close.

## Moving a line

The order form’s price, trigger, trailing distance/start and exit preview lines can be dragged to update the form. A drop on a Solana chart updates the level in the unit of its field. Reset controls appear only for the optional Start, minimum profit, TP target and SL draft values; they never cancel a placed order. While using chart Modify, only supported actual tagged price, trigger, trailing Start and distance guides become editable; the rest of that detailed layer is hidden. A trailing distance uses the engine’s current extreme, or its recorded placement anchor while waiting with Auto Start. Older records without that anchor keep their locked guides. Existing manual TP/SL controls become draggable only while the order's Modify is open. Moving one changes its field in the form and sends nothing: a TP or SL kept in percent becomes the percent to 0.01%, and the line moves to the level that percent gives, which can sit slightly nearer the entry than where you let go. A line let go where the field's value does not change returns to that value. A field emptied or a TP/SL switched off removes its line, as in the order form. The form's Save asks once for the whole change (with its Do not ask again; Settings restores the question) and sends it; Cancel puts every line back. If the runtime refuses it, the form says so under it. Bot and DCA preview levels remain fixed and show no drag handle.

## When the chart library is missing

The TradingView library is licensed to goodcryptoX and is not part of the goodcryptoX source. Without it, the chart area says so and everything else on the screen works.

The bottom toolbar places Settings before Screenshot, following goodcryptoX 2.0’s order.

The Orders tab shows your manual orders and venue position alongside the form’s preview. You can move manual form prices; existing TP/SL orders stay fixed until the order's Modify is open, and then follow it. Bot charts show only that bot’s levels, which remain locked.

The Fit button under the chart, between Redo and Full screen, brings what is drawn into view: your position and orders, the selected order or bot, and the order form's levels while it shows. With nothing drawn it returns to the default view.

When the bottom toolbar does not fit, scroll it sideways. On a phone its buttons sit side by side, each as wide as its icon, so more of them fit before the row scrolls. Faded edges show where more buttons continue; the fades disappear at each end.

A bot chart keeps its recorded Entry and different current average price. Canceled child orders and a failed order the bot has placed again, or is about to, do not clutter a DCA bot's chart; the bot's list keeps them. A Grid's chart keeps both where they ended, a failed one as a short line with a warning. Its actual averaging children retain their admitted fill marks; the classic market-entry child and synthesized parent entry dot are omitted. You can still open an individual child’s own chart from its details.

A selected earlier bot cycle uses that cycle’s recorded side and position on the chart. Its entry must have finished before parent properties appear. The bot overview still shows the current cycle. Fill markers use the exchange’s recorded fill time when present; older records retain the time the fill was received.

Changing a Limit or waiting Stop Market order keeps its recorded old-price modification mark. The current placement begins at the recorded change time.

An attached order’s terminal chart remains visible when its selected parent has filled. An open parent retains its own drawings and configured settings, without treating its unarmed children as placed orders. This does not add closed orders to the ambient Trade view.

Attached TP/SL settings appear as muted guide rays while their parent is active. A filled parent with real attached orders uses those orders’ own drawings instead. Opening an older filled parent without attached rows retains its recorded settings guides. Their take-profit ray is green and stop-loss ray red in either theme. Every take-profit or stop-loss line on the chart reads as goodcryptoX wrote it: its role, its number when there are several take-profits, and what the line is (“TP: Sell”, “TP2: Sell” for a limit, “TP: Trigger” or “SL: Trigger” for any other type). The lines of the new-order form and of a bot read the same way. The exits of an order cancelled before it filled were never placed and draw no line of their own.

Tab and Shift+Tab move between the chart's Drawing tools / Full screen buttons and the surrounding page controls. Enter or Space activates a focused chart button.

After a Stop Limit triggers, changing its limit price keeps the previous price and change mark on the chart. The new price starts at that change; changing it before the trigger retains its waiting view.


A known bot refusal keeps its source order-state caption and warning at the recorded time and price. A bot repair order whose placement is unknown shows the warning mark and the order's normal label on the chart; its state and explanation stay in Details. The exchange’s full rejection explanation stays in Details.

Period controls and toolbar labels use the same typography as the panel. The TradingView interior keeps its existing typography.

Waiting for first candles keeps the chart’s existing waiting surface. When a Solana chart waits on the free data and no CoinGecko key is saved, the waiting line also offers a link (“Add a free CoinGecko key”) that opens Settings › Accounts › Solana at the CoinGecko key. A failed refresh keeps prior chart content grey with its notice; it does not keep a loading ring. Local form drafts remain intact. If an unexpected price-scale read error occurs before updating drawings, the previous drawings stay in place and the next update can try again. Missing or zero supplied position/liquidation prices omit those guides. Missing old trail facts never invent a clock, past path or price. Native menus and local preview controls do not have separate read states.

Focused text and number fields in the chart keep their own thin border: half-strength white in the dark theme, half-strength black in the light theme.

When you open a bot's **Chart** and edit the form, the bot's lines stay visible beside your draft. **Copy** on a bot shows your new bot's lines alone; the bot you copied stays open as its tab, and its **Chart** brings its lines back. Beside your draft, a bot's **Chart** turns only that bot's lines on and off. Returning from a bot chart to Manual restores your resting-order markers. Chart labels show full integer digits rather than k/M abbreviations.

On a narrow chart, the hovered candle header shows Volume and Close together, Change, and High/Low. Wider charts also show date/time and Open. Volume is what traded in the candle, with its unit after the figure: on an exchange the coin (or contracts, where the market counts them; a stock market states none), on Solana the US dollar value swapped in the coin's main pool.

A saved layout name accepts 50 characters. Long names in the Load list show an ellipsis; hover to read the full name.

A DCA averaging level canceled by the bot has no planned line. Once its take profit starts trailing, the removed stop loss has no planned line either. If trailing is rearmed, the stop loss returns. A move during the first trailing candle appears as a step at the start, followed by the recorded stops for later candles.

### Grid bot

Every live trailing order draws its solid path to the current candle, with its Trigger line starting there, solid when the exchange holds the order and dotted when goodcryptoX does. The path uses the order's recorded stops. After a grid's trailing exit ends, its level is dotted from placement until trailing started, then its path runs to the fill.

A Grid chart shows every level alike. On a bot's chart, a level whose size differs from the Level size shows its size at the left end of its line, and the others show none; Neutral pos. and the maximum position at the first and the last level name theirs, at the left end when no level differs and on the orders' side otherwise. The start order, bought or sold at once when the grid starts, shows as its fill. Stop and Activate mark the configured prices. On spot the grid draws its own Average; on derivatives the position line shows the account's position.

When the range moves, a level that joins it starts there, a level that leaves it ends there, and the Stop shows its current price and its earlier ones. Up to and Down to mark the limits of Follow the price. In the form preview every level is drawn alike, the one without an order too; drag Grid top, Grid bottom, Activate or either Stop to change that field; the × on Activate or a Stop clears it. With Trailing exits on, a level whose closing order will trail reads Trailing start, with its side and its distance: only the top or the bottom level, or every closing level with All levels. It reads so before the level holds an order too.

The grey dotted levels beyond the range show where Follow can take it, up to its limit or one range further. They appear in the form and the details. While waiting for a Signal, a percentage range is shown where it would stand if the signal came now.

## Reading Solana prices as an agent

The existing `snapshot` MCP tool accepts `topic: "ticks"` or `"md-state"` with `instrumentId`. The corresponding API is `GET /api/v1/topics/ticks?instrumentId=<exact-pair-id>` or `md-state` with that query. The tick's `observation.kind`, `receivedAt`, `observedAt`, provider stamp and `state`, where supplied, distinguish a reference/pool observation and its freshness. Each read releases its subscription after the first answer or timeout; 503 means not yet known. `/api/v1/chart/candles` and MCP `candles` take `view`, the chart's four views: `coin-usd` (the default), `pair`, `pair-turned` and `pay-usd`. On a crossed view, the bars divide the coins’ dollar bars period by period and keep the gaps. Solana volume stays in USD across all views. A bar with `v: null` has unknown volume. A 503 means a required series could not be read. If it includes `retryIn` (milliseconds), ask again after that long. `measure=market-cap` applies to a view that draws a coin in dollars, including the eligible stablecoin pair view. It multiplies the dollar bars by the supply used for that series. Read `supply` and `supplySource` with `GET /api/v1/coins/solana/<mint>`.

## Dragging a line on the turned view

On a Solana pair's turned view (USDC / GOOD for GOOD paid with USDC) you can drag a line as on the pair's own view, the form's planned line and an order's resting line alike: dropped at 750, a field that reads GOOD per USDC takes 750, and one that reads USDC per GOOD takes 1 ÷ 750. The pencil and the × work there too.
