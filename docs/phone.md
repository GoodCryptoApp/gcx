# Phone access

goodcryptoX does not run on your phone. It runs on your computer, NAS or server, and your phone connects to it at my.goodcrypto.app: it can view your accounts and orders, and can trade when you allow it. Your other computers connect the same way.

At home, [add your phone at the machine's own address](install/mac.md#your-home-network) to open goodcryptoX without our relay; the steps below use our relay, which also works away from home. A wallet connects at the home address as it does anywhere else; a phone wallet scans the QR code.

If you open the home network address in a browser that has not been added, the page says: "To open goodcryptoX in this browser, use the home link from Settings › General › Devices on a device where it is open."

## Connect a computer or phone

The first device signs in where goodcryptoX runs:

- **On a Mac, Windows or Linux computer**, goodcryptoX opens in that computer's browser at its first start. After that, **Open the dashboard** in its menu-bar or tray icon opens it, or **goodcryptoX** in Linux's applications menu ([Mac](install/mac.md#start-goodcryptox), [Windows](install/windows.md#start-goodcryptox), [Linux](install/linux.md#start-goodcryptox)).
- **On a server or a NAS**, open the link from its log in the browser on your computer or your phone, and create a passkey ([rented server](install/server.md#sign-in), [your own server](install/own-server.md#sign-in), [NAS](install/nas.md#sign-in)).

Every device after the first is added from one that is already in: [Pair a device](#pair-a-device). A browser that already has your passkey, synced by a password manager, signs in with it.

## Pair a device

On a device that is already in, open Settings › General › Devices and press **+ Add** on **Add a device**. It shows a QR code, and under it the same link with **Copy**. Scan the code with your phone's camera, or open the link on the other device, and confirm once with your face, fingerprint or screen lock.

From then on, the device opens goodcryptoX at my.goodcrypto.app, from its bookmark or home-screen icon, and signs in the same way, no link, no code.

For an alert's **Open** link, see [Opening goodcryptoX from a message](telegram.md#opening-goodcryptox-from-a-message), including Telegram's one-time browser setting.

A device with no passkey for goodcryptoX (never added, added in another browser, or its passkey deleted) shows **Unlock** and, once its passkey sheet comes back empty, a line under it that says how to add it from a signed-in device, as above.

The link works once: it dies the moment a device uses it, or when you close its dialog, so keep it open until the other device is in. It also expires after 10 minutes; for a fresh one, press **+ Add** again. On a server, the first device comes from the link in its log ([Sign in](install/server.md#sign-in)).

Adding a device makes a passkey on that device. Its browser asks where to keep it: on the device itself, on your phone (the browser shows a QR code for the phone's camera), on a security key that keeps passkeys, or in a password manager.

A passkey that a password manager syncs already works on your other devices, so a new device that has it often needs nothing at all; such a device has the rights of the one whose passkey it shares.

With **Ask for a passkey** on, come back to the same tab within 15 minutes of leaving it and it opens with no passkey. After that, goodcryptoX asks for your passkey again.

## The shortest way

- **A Mac, then your phone.** [Set up on your Mac](install/mac.md), then on the Mac open Settings › General › Devices › **Add a device** and scan the code with your phone.
- **A server, then only your phone.** [Set up on a server](install/server.md) and add your phone. Once your phone is added, no computer is needed: you can run everything from it.
- **A server, with your Mac and your phone.** Open the server's first link on the Mac, then add the phone from the Mac. If the phone came first, open my.goodcrypto.app on the Mac: if your passkey is on the Mac too, it signs you in; if not, press **Add a device** on the phone and open its link on the Mac.
- **Another computer.** **Add a device** on a device that is in, **Copy**, and open the link on the new computer.

## Each device is a key

The **Can trade** tooltip says “Turn this on to trade from this device. When it's off, you can still view your accounts and orders”. For a shared or borrowed phone, turn it off. Removing a device is a row in the same Settings list; it stops within a second.

**Ask for a passkey** is on by default for a device added through our relay. Turn it off and the device opens goodcryptoX without a passkey and asks once after 30 days without use. Anyone who can unlock the device can then open goodcryptoX too. [Security](security.md#your-phone-other-computers-and-agents) says what it lets someone holding the device do.

On an iPhone with **Ask for a passkey** off, open goodcryptoX from its Home Screen icon. A Safari tab may ask for the passkey again after a week away.

There is no other limit. Your keys never leave the machine goodcryptoX runs on. A device keeps goodcryptoX's own code after its first visit, so later visits open faster.

## The menu on a phone

On a phone the menu is a bar at the bottom of the screen with three pages: Dashboard, Trade and Settings. The Documentation book is at the top right of the Dashboard and of Settings and its pages.

## On the home screen

goodcryptoX is not an app from a store. Saved to your home screen, it opens and feels like one, full screen, with no browser bar. After the phone sleeps, it comes back by itself.

<details>
<summary>On an iPhone, step by step</summary>

**1.** Open my.goodcrypto.app in Safari and press the three lines at the left of the address bar.

<figure><img src="pictures/phone/01-menu.webp" alt="The address bar's menu, the arrow at the three lines" width="300"><figcaption></figcaption></figure>

**2.** Press **Share**.

<figure><img src="pictures/phone/02-share.webp" alt="The menu, the arrow at Share" width="300"><figcaption></figcaption></figure>

**3.** Press **View More**.

<figure><img src="pictures/phone/03-view-more.webp" alt="The share sheet, the arrow at View More" width="563"><figcaption></figcaption></figure>

**4.** Press **Add to Home Screen**.

<figure><img src="pictures/phone/04-add-to-home-screen.webp" alt="The arrow at Add to Home Screen" width="300"><figcaption></figcaption></figure>

**5.** Leave **Open as Web App** on, keep the name **goodcryptoX**, and press **Add**.

<figure><img src="pictures/phone/05-open-as-web-app.webp" alt="The arrow at Open as Web App, left on, and at Add" width="300"><figcaption></figcaption></figure>

The icon then works from your home screen, even from the dock, just like the old goodcryptoX app.

</details>

On Android, press **Install** on the card goodcryptoX shows you at the top of the Dashboard: the browser opens its install sheet at once. Close the card with its cross and it waits in Settings › General, until you install or close it there too.

If you do not see the card, or you closed it, use the browser's menu: open it (the three dots) and press **Install and create shortcut**. The first time, the menu may say **Add to Home screen** instead; that works too.

<figure><img src="pictures/phone/android-01-install.webp" alt="Install and create shortcut in Chrome's menu" width="300"><figcaption></figcaption></figure>

When Chrome offers **Install goodcryptoX** at the top of the page by itself, press **Install**: it is the same thing.

<figure><img src="pictures/phone/android-02-install-bar.webp" alt="Chrome's own Install goodcryptoX bar" width="300"><figcaption></figcaption></figure>

On some phones (Samsung among them) the installed goodcryptoX lands in the apps list, not on the home screen: hold its icon there and choose **Add to Home screen**.

## Questions

### Is there a goodcryptoX app for my phone?

goodcryptoX is not an app from a store: it runs on your computer, NAS or server, and your phone opens it at my.goodcrypto.app. Saved to your home screen, it opens and feels like one, full screen, with no browser bar.

### How do I add my phone?

On a device that is already in, open Settings › General › Devices › **Add a device** and scan its QR code with your phone's camera. Confirm once with your face, fingerprint or screen lock.

### Can I run goodcryptoX from my phone alone?

Yes: [set it up on a server](install/server.md) and add your phone. Once your phone is added, no computer is needed: you can run everything from it.

### Can I give a phone read-only access?

Yes. In Settings › General › Devices, turn **Can trade** off to make the device read-only. Turn it off for a shared or borrowed phone.

### Do my keys go to my phone?

No: your keys never leave the machine goodcryptoX runs on.
