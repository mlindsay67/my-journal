# Automations

**Rule:** build an automation when a task has happened three times and will happen again. Not before.
**Second rule:** every automation you build for yourself is a case study, a piece of content, and a template you can sell. Build in public.

Stack: n8n (orchestration) · Notion (data) · Kit (email) · Stripe (payments) · Skool (community) · Claude API (intelligence).

---

## Build order — Tier 1: build these before you leave the job

### A1 · Stripe → Notion Revenue Log ⭐
`Stripe webhook (payment_succeeded) → parse → create Notion row → Slack notify`
Every payment lands in the Revenue Log automatically, tagged by stream and offer.
**Why first:** it makes `TRACKING.md` self-maintaining. Tracking that maintains itself is tracking that survives.
*~2 hours.*

### A2 · Lead magnet → Kit → tagged nurture ⭐
`Form submit → Kit subscriber + tags (engine, source, location) → correct sequence`
The tag decides everything downstream. `engine:dfy` gets B2B nurture; `engine:diy` gets community nurture. Getting the tagging right at capture is worth more than any amount of clever email copy later.
*~2 hours.*

### A3 · AI Audit Tool ⭐⭐⭐
`Web form (12 questions) → Claude API → personalised PDF report → email → Kit tag → Notion pipeline row if score indicates DFY fit`
**The highest-ROI build in this entire document.** It qualifies leads, segments the list, produces a genuinely useful artefact, and runs while you sleep. It is also the single best demo of what you do — the tool *is* the sales pitch.
Vercel + Claude API + Kit. You have Claude Code; this is a weekend, not a project.
*~8–12 hours. Build Q4 2026.*

### A4 · Proposal generator
`Notion pipeline row (stage = Proposal) → Claude drafts from OFFERS.md + discovery notes → Google Doc → your review → send`
Turns a 90-minute proposal into a 15-minute edit. At 6 proposals a month that's 7 hours back.
*~3 hours.*

### A5 · Content repurposing
`New long-form (post/webinar/build) → Claude → 5 LinkedIn posts + 3 IG captions + 1 newsletter + 1 community prompt → Notion content calendar as drafts`
Never publishes automatically. Always your review. Uses your existing brand-voice skills.
*~3 hours.*

### A6 · Tax pot
`Stripe payout → calculate 25% → alert (or auto-transfer if your bank API allows)`
*~1 hour. Do it now — this is the cheapest financial discipline available.*

---

## Tier 2: 2027

### A7 · Weekly metrics digest
`Sunday 6pm → pull Notion + Stripe + Kit → Claude summarises → email you`
Revenue vs target, pipeline movement, overdue next-actions, three suggested priorities. Turns the weekly review from a chore into a five-minute read. **This is the automation that keeps the OS alive.**

### A8 · Member onboarding
`Stripe subscription created → Notion Members row → Kit welcome sequence → Skool invite → day-3 check-in DM task → day-30 "how's it going" task`
Onboarding quality is the biggest single lever on churn. Automate it so it happens on your worst week too.

### A9 · Churn early warning
`Weekly → members inactive 21+ days → Notion flag → personal outreach task`
A human message at day 21 saves subscriptions that a cancellation email at day 45 cannot.

### A10 · Client delivery pipeline
`Deal marked Won → Notion project + task template → welcome email + onboarding form → calendar holds → 30-day post-delivery check-in`
Consistency is what justifies the price and what earns the retainer.

### A11 · Invoice chasing
`Invoice unpaid at day 15 → polite reminder → day 22 firmer → day 30 alert you`
Never chase manually. Never feel awkward about it again.

### A12 · Speaking & event pipeline
`Application/enquiry → Notion → templated response with fee and one-sheet → follow-up sequence`

---

## Tier 3: 2028+

- **A13 · Certification facilitator portal** — application, onboarding, licence-fee billing, cohort reporting
- **A14 · Referral partner tracking** — attribution and automated 10% referral payouts to accountants/bookkeepers
- **A15 · Multi-consultant scheduling and utilisation reporting**
- **A16 · Quarterly board pack** — Claude generates the full quarterly review from Notion data against `ROADMAP.md`

---

## Claude skills to build (you already have content, brand voice, lead magnet)

| Skill | Does | Priority |
|---|---|---|
| `dfy-proposal` | Discovery notes → priced proposal using `OFFERS.md` | High |
| `discovery-to-scope` | Call transcript (Granola/Zoom) → scoped package + risks + quote | High |
| `weekly-review` | Notion data → the weekly review in `templates/` | High |
| `client-runbook` | Built automation → client-facing documentation | Medium |
| `training-builder` | Sector + team size + pain points → workshop agenda and exercises | Medium |
| `case-study` | Project notes → publishable case study for both engines | Medium |

---

## What NOT to automate

- **Community replies.** Your presence is the product under ~300 members.
- **Sales calls.** Obviously.
- **The monthly close.** The friction is the point — it's what makes you look.
- **Anything you've done fewer than three times.** You'll automate the wrong version of it.
- **Content publishing.** Draft automatically, publish manually. Always.

---
*Last reviewed: 2026-08-15*
