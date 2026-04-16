# Copy Rewrite: Letter-Aligned Landing Page

## Context

Every visitor to deanandwiseman.com has received a physical "Customer Mirror" letter — a 3-page, deeply researched audit of their specific firm, mailed with a penny in the envelope. The letter's P.S. says "Ninety seconds at deanandwiseman.com explains why it is in the envelope."

The current copy was written for a cold audience. It frames D&W against "marketing agencies," educates on a generic industry problem, and re-sells the value proposition the letter already established. This is a jarring step backward from the specificity the prospect just read.

**Goal:** Rewrite all marketing copy to serve the warm, letter-holding visitor. Strip to bones. Match the letter's voice. Answer the sceptic's three questions: Is this real? What am I paying for? What's the risk?

## Design

### Identity shift
- **Remove all instances of:** "marketing agency," "marketing firm," "agencies"
- **Replace with:** "your head of marketing, without the headcount" — the line that appears in every letter
- **Tone:** Direct, specific, no filler. Same register as the letters (Patrick Dean's voice).

### Structure: 4 sections (down from 6)

**Removed entirely:**
- "The Problem" section — the letter IS the problem section
- "Why Us" section — the letter IS the "why us"

**Kept/rewritten:**
1. Hero
2. The Call (replaces "The Problem")
3. The Work (replaces "How It Works" + "Why Us")
4. Pricing (tightened)
5. Final CTA (tightened)

### Section-by-section copy

#### HERO
```
Eyebrow: Dean & Wiseman
Headline: Your head of marketing. Without the headcount.
Subline: You have read the mirror. This is what happens if you pick up the penny.
```

#### THE CALL (replaces "The Problem")
Background: light (surface-400)
```
Eyebrow: The Call
Heading: Twenty minutes. Then you decide.

Body:
We walk through your mirror together — what we found, what it is
costing you, and what the first ninety days would look like if we
worked together. You will leave with a clear picture whether we said
anything in the letter you did not already know, or whether the
numbers change how you think about it.

No pitch deck. No follow-up sequence. If the fit is wrong, we both
find out inside twenty minutes and you get your morning back.
```

#### THE WORK (replaces "How It Works" + "Why Us")
Background: dark (brand-700)
```
Eyebrow: The Work
Heading: Everything a head of marketing would handle. We do it in the background.

Body:
The homepage that actually sounds like your firm. The press and
credentials pulled onto your own domain. The analytics wired so you
can see where enquiries come from. The review programme that turns
five-star clients into visible proof. The campaigns, the copy, the
pages — built and shipped, not proposed and forgotten.

One senior marketer on your account. No juniors. No account managers.
No one relaying your brief through people who have never met you.
```

#### PRICING
Background: dark (brand-700) — continues from The Work without a break, or light surface. Either works.

Decision: separate section with dark bg (brand-700) to maintain visual rhythm.
```
Eyebrow: Pricing
Heading: The full cost. No extras.

Setup card (£4,997):
  Label: Setup
  Price: £4,997
  Body: The audit you have already read is the first deliverable.
        Bespoke marketing plan built from it. Half on signing, half
        on day thirty.

Monthly card (£1,500/mo):
  Label: Monthly
  Price: £1,500/mo
  Body: Implementation, campaigns, and ongoing marketing. Same senior
        marketer on file. Cancel any time.

Below cards: 60-day full refund guarantee.
```

#### FINAL CTA
Background: light (surface-400)
```
Heading: Pick up the penny.
Subline: The call is twenty minutes. The audit is yours to keep either way.
Button: Book a call
```

### Nav updates
- Links change from: The Problem | How It Works | Why Us | Pricing
- Links change to: The Call | The Work | Pricing
- Section IDs update accordingly

### Files to modify
- `src/MarketingSite.jsx` — all copy changes, section removal, nav links, section IDs

### Verification
1. `npm run dev` — start dev server
2. Scroll through all sections — confirm no "agency" language remains
3. Check nav links scroll to correct sections
4. Check mobile hamburger menu has updated links
5. Compare voice against Customer Mirror letters — should feel like the same person wrote both
