# Cases: what happened to an order or a bot

A **case** is goodcryptoX's own record of what happened to one order or one bot: the rows goodcryptoX's ledger holds about it, what goodcryptoX and the exchange said to each other around it, what was live on the account at that moment, and a small header. It is what **Open** shows you in Reports to goodcryptoX, what your AI agent reads, and what **Send to goodcryptoX** sends us. Its exact shape is [`case.schema.json`](../schemas/case.schema.json); the routes are in [Local API](../runtime/api.md).

## Reading one

- **From the API**, with any key: `GET /api/v1/cases/order:<order id>?timeline=en` or `GET /api/v1/cases/bot:<bot id>?timeline=en`. The ids come from the `orders` and `bots` snapshots. The case is built when you ask and nothing is written. `GET /api/v1/cases` lists the cases goodcryptoX stored (the ones sent, or held).
- **From an AI agent** (`gcx mcp`): the tools `cases` and `case` do the same.
- **From the panel**: **Send to goodcryptoX** in Settings › General › Privacy & security › Reports to goodcryptoX, and the same button on a notice of the app, build a case of the whole app; a case of one order or one bot comes from the API and the agents' tools above. It builds the case when you press it and shows when it was built, the version of goodcryptoX, and the timeline with your accounts' own names where the API shows their ids; a note says when the size limit left rows, exchanges or price ticks out, or when the record of the traffic no longer reaches back (an order older than 7 days, or less when the Logs size set in Settings › Installation › Storage is reached first). Nothing is kept until you send it.
- **The timeline** is one line per step in time order. A step of an order reads `case.row.<kind>` (see [the row kinds](rows.md)); a message goodcryptoX and the exchange exchanged reads "goodcryptoX → Hyperliquid: order" or "Hyperliquid → goodcryptoX: order 200", followed by what the answer meant when it was a failure (see [the answers](errors.md)).

**Runtime state:** `GET /api/v1/cases/runtime?timeline=en` builds goodcryptoX's state and recent log without storing anything. Settings › General › Privacy & security › Reports to goodcryptoX has **Send to goodcryptoX** even with automatic reports off. Its timeline is the open warnings, and its snapshot covers all accounts. `POST /api/v1/cases/runtime/send {note?}` stores and sends it with the same personal scope as any other send.

**Local Solana diagnostics:** In Reports, a verified signed-in panel on the computer running goodcryptoX can turn on **Collect local Solana diagnostics**. This defaults to off, including on an upgrade from a retry-only preference. It is independent of automatic reports. The panel shows recent unusual RPC reads separately from order retry evidence and individual reports. A read lists the method, the number of requests, whether another provider was tried, elapsed time rounded to 50 ms and capped at 60 seconds, and recovered, failed or unknown. The details are kept in memory for up to 15 minutes, with up to 32 reads and eight per rolling minute. Turning the switch off clears the details.

For the verified local panel, `GET /api/v1/cases/solana-reports` can include `localRpcReads` and `localRetryDiagnostics` alongside the ordinary `case`. The two fields are outside the sent payload and are unavailable to paired or scoped callers. Each row uses an independent panel-only display key and carries its remaining lifetime in milliseconds. It contains no wallet, order, signature, request argument or provider URL. Other case views contain only their ordinary case and metadata.

Local retry details can follow a finalized Orca Whirlpool 6038 or Meteora DLMM Pro 6020 failure. When the following attempt can be matched, Reports shows its preparation and outcome as evidence arrives. The local API also distinguishes a retry after an unclassified failure (`unknown-retry`) from its backup route (`unknown-fallback`).

## What a case holds

| Part | What | Never |
|---|---|---|
| `header` | goodcryptoX's version, the system and Node versions, a random number that stands for your goodcryptoX (`install`), the window it covers, whether the traffic log still reached back that far (`wireKept`), what was trimmed to fit | your install id, your addresses |
| `accounts` | each account as `a:<gcx's own id of it>` and its kind (main, sub-account, vault, API wallet) | its address or its name |
| `rows` | the order's (or the bot's) own rows from its creation if that was within 24 hours, else from 10 minutes before its end; the account's other fills, position reads, gaps and drains from 2 minutes before; the coin's prices, the last of each 5 seconds and the one before each send | balances, margin, account values, labels, Telegram ids |
| `exchanges` | each request and answer about the account, as it went or came, with the replacements below; the exchange's reads of balances and limits only as their shape | signatures, addresses |
| `runtime` (requested runtime cases only) | shell and browser family, memory and processor use, uptime, free disk, open warning texts and up to 1,000 redacted log objects | keys, current names, folder paths or network addresses; an earlier account name can remain |
| `snapshot` | every open order (including a bot’s resting children), bot and position of the account, sizes in coins | balances, margin, profit in dollars; a liquidation price on a cross position |

**Replacements**, the same in every part: an address goodcryptoX knows becomes `a:<id>`, one it does not `a:unknown1`, `a:unknown2`…; goodcryptoX's public builder address stays. A signature is `<stripped>`, a transaction hash `<stripped>`, a 64-digit hex string `<hex64>`, any other run of 32 letters, digits or base64 signs (`+ / = _ -`) `<long>` (goodcryptoX's own ids, client order ids and references are kept), a dollar figure in a text `$<n>`, a home folder `~`, and Hyperliquid's address-budget refusal is cut after its first words. A case is at most 1 MiB; an answer over 256 KiB is kept as its shape and size only.

The runtime case has no journal rows, exchange traffic or `wireKept`. Its log is read from the end of the daily files, at most 2 MiB, in 64 KiB chunks. Unknown log fields keep only their type; absolute folder paths keep the last segment. Oldest log lines are cut first to fit the 1 MiB budget, with the person’s note and stored id already counted, and `header.trimmed.log` names how many were left out. A torn line keeps only `{kind: "torn", bytes}`.

**The last check.** Before a case is stored to be sent, goodcryptoX reads it once more for any `0x` address of 40 hex digits (other than the builder's) and any address it knows. If one is found, the case is kept on your machine as **held** and never sent. Our server runs the same check.

## Sending one

In the panel, **Send to goodcryptoX** sits in Settings › General › Privacy & security › Reports to goodcryptoX, and under a failure notice while automatic reports are off. It opens the case with a line of your own (up to 500 characters; never a key or a passphrase), the size, **See what will be sent** (the case as it will travel), and a question first that says what leaves your computer, in the [privacy policy](../../legal/privacy.md)'s words. The answer is shown as it came: sent, not sent yet (our server did not answer; **Send again** works while the view is open), held (an address was found; it stays on your computer) or refused (with our server's words).

"Send to goodcryptoX" (or `POST /api/v1/cases/<id>/send` with your own line) stores the case and sends it at once: `sent`, `waiting` (our server did not answer: send it again later), `held` or `refused`. Only you can send one; an access key cannot. A case kept as `waiting` is posted again by `POST /api/v1/cases/<its c: id>/send` (the id is in `GET /api/v1/cases`, and Settings › General › Privacy & security › Reports to goodcryptoX lists it with **Open** and its Send). The case stays in your data folder for good. Cases are pseudonymous, not anonymous: order ids and exact sizes can be matched to an address against public exchange records where available ([privacy policy](../../legal/privacy.md)).

## Cases goodcryptoX opens by itself

Unless you turn reports off (Settings › General › Reports to goodcryptoX), goodcryptoX opens a case by itself when something goes wrong, and sends it a few minutes after it settles. `header.origin` is `auto` and `header.trigger.kind` says what opened it:

| `trigger.kind` | What happened | About |
|---|---|---|
| `rejected` | The exchange refused an order, or goodcryptoX refused to send it (a coin not offered, a market order it could not price); `class` and `pattern` say which refusal ([the answers](errors.md)) | the order |
| `unknown`, `not-placed` | an order's result is not known and goodcryptoX cannot settle it by itself within two minutes; the exchange proved it never placed it (a swap goodcryptoX sends again on another route is not one) | the order |
| `exchange-error` | a leverage or margin change, an external order's cancel or the referral line refused, with its class | the account |
| `notify-alert`, `notify-page` | goodcryptoX sent you an alert or a page (`template`: which message) | the order, the bot, or goodcryptoX itself |
| `journal-only` | goodcryptoX noted something it did not expect: an answer for a send it never made (`unknown-send`), a change to an order the exchange refused (`modify-rejected`), or a fill that carried no goodcryptoX fee where one was due (`fee-missing`: the first such fill of an account each UTC day; a buy on a spot market is not one) | the order |
| `crash` | goodcryptoX stopped without its stop: `crash` holds the error when it was an error in goodcryptoX | goodcryptoX itself |
| `refusal` | an answer or a stream message from the exchange goodcryptoX could not read (`status`: which) | the account |
| `unreachable` | The exchange did not answer for two minutes | the account, or goodcryptoX itself |
| `cut` | a price bound cut an order short: an immediate order filled only in part, or the rest sent again | the order |
| `approval-error` | The exchange refused an approval your wallet signed (the API wallet, the builder fee) | the account |
| `bot-stuck` | a bot is still Stopping or Launching five minutes after it began (`status`: which; `pattern`: the bot's kind and step) | the bot |
| `own-connection` | this computer's own connection dropped: two or more unrelated services (exchanges and other services) did not answer at all within ten seconds of each other. One case for the drop; the reports those services' failures would have made (an exchange that did not answer for two minutes, a Solana request with no answer) are not made | goodcryptoX itself |

**Joining.** The same kind, class (or reason) and pattern on the same order, bot or account joins the case while it is open: `trigger.occurrences` counts them. Of one kind, class and pattern, at most 20 cases are opened in a UTC day; past them an occurrence joins the day's last case as `trigger.more` (on one already sent, it is counted beside it in the list's `more`). A case closes 2 minutes after its last occurrence once none of its order's sends has an unknown outcome, or 30 minutes after it opened, and is then built with each row's sentence (`say`). A command the API refuses (a 422) opens no case; nor does a planned stop or update, or anything on a demo account. In `GET /api/v1/cases` a case still open has `sending: "collecting"`; a closed one waiting has `sending: "queued"` (sent by itself), `"off"` (closed while reports were off) or `"skipped"` (past the backlog of 500 or 50 MB): those last two go only when you press Send.

**The daily usage record** is not a case: `GET /api/v1/usage` lists each one built (or, with reports off, the daily sign that goodcryptoX exists) with where it stands, and the random number that stands for your goodcryptoX ([pulse.schema.json](../schemas/pulse.schema.json)). Even with reports off, goodcryptoX tells us when one of its orders fills without our fee, once a day per account, without saying who you are.

With reports on, each daily record also counts the accounts you added on each exchange that day (UTC), with no names or addresses.

With reports on, each daily record also says, for each service goodcryptoX uses and each kind of request, how many requests it made, each counted on the day (UTC) its answer came or it failed, how many the service turned away for its rate limit, the longest a request waited before it went out, whether your own key was used, and which version of goodcryptoX made them; never an address, a key, a coin or an id.
