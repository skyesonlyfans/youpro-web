# YouPro Web

Install page: **https://skyesonlyfans.github.io/youpro-web/** — open it in Safari on iOS and tap **Install YouPro Web**.

## What this is

A web/profile version inspired by [YouProEXTRA](https://github.com/mrdrvt99/YouProEXTRA).
YouProEXTRA injects native tweaks into a sideloaded YouTube IPA; that cannot be ported to the web.
This repo ships what stock iOS actually allows:

- `YouProWeb.mobileconfig` — a configuration profile adding a full-screen "YouPro Web" home-screen icon (Web Clip) for m.youtube.com.
- `YouProWeb-DNS-Optional.mobileconfig` — optional encrypted DNS (AdGuard DoH) for ad/tracker domains. It does **not** block YouTube in-stream video ads.
- `youpro-web.user.js` — companion userscript (for the Userscripts Safari extension): SponsorBlock skipping, Return YouTube Dislike, PiP / loop / speed buttons, Shorts and promo shelf hiding.

Both profiles are unsigned, human-readable XML. Read them before installing. Remove them any time in Settings → General → VPN & Device Management.
