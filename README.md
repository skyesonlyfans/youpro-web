# YouPro Web

Install page: **https://skyesonlyfans.github.io/youpro-web/** — open it in Safari on iOS and tap **Install YouPro Web + AdBlock DNS**.

## What this is

A web/profile version inspired by [YouProEXTRA](https://github.com/mrdrvt99/YouProEXTRA).
YouProEXTRA injects native tweaks into a sideloaded YouTube IPA; that cannot be ported to the web.
This repo ships what stock iOS actually allows:

- `YouProWeb.mobileconfig` (v2) — one profile containing both:
  - a full-screen "YouPro Web" home-screen icon (Web Clip) for m.youtube.com, and
  - system-wide AdBlock DNS: encrypted DNS (DoH) to AdGuard's **filtering** resolver
    (`dns.adguard-dns.com`, 94.140.14.14 / 94.140.15.15) with valid on-demand connection
    rules (EvaluateConnection with ActionParameters for captive/local domains, then Connect).
    It blocks ad/tracker domains in Safari and apps at the DNS level.
- `YouProWeb-DNS-Optional.mobileconfig` (v2) — the same AdBlock DNS on its own.
- `youpro-web.user.js` — companion userscript (for the Userscripts Safari extension):
  SponsorBlock skipping, Return YouTube Dislike, PiP / loop / speed buttons, Shorts hiding.
  A profile cannot install scripts or extensions; see the install page for the 2-minute manual setup.

## Honest limits

DNS blocking **cannot** block YouTube in-stream video ads or first-party ads in apps
(Instagram, X, etc.): those ads are served from the same domains as the content, so
blocking the domain would block the content. Anyone claiming a profile/DNS removes
ALL ads including YouTube's is misrepresenting how it works.

Both profiles are unsigned, human-readable XML. Read them before installing.
Remove them any time in Settings → General → VPN & Device Management.
