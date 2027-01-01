# Updates

goodcryptoX updates itself, on a Mac, on Windows, on a Linux desktop and in Docker on a NAS or a server.

## Versions and builds

A fix or a small addition raises PATCH (3.0.1, 3.0.2); a new capability such as another bot or exchange raises MINOR (3.1.0 brought the Grid bot); a new generation raises MAJOR. Between two versions every update raises the build only, and machine stamps retain that build (6731). Every release a person notices has What's new. An internal change nobody notices can raise only the build count, silently, with no notes.

People see all three parts of the semantic version: **3.0.0**, **3.0.1**, **3.5.6**. Installation shows the version, the actual running tier and the recorded installed-build day; The menu, update notices, What's new, Version history and published release titles use the same three-part rule. Machine stamps, comparisons, release tags, disk-image names and Docker tags keep their build numbers. `gcx status`, reports and cases retain the full stamp where required. A healthy build-only update still has no Dashboard notice; a failed installation or withdrawn build keeps its existing runtime notice and recovery action.

## Internal, Beta and Everyone

Each build of goodcryptoX is published in up to three lists on GitHub: **Internal** (goodcryptoX's own team; a private list, which an Internal copy reads with a token placed once in its data folder) first, then **Beta** (testers) or straight to **Everyone**, both public pages. The copy you download carries the name of its list. If you are on Beta, you also get every release that goes to everyone. Automatic updates install only newer builds; taking an Everyone release keeps your Beta choice. Your data folder keeps the highest list you ever ran (`install.json`). A build made before the lists existed belongs to Everyone.

**Switching lists.** Where your data folder has run a higher list than Everyone, Settings › General › For developers › **Updates from** shows the lists up to that one, whichever you run now. Pick one and goodcryptoX asks once, installs that list's latest build, newer or older than yours, and restarts in a few seconds (`gcx tier beta` does the same in a terminal). Each list shows its current build: the version, the build number and when it was published. From then on updates follow your choice (Beta includes Everyone’s releases), and only newer builds; a build you name (`gcx tier beta 15795`) below its list's latest stays until a build newer than that latest is published. Your data folder is kept. From 3.3.2 on, goodcryptoX doesn't switch to a build below 3.3.2, so a list whose latest build is still below it can't be picked yet. Going to an older build, the line before the restart says so: stops for newer features are not sent until you update, and goodcryptoX does not page about them. In Docker the image is the program: the row, and `gcx tier`, show the line to put in `compose.yaml`, the list's image with its tag; `docker compose up -d` then runs it (a build named with `gcx tier` stays until you set the list's tag again).

## What goodcryptoX checks, and what it sends

goodcryptoX asks GitHub, where goodcryptoX is published, for the latest release of its list (Beta also checks Everyone) when goodcryptoX starts and when you open it in your browser, if it has no answer yet, its last check failed more than a minute ago, or its last answer is older than its interval; and while goodcryptoX runs it asks by itself every hour (every 5 minutes on an Internal version), whether a page is open or not. A check that failed is not repeated at every read, and no page says so until no check has got an answer for a day. The request carries nothing about you or your accounts: no version, no identifier, only the word goodcryptoX as the program's name. GitHub sees your IP address, as any website does. The answer is kept in your data folder (`updates/check.json`), so after a restart Settings shows it at once. See the [privacy policy](legal/privacy.md).

If goodcryptoX keeps stopping soon after it starts, it waits up to 5 minutes before each new try, and a newer build that's out by then goes in during that wait, checked the same way as every update. This doesn't apply to a server set to one fixed build or to an install with a protected recovery version.

If goodcryptoX keeps restarting and Telegram is linked, it sends you one message, and one more once it has been running again for 30 minutes. It also sends us one report with the error lines and no account data, even with automatic reports off, and one more a day later if it's still restarting.

## Updating on a Mac: by itself

Automatic downloads for Everyone and Beta releases are spread over a window of up to an hour. Urgent releases skip that wait. goodcryptoX downloads the part for your Mac's chip (Apple silicon or Intel, about half the size of the app in the download from the website) and checks it (its checksum against the release's list signed by goodcryptoX's release key, its version and build number, and the signature on the app). If goodcryptoX closes, your computer sleeps or unpacking takes too long, the next try goes on with what it already downloaded and checks it again. It installs by itself **when none of your stops is near the price**: a trigger goodcryptoX watches within 1% of the last price (or an unreadable watched price during its wait) holds it until a later check. Where two triggers of one bot are less than 3% apart, or an order trails by less than 3%, the update waits only within a quarter of that distance. Orders resting on the exchange keep working during the restart and do not hold it; an open page does not hold it either. Press **Update** to install at once. Before installing, goodcryptoX checks GitHub (either asking again or using a recent check when cached): a check that detects the build was withdrawn drops the staged build, though an already downloaded build can still install if GitHub cannot be reached or if a cached check predates the withdrawal. Installing means: goodcryptoX finishes what it is doing (no new orders start; orders already on their way to the exchange are settled first, for at most 30 seconds), restarts as the new version in a few seconds, and the number in the menu bar and in Settings › General › Installation changes. Your orders on the exchange stay where they are, your bots go on, your data folder is kept, and the new version picks up from where the old one stopped. A tab you open again, or one that stayed open in the background, reloads by itself once when it reconnects to the new version.

While goodcryptoX restarts, a stop-loss goodcryptoX holds itself is not watched (the [terms](legal/terms.md) say the same): however long the restart takes, a stop whose price is still past it when goodcryptoX is back fires on the coin's first trade, and one whose price was crossed and came back stays in place ([After goodcryptoX was off](trading/missed-orders.md)).

If an update held a Solana DCA trailing take-profit before it was sent, goodcryptoX starts a fresh trail once it confirms the order was unsent, the cycle still holds the position and the first fresh price arrives after reconciliation. The fresh trail uses the current position size and the bot's activation and stop-loss rules. If that first price is already at or past the stop-loss that this recovery brings back, the stop appears in repair. A trade back on the safe side arms it for a new crossing. If the first price is on the safe side, the stop can react to the next crossing, even if both prices arrive together. If the original sale may have reached the venue, goodcryptoX checks its outcome. Once the outcome confirms zero execution, you can retry it from the repair item if it still belongs to the current cycle. The original order remains in the cycle history after recovery.

**If the new version does not run.** goodcryptoX keeps the previous version in your data folder until the new one has run for five minutes (or until goodcryptoX next starts, if you quit it sooner). If the new one stops with an error before that, or cannot start at all, goodcryptoX puts the previous one back and starts it, and Settings › General › Installation says so. If the new version could not be installed at all (for example, goodcryptoX may not write to your Applications folder), the version you had keeps running and Settings shows the failure with a reason in its tooltip. Either way goodcryptoX skips that build in automatic updates. If Settings offers **Try again**, press it to install now. A newer build than that one is downloaded as usual. The previous version opens your data as the new one left it and keeps running. What only the new version knows it cannot read: orders resting at the exchange keep working, but a stop or order of such a feature that goodcryptoX itself held is not sent until the new version runs again, and goodcryptoX pages you once if it skipped any such record.

Settings › General › **Installation** shows your version and when it was installed.

- **Running** is the usual status. Checks and downloads happen in the background.
- **Update available: 3.0.1** appears with **Update**. Press it to install now.
- **Updating…** appears when the update is about to restart goodcryptoX. The Dashboard and the connection line use the same words. During a restart, your phone says **Updating…**, as the panel does.
- **The update didn't install** appears on Installation and the Dashboard. Open the tooltip for the reason. **Try again** appears when you can install the update now.
- **Can't check for updates since 28 Dec** appears when no check has got an answer for a day or more. It goes away by itself after the next check that does.
- **Version 3.0.1 has a problem: go back to the previous version** appears when the running build was withdrawn. On a Mac, **Go back to 3.0.0** installs the previous version.

The Dashboard also shows **Update available: 3.0.1** when a version is ready to install and waiting for a quiet moment. Once the new version is running, **Since you were last here** says **goodcryptoX updated to 3.0.1. See What's new in the app** with **What's new**, or, after a new build of the same version, **goodcryptoX 3.0.1 updated: bug fixes**, and your Telegram gets the same words once ([Telegram](notifications/telegram.md#after-an-update)).

## Updating on a Linux desktop: by itself

On a Linux desktop set up with `./gcx install`, goodcryptoX updates itself as on a Mac: it downloads the new build (one file for both kinds of computer, x64 and ARM), checks it against the release's list signed by goodcryptoX's release key, waits for the same quiet moment, finishes what it is doing and restarts as the new version within about 10 seconds. Settings › General › Installation shows the same lines and the same **Update** and **Try again**.

The previous version stays beside the program, in `~/.local/opt/gcx.old`, until the new one has run for five minutes. If the new one stops with an error before that, or cannot start at all, goodcryptoX puts the previous one back, starts it and Settings says so, as on a Mac. To put the previous one back yourself during those five minutes, from a terminal (add `--data <folder>` if you gave one at install):

```
~/.local/opt/gcx.old/gcx update undo
```

## Updating on Windows: by itself

As on a Mac: the same quiet moment and the same Settings lines. goodcryptoX downloads only the part for your PC (Intel or AMD, or Arm) and checks its checksum against the release's list signed by goodcryptoX's release key. If a new version does not run, goodcryptoX puts the previous one back by itself (it keeps it beside the program until the new one has run for five minutes), Settings says so, and that build is not installed again by itself.

## Going back to the previous build

On a Mac, on Windows and on a Linux desktop, a new version that does not run in its first five minutes is replaced by the previous one by itself. If a build gives you trouble later, you can go back to the one before it from Terminal, as long as that one is 3.3.2 or newer. Some updates change what is kept in your data: once such a version has run for five minutes, goodcryptoX does not go back to the one before it, and the only way back is by hand, with a copy of your data folder made before the update. On a Mac, with goodcryptoX running:

```
/Applications/gcx.app/Contents/MacOS/node /Applications/gcx.app/Contents/Resources/app/gcx.mjs rollback
```

On Windows, in a Command Prompt:

```
"%LOCALAPPDATA%\Programs\GCX\app\node.exe" "%LOCALAPPDATA%\Programs\GCX\app\gcx.mjs" rollback
```

On a Linux desktop, `gcx rollback` does the same.

goodcryptoX downloads the previous published build and checks it as it checks an update: its checksum against its release's list signed by goodcryptoX's release key, and on a Mac also its version and build number and the signature on the app. Then it says how many of the stops and trails it watches itself will be unwatched for a few seconds ("2 internal stops and trails will be unwatched for a few seconds."), finishes what it is doing (no new orders start; orders already on their way to the exchange are settled first, for at most 30 seconds) and restarts as that build. It never goes to a development build, to a build that was never published, or to one that was withdrawn. From 3.3.2 or newer it never goes below 3.3.2. A development build does not go back at all: install a release by hand.

**What goes back: only the program.** Your data folder stays exactly as it is: the history, bots, settings, accounts and API wallet keys, the logs and the copies goodcryptoX keeps before a database change. Nothing is deleted and nothing is restored. The older build reads your data as the newer one left it. What only the newer build knows it skips, and goodcryptoX pages you once: orders resting at the exchange keep working, but a stop or order of such a feature that goodcryptoX held itself is not sent until the newer build runs again. On an account held because of newer-version records, trying to launch or change a bot shows "Update goodcryptoX to trade on this account" until you update again.

Afterwards goodcryptoX does not reinstall the build you left by itself: Settings › General › Installation offers it with **Try again**. A build newer than that one installs as usual.

**An older build.** Add its build number, the number in brackets in Settings › General › Installation (`… gcx.mjs rollback 2290`). goodcryptoX goes only to a published build older than the one running, and warns first: "Builds older than the previous one may not understand rows this version wrote; what they skip is paged, and the stops goodcryptoX held for it are not sent." If that build cannot open your data at all, it stops at once and goodcryptoX puts the newer build back by itself, as after an update that did not run: Installation still shows the newer build's number, and the log says why.

**An older version installed by hand.** Don't install an older goodcryptoX over a newer one, from a download or with an old tag in `compose.yaml`. Once 3.3.2 or newer has run on your data for five minutes, a version below 3.3.2 does not start on it. The menu bar then says "goodcryptoX cannot start: see the log", and in Docker the container keeps restarting. Your data is safe, and orders resting at the exchange stay there, but the stops, trails and bots goodcryptoX runs itself wait. Install the newer version again and everything carries on.

In Docker on a NAS or a server, `docker exec gcx gcx rollback` (or `docker compose run --rm gcx rollback` while the container keeps restarting) asks nothing of the running goodcryptoX: it prints the line to put in `compose.yaml` in place of the image line, such as `image: ghcr.io/goodcryptoapp/gcx:3.4.0-61200@sha256:9f2c…`, then `docker compose up -d` to run there. If goodcryptoX is running and that build cannot open your data, the command says so first. Your data volumes are kept as they are. While the line names a build, `docker compose pull` brings no update: to take updates again, set it back to the line the command prints last, such as `image: ghcr.io/goodcryptoapp/gcx:latest`.

## When a build is withdrawn

If a published build turns out to be broken, we withdraw it: GitHub then stops offering it for new installs, fresh update checks, and `gcx rollback`. A goodcryptoX that has already downloaded it and waits to install it drops the staged build if its next check or pre-install check detects the withdrawal, though an already downloaded build can still install if GitHub cannot be reached or if a cached check predates the withdrawal. A goodcryptoX running that build learns it at its usual check (when it starts, when you open it, and by itself every hour while it runs, every 5 minutes on an Internal version). The Dashboard and Settings › General › Installation then say:

**Version 3.0.1 has a problem: go back to the previous version** · **Go back to 3.0.0**

The button does what `gcx rollback` does with no build number (above): goodcryptoX downloads the previous published build and checks it, says how many of the stops and trails it watches itself will be unwatched for a few seconds, then finishes what it is doing and restarts as that build, at once. Only the program goes back; your data folder stays as it is. Afterwards goodcryptoX does not reinstall the withdrawn build by itself, and a newer build installs as usual. If goodcryptoX cannot go back, Settings and the Dashboard show the refusal in place of the button.

When there is no version you can go back to, the Dashboard and Settings say **Version 3.3.2 has a problem: a new version is on its way**, with no button.

goodcryptoX only says a build is withdrawn when GitHub marks that very build. A newer build published since is an update as usual, and then no such line shows; the two lines never show together.

**In Docker** the button's place holds the line to run on the machine, in the folder of `compose.yaml`: it pulls the previous build's image, by the digest our signed release names, and starts it. If the banner shows no line, there is no build you can go back to: don't pull, and wait for the next version. If your `compose.yaml` names a build instead of `latest`, the banner also says which tag to put there (such as `3.4.0-61200@sha256:9f2c…`).

## What's new

The first time you open goodcryptoX after a new **version** (not after a new build of the same one), a window says "What's new in 3.0.1" with a short list; **OK** closes it. It shows once per browser: the browser remembers the last version it showed. On your first visit to goodcryptoX in a browser it shows nothing. Settings › General › Version history keeps every version's list.

## On a NAS or a VPS (Docker)

goodcryptoX's `compose.yaml` runs a small updater beside it, from the same image. It looks for a newer goodcryptoX as often as a Mac does. Ordinary Everyone and Beta releases can wait up to an hour after the updater finds them. Urgent releases skip that wait. When an update is due, it waits for the same quiet moment as a Mac (no trigger goodcryptoX itself watches near the price, asking again at the next scheduled cycle), lets goodcryptoX finish what it is doing (up to 60 seconds), then starts the new image on the same volumes; the new version picks up where the old one stopped. Settings › General › Installation shows **Update** when a new version is out, to take it at once. It starts only an image it has checked against goodcryptoX's signed release, the same check a Mac makes. If it cannot check an image, it tries again at the next check. If an install fails, **The update didn't install** shows the reason in its tooltip. The updater never goes back to an older build by itself, and a `compose.yaml` that names a build (such as `3.0.0-2312`) stays on it. It can manage the machine's Docker containers, which is how it restarts goodcryptoX; it has no network of its own.

A `compose.yaml` from before the updater has none: take the new one once, or install each version yourself. Installation and the Dashboard then show **Update available: 3.0.1** and the line to run on the machine, in the folder of `compose.yaml` (with `sudo` where Docker needs it), such as `docker pull ghcr.io/goodcryptoapp/gcx@sha256:9f2c… && docker tag ghcr.io/goodcryptoapp/gcx@sha256:9f2c… ghcr.io/goodcryptoapp/gcx:latest && docker compose up -d`. Copy the whole line. The long `sha256:` part is the digest our signed release names for that version, so Docker can only bring that exact image.

They show it only for a version that can open your data folder. Docker stops goodcryptoX (it finishes what it is doing first, for up to 60 seconds), starts the new image on the same volumes, and the new version picks up from where the old one stopped. `docker exec gcx gcx update` prints the same line; `gcx update download` refuses there, since there is nothing to download by hand. For a version from before our releases named a digest the line is `docker compose pull && docker compose up -d`, and the command says that a tag can be moved to another image. There is no automatic going back: a version that does not start is restarted by Docker again and again, and `docker logs gcx` says why. Don't put an older tag in `compose.yaml` by hand: [an older version may not start on your data](#going-back-to-the-previous-build). `docker compose run --rm gcx rollback` prints the line for a build you can go back to, or says there is none.

## On a Linux server without Docker

The Linux download is made for a desktop; a server without Docker has no goodcryptoX of its own yet, and no program there swaps goodcryptoX for you, so goodcryptoX never replaces itself there. Instead:

```
gcx update             # is a newer release out?
gcx update download    # download it for this system and check it against the release's checksums
```

`gcx update download` puts the file in your data folder, under `updates/download/`, prints where it is, and says what to do: stop goodcryptoX (`gcx stop`), unpack the file over the folder goodcryptoX runs from, and start goodcryptoX again. Your data folder is kept; the new version updates what it stores when it starts. Linux builds follow the same lists as every other computer: a list's download is there once a build has been published in it; until then, the download says the release has none for this system.
