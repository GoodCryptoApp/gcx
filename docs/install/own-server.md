# Set up goodcryptoX on your own server

A Linux computer at home that stays on, or a server you already rent, runs goodcryptoX day and night. goodcryptoX runs there in Docker from one file: you start it in the server's terminal, then use it from your browser and your phone. Start here, or start on your computer and move it here later in one file.

Renting a new server? [Set up on a server](server.md) shows it screen by screen. A NAS at home? [Set up on a NAS](nas.md).

## What you need

- A 64-bit Linux computer or server, Intel or AMD (x86-64) or ARM (ARM64), on and online day and night.
- Docker Engine with Compose, the regular install rather than rootless, set to start with the machine: `sudo docker info` answers and `sudo docker compose version` prints a version. If not, install Docker by [Docker's own steps](https://docs.docker.com/engine/install/) for your Linux.
- At least 2 GB of memory installed, with about 1 GB left free.

On a Mac, a Windows PC or a Linux desktop you work at, the app is the easier way: [Mac](mac.md), [Windows](windows.md), [Linux](linux.md).

## Start goodcryptoX

1. Open a terminal on the server: its own console, or `ssh <user>@<your server's address>` from your computer if it runs an SSH server. The commands here start with `sudo`; leave it out if your user runs Docker without it.
2. Make a folder for goodcryptoX, download its compose file there, start goodcryptoX and follow its log. The lines stop at the first error:

   ```
   mkdir -p gcx && cd gcx &&
   curl -fsSLo compose.yaml https://github.com/GoodCryptoApp/gcx/releases/latest/download/compose.yaml &&
   sudo docker compose up -d &&
   sudo docker logs -f gcx
   ```

3. The log shows the sign-in link (below). Ctrl+C leaves the log; goodcryptoX keeps running, and Docker starts it again when the server restarts.

The file is goodcryptoX's latest release on GitHub. No `curl`, or the download fails? Save the file by hand, below.

<details>
<summary>If this does not work</summary>

Save this text as `compose.yaml` in the folder, then run `sudo docker compose up -d && sudo docker logs -f gcx`:

```yaml
services:
  gcx:
    image: ghcr.io/goodcryptoapp/gcx:latest
    container_name: gcx
    network_mode: host
    init: true
    restart: unless-stopped
    stop_grace_period: 60s
    volumes: [gcx-data:/data, gcx-secret:/secret]
  updater:
    image: ghcr.io/goodcryptoapp/gcx:latest
    container_name: gcx-updater
    entrypoint: [gcx, updater]
    user: "0:0"
    network_mode: none
    init: true
    restart: unless-stopped
    volumes: [/var/run/docker.sock:/var/run/docker.sock, /root/.docker:/docker:ro, gcx-data:/data]
volumes:
  gcx-data: {name: gcx-data}
  gcx-secret: {name: gcx-secret}
```

</details>

## Sign in

Until a device is in, the log shows a sign-in link at each start: copy the newest, open it in the browser on your computer or your phone and create a passkey with your face, fingerprint or screen lock. goodcryptoX opens at my.goodcrypto.app, and from now on that address is the way in on that device. Your other devices come next, from the panel: in Settings › General › Devices, **+ Add** on **Add a device** shows a QR code to scan; keep it open until the other device is in ([Phone access](../phone.md)).

The link works once: it dies the moment a device uses it. It also expires after 10 minutes: for a fresh one, run `sudo docker exec gcx gcx pair` on the server, which also draws a QR code to scan. The same line brings you back in if every device is lost. The link is a key: never share it or paste it anywhere else.

The link goes through goodcryptoX's relay.

<details>
<summary>If this does not work</summary>

Reach goodcryptoX through a tunnel instead; the server needs an SSH server for it. On your computer, open Terminal (PowerShell on Windows), run this line with your user and the server's address, and keep the window open:

```
ssh -N -L 8128:127.0.0.1:8128 <user>@<your server's address>
```

Then run `sudo docker exec gcx gcx open --print` on the server and open the link it prints in your browser within 60 seconds. goodcryptoX opens at `http://localhost:8128/gcx`. If the log names a port other than 8128, use that number on both sides of the line and in the address.

</details>

## At home or away

Away from home, your devices open goodcryptoX at my.goodcrypto.app through goodcryptoX's relay: the server keeps one outgoing connection to it, and the relay forwards the panel's encrypted traffic between your browser and your server. If the relay is ever gone, goodcryptoX keeps running and trading on your server, and the tunnel above still opens it.

At home, goodcryptoX can also open with no relay: turn on **Connect directly at home** in Settings › General › Devices, or run `sudo docker exec gcx gcx network on` on the server. The compose file needs no change for it. The steps are in [Your home network](#your-home-network).

A rented server is not a home network: its addresses face the internet. Keep the switch off there and use the relay or the tunnel.

## Updates and backups

{% include "../../.gitbook/includes/updates-and-backups.md" %}

## Proxy

<!-- proxy:start -->
A proxy sends every exchange connection through an address you choose, on a computer, a NAS or a server.

Open **Settings › General › Privacy & security › Proxy**, turn **Proxy On**, enter `socks5://host:port` or `http://host:port`, and press **Save**. With no saved address, Save turns it on. With an address saved, the switch saves at once; Off keeps the address for next time. The saved address masks its password; **Edit** opens it with **Save** and **Cancel**, and **Remove** clears it and turns Proxy off. An empty field shows no warning; an address that is not a SOCKS5 or HTTP address warns at the field after Save and is not saved. If the proxy needs a login, use `socks5://user:password@host:port` or `http://user:password@host:port`; encode special characters in the login (for example, `@` as `%40`). Use a proxy you trust. Existing exchange streams reconnect through it without restarting goodcryptoX. If the proxy fails, goodcryptoX alerts you; check the address and login, or turn Proxy Off to connect directly.

For a terminal or Docker installation, set `GCX_PROXY=socks5://host:port` (or the HTTP address) in its environment before starting goodcryptoX. Once you save Proxy in Settings, that choice wins over the environment, including Off. The proxy covers exchanges; goodcryptoX's relay, reports, updates and other services connect directly.

On a server or NAS, you can run a VPN through a Gluetun sidecar: add the service below to your existing Compose file, fill in your VPN provider's details, and keep goodcryptoX's `network_mode: host`. Only Gluetun uses the VPN; goodcryptoX's services stay direct. Start the updated project, then save `http://127.0.0.1:8888` in Proxy (or set `GCX_PROXY` on the `gcx` service). The proxy port is available only on this machine. The VPN provider must support the OpenVPN credentials you supply; a NAS must have `/dev/net/tun` and allow the `NET_ADMIN` capability.

```yaml
  gluetun:
    image: qmcgaw/gluetun:latest
    cap_add: [NET_ADMIN]
    devices: [/dev/net/tun:/dev/net/tun]
    environment:
      VPN_SERVICE_PROVIDER: <your-vpn-provider>
      VPN_TYPE: openvpn
      OPENVPN_USER: <your-vpn-user>
      OPENVPN_PASSWORD: <your-vpn-password>
      HTTPPROXY: "on"
    ports: ["127.0.0.1:8888:8888/tcp"]
    restart: unless-stopped
```
<!-- proxy:end -->

{% include "../../.gitbook/includes/home-network.md" %}

## Questions

### Which computers can run goodcryptoX this way?

A 64-bit Linux computer or server, Intel, AMD or ARM, with Docker and about 1 GB of free memory: a computer at home that stays on, or a server you already rent.

### Does goodcryptoX open a port to the internet?

No: it answers only on the server itself, and your devices reach it through goodcryptoX's relay or a tunnel. **Connect directly at home** opens it to your home network: keep it off on a server you rent.

### Where is my data?

In two Docker volumes on the server, `gcx-data` and `gcx-secret`: back them up together, since `gcx-data` alone cannot open your keys.

### Can I move goodcryptoX here from my computer?

Yes: set it up here first, then **Export** on your computer and **Bring** in the new panel, accounts and bots included ([Moving goodcryptoX](moving.md#to-a-nas-or-a-server)).
