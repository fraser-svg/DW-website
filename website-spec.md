# Penny-Drop Landing Page — Build Spec

The cold-outreach letter ends with a one-line PS pointing the reader at `deanandwiseman.com`. A real penny is in the envelope. The landing page is the second half of the trick: the reader arrives, sees a penny, clicks "Pick it up", watches a short video, and the Calendly booking widget appears.

The whole point is that the physical penny in the envelope and the digital penny on the screen close a loop across two mediums. The reader finishes the joke themselves, which is exactly the behaviour we want — Cialdini commitment-and-consistency plus the Zeigarnik open loop plus the IKEA effect, all in one click.

## What the page must do

1. Reader lands on `deanandwiseman.com` (or `/penny` — TBD).
2. The fold shows a single, large image of a penny dropping or sitting on a clean surface. No other content visible above the fold. No marketing copy. No headlines. No stats.
3. One button. Label: **Pick it up**. The button is the ONLY clickable element on the page until the video finishes. No nav, no logo link, no footer, no menu, nothing. Anything the reader can click on is a leak in the funnel.
4. On click: the button is replaced by a short video of the penny being picked up. ≤4 seconds. Silent. Plays inline.
5. As the video ends, the Calendly widget fades in directly underneath, **embedded inline**. No redirect to calendly.com. No new tab. No "Book a call" intermediary button. The widget appears and the reader can pick a slot in the next click.
6. After the video has played once, the standard site nav / footer / logo links may appear — but not before. Until the click, the page is a one-action page.

## Hard rules

- **One clickable element.** The "Pick it up" button is the only thing clickable on the page until the video finishes. No header nav, no logo home-link, no cookie banner with dismiss, no footer, no email signup, no social icons. Anything clickable that isn't the button is a leak.
- **Silent autoplay-safe.** The reveal video must be silent and use HTML5 `<video autoplay muted playsinline>` so iOS Safari does not block it. Test on iOS Safari, desktop Safari, Chrome, Firefox, and Android Chrome before shipping. If autoplay is blocked anywhere, the trick is broken there.
- **≤4 seconds.** Anything longer and the reader bails before the payoff. The cut should be: button click → penny is picked up → reveal Calendly. No splash, no logo bumper, no fade.
- **Calendly embedded inline.** The widget is on the same page, not a redirect. The transition from video-end to widget-appearance must be instant or near-instant — any delay between the click and the booking ask, and Cialdini's commitment effect dissolves.
- **No marketing copy on the fold.** No "Welcome to Dean and Wiseman", no value proposition, no testimonials, no trust badges, no logos. The page's content is the penny and the button. The letter has already done the persuasion.
- **No cookie banner before the click**, if at all legally possible. If a banner is required by law, it must be a single dismiss button and must not visually compete with "Pick it up".
- **Mobile first.** Most solicitors will read the letter at their desk and tap the URL on their phone. The page must be perfect on a 375px-wide screen. Penny image and button both fit above the iPhone fold without scrolling.

## Why each rule exists

- *One clickable element* — the moment a reader can click anywhere else, the Zeigarnik open loop closes on the wrong target. The whole psychology is "you have one job: pick up the penny".
- *Silent autoplay* — sound forces a delay (the user reaches for the volume) and breaks the spell. The video is a 4-second visual joke; sound is friction.
- *Inline Calendly* — the gap between intention and action is where bookings die. A redirect introduces a load, a new domain, a new layout, and a new mental model. The reader needs to be picking a slot before they have time to second-guess showing up.
- *No copy on the fold* — copy on the fold introduces a reading task. Reading tasks delay the click. Delays kill the joke.
- *Mobile first* — paper letter, phone in pocket. The phone is where the click will happen.

## Things explicitly forbidden

- "Book a call" buttons that are not the penny button
- Newsletter signups, lead magnets, or popups
- Any text that explains the penny ("the penny dropping is a metaphor for...")
- Any reference to Calendly before the video finishes
- Multiple penny images, multiple buttons, multiple actions
- Auto-play with sound
- Loading spinners ≥ 0.5 seconds between click and video start

## Verification before launch

- Open the page on iPhone Safari, Android Chrome, desktop Safari, desktop Chrome, desktop Firefox. Confirm autoplay works on each.
- Confirm the only thing clickable above the fold is the "Pick it up" button.
- Confirm the video is ≤4 seconds and silent.
- Confirm the Calendly widget appears inline, not as a redirect.
- Confirm the page works on a 375px width without horizontal scroll.
- Time the full reader flow (land → click → video → widget visible). Should be under 6 seconds end to end.
- Have someone who has never seen the page click it cold, and watch them. They should never look confused about what to do.

## Open questions

- Should the URL be `deanandwiseman.com` (homepage = penny page) or `deanandwiseman.com/penny` (dedicated page, homepage stays normal)? This determines whether the rest of the site needs a separate entry point.
- Calendly account, slot availability, and meeting type (15 min intro vs 30 min consult) — to be confirmed by Patrick.
- Tracking: do we want UTM-tagged URLs per lead (so we can tell which letter triggered which booking) or a single shared URL with an "I got your letter" question on the Calendly form?
