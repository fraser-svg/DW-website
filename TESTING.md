# Pre-launch verification

The page is a one-action joke. If anything below fails, the joke breaks. Run the full list on a real device, not just devtools.

## Real-device checks (Patrick must do these)

- [ ] **iPhone Safari** — open the site, confirm the penny + "Pick it up" button appear instantly. Tap the button. Confirm the reveal video plays inline (not fullscreen), silently, and Calendly fades in within ~4s.
- [ ] **Android Chrome** — same flow.
- [ ] **Desktop Safari** — same flow.
- [ ] **Desktop Chrome** — same flow.
- [ ] **Desktop Firefox** — same flow.

If autoplay is blocked on any of the above, the trick is broken there. The reveal video uses `<video muted playsinline preload="auto">` and `.play()` is invoked synchronously inside the click handler, which is the iOS-friendly pattern, but real-device verification is the only way to be sure.

## Spec compliance

- [ ] Nothing on the IDLE fold is clickable except **Pick it up**. No nav, no logo link, no footer, no email signup, no cookie banner *from our domain*. (The Calendly cookie banner is a separate problem — see below.)
- [ ] Reveal video is silent and ≤4 seconds.
- [ ] Calendly appears inline. No redirect. No new tab.
- [ ] On 375px width, no horizontal scroll. Penny + button both above the fold.
- [ ] Cold time-to-Calendly under 6 seconds end-to-end (land → button visible → click → video → Calendly visible).

## Cold-user test

- [ ] Hand the URL to someone who has never seen the page. Watch them. They should never look confused about what to do. If they hesitate, the page is broken.

## Known issue: Calendly cookie banner

Calendly injects a OneTrust cookie banner *inside* its iframe. We can't CSS-hide it from outside the iframe. On mobile it currently covers ~60% of the booking widget on first load.

To suppress it:
1. Log into the Calendly account (`fraser-lfgtomarket`).
2. Check whether the plan supports "remove Calendly branding" / OneTrust banner suppression — this is a paid-tier feature on most Calendly plans.
3. Enable it in the admin panel.

If the plan doesn't support it, the options are: upgrade the plan, or switch booking provider (Cal.com, Savvycal). Both are post-launch decisions.

## Performance

- [ ] On Chrome devtools "Fast 3G" throttle, click → first frame of reveal video is under 500 ms. (The reveal video is ~300KB and preloaded, so this should be comfortable.)
- [ ] On Chrome devtools "Fast 3G", land → Calendly visible total under 6 seconds.

## After-click leaks

The spec allows nav/footer/logo to appear *after* the video has played once. The current build does not add any such chrome — the Calendly widget fills the viewport and that's it. If we add a footer later, it must only render when `state === 'BOOK'`.
