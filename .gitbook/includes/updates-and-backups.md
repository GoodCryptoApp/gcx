goodcryptoX keeps itself up to date on the server: a new version installs by itself at a quiet moment, as on a Mac, finishing what it is doing first. Settings › General › Installation shows the version, and its **Update** button installs a new one at once if you do not want to wait.

If Installation shows a command in place of **Update**, run it on the server. If it says **The update didn't install**, its tooltip says why; press **Try again** when it shows.

Don't put an older version back by hand: once a newer one has written your data, the older one refuses to open it, and Docker starts it again and again. Put the newer image back and goodcryptoX starts as before.

goodcryptoX keeps your data in two Docker volumes, `gcx-data` and `gcx-secret`. Back them up together: `gcx-data` alone cannot open your keys.

A backup holds your keys: keep it private ([Backups](../../docs/security.md#backups)).
