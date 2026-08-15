# Tracking

## ✅ Already built

The Notion tracker is live at **[Business OS — Tracker](https://app.notion.com/p/3bd20add4589817fb99bef3372560166)** (under 💼 Business & Strategy).

All six databases exist, with formulas working and seed data in place:

| Database | State |
|---|---|
| Revenue Log | 2 rows — the interior designers engagement and a Sprint placeholder. **Replace the Sprint placeholder with real per-student rows from Stripe.** |
| Metrics Monthly | 18 rows, Jul 2026 → Dec 2027, monthly targets pre-filled from `data/quarterly-targets.csv`. `Pct of target` and `Churn pct` calculate automatically. |
| Pipeline | 3 rows — the photography studio proposal, plus the two Q4 pipeline-building jobs. `Weighted value` calculates automatically. |
| Clients | 1 row — interior designers, with the case-study and retainer actions noted |
| Members | empty — populate at the November launch |
| Experiments | 3 rows — the membership launch, the Sprint price rise, and the free-cohort conversion test |

**Two things left to do by hand** (the API can't set them):

1. **Create the views** listed under *Build order* below — especially Pipeline → Board by Stage, and Pipeline filtered to `Next action date` before today.
2. **Backfill the rest of 2026** from Stripe into Revenue Log.

The CSVs in `data/` remain the canonical schema definition, so the structure can be rebuilt or moved to a spreadsheet without losing anything.

---

## The recommendation

**Notion is the system of record. n8n feeds it from Stripe. You close it manually once a month.**

Not a spreadsheet — spreadsheets get abandoned by month four because nothing pulls you back into them.
Not a fully automated n8n dashboard — you'd spend three weekends building it and then not trust the numbers.

The winning combination is **automated capture, manual review**. The automation removes the tedium (which is why tracking dies), and the manual monthly close forces you to actually look (which is why tracking is worth doing). You already run Notion, n8n and Stripe, so there's nothing new to buy.

---

## Structure — 6 Notion databases

Schemas and importable CSVs are in `data/`.

### 1. Revenue Log — every payment received
The foundation. One row per transaction.
`Date · Amount (£) · Stream · Offer · Client/Member · Type (one-off|recurring) · Source · VAT · Stripe ID · Notes`
→ Auto-created by n8n from Stripe webhooks. See `AUTOMATIONS.md` A1.

### 2. Pipeline — deals not yet won
`Name · Company · Stream · Est. value · Stage · Probability · Next action · Next action date · Source · Created`
Stages: `Lead → Qualified → Call booked → Proposal sent → Won / Lost`
→ Weighted pipeline = Σ (Est. value × Probability). **This is your early-warning system.** If weighted pipeline drops below next quarter's target, you have a problem 90 days before it shows in revenue.

### 3. Clients — the relationship record
`Name · Company · Sector · Status · LTV · First engagement · Retainer? · Retainer £/mo · Referrals given · Case study? · Last contact`
→ Filter `Last contact > 90 days` monthly. That view is the cheapest pipeline you own.

### 4. Members — community roster
`Name · Email · Tier · Status · Joined · Grandfathered? · MRR · Last active · Source · Upgraded from`
→ Skool has no usable API; update headline numbers manually at the monthly close (5 minutes). Individual rows only matter for paid members.

### 5. Metrics Monthly — the snapshot
One row per month. **This is the single most valuable table in the system**, because it's the only one that shows trend.
`Month · Revenue · Target · % of target · MRR · Paying members · Churn % · New members · Email subs · Qualified leads · Proposals sent · Close rate · Delivery hrs · Sales hrs · Cash at bank`

### 6. Experiments — what you tried and what happened
`Hypothesis · Stream · Started · Ended · Cost (£/hrs) · Result · Keep/Kill · Learning`
→ Stops you re-running failed launches in 2029 because you forgot 2027.

---

## The metrics that actually matter

**Weekly (5 min):** money in this week · qualified leads · next action overdue count

**Monthly (30 min):** revenue vs target · MRR · churn % · paying members · qualified leads · close rate · delivery vs sales hours · cash at bank

**Quarterly (2 hrs):** revenue mix by stream · £/hour by stream · LTV by segment · pipeline coverage (weighted pipeline ÷ next quarter target — **want ≥2.0x**) · progress against `ROADMAP.md` · the relevant gate in `DECISION-GATES.md`

### The four leading indicators
Lagging metrics tell you what happened. These tell you what's about to.

| Indicator | Predicts | Lead time |
|---|---|---|
| **Qualified conversations / month** | DFY revenue | ~60 days |
| **Members active in last 30 days** | Membership churn | ~60 days |
| **Weighted pipeline ÷ next quarter target** | Whether you'll hit target | ~90 days |
| **Sales hours ÷ delivery hours** | Whether growth continues | ~90 days |

**If you only track four numbers, track these four.**

---

## Track your hours — yes, really

Two categories, nothing more elaborate: **Delivery** and **Everything else (sales, marketing, ops, building)**. Toggl free tier, or a Notion button.

Why it earns its keep:
- It's the only way to know your true £/hour by stream — which is what pricing decisions should be based on.
- It's the hiring trigger in `TEAM-AND-HIRING.md`.
- Delivery hours climbing while sales hours fall is the exact shape of a business about to stall, and it's invisible in the revenue numbers until it's too late.

Do it for one month a quarter if daily tracking won't stick. A sample beats nothing.

---

## Reconciliation — the non-negotiable

At the monthly close, **Stripe payouts must equal the Revenue Log total.** If they don't, find the difference before you do anything else. Untrustworthy numbers are worse than no numbers, because you'll make decisions on them.

Also log revenue that never touches Stripe — bank-transfer invoices for training and DFY, which will be most of your B2B money. Those go into the Revenue Log manually, tagged `source: invoice`.

---

## Build order

1. **Now:** Revenue Log + Metrics Monthly. Backfill 2026 from Stripe. *(These two alone are 80% of the value.)*
2. **Q4 2026:** Pipeline + Members. Automate Stripe → Revenue Log.
3. **Q1 2027:** Clients + Experiments. Add the quarterly rollups.
4. **2028:** hand the whole thing to the VA to maintain.

Don't build all six at once. A half-used system you trust beats a complete one you avoid.

---
*Last reviewed: 2026-08-15*
