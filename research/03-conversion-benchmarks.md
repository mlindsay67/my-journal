# Conversion & Retention Benchmarks

The numbers behind the targets in `business-os/FUNNEL.md` and `REVENUE-STREAMS.md`.

---

## Community churn and retention

| Metric | Benchmark |
|---|---|
| Average paid community monthly churn | **5–10%** |
| Content-drip communities | 6–9% monthly churn floor — caps growth around the $5k/month tier |
| Communities using gamification/leaderboards | **70–80% retention** vs 50–60% without |

**Applied:** 6%/month modelled as the base case, with the sensitivity table in `REVENUE-MODEL.md` showing what happens at 4% and at 8%+. The "content-drip caps at $5k" finding is important and drove a specific structural choice: **She Builds with AI must not become a content library.** The live elements — co-working, hot seats, group calls — are what separate a community from a drip feed, and they're what the higher tiers in `OFFERS.md` are built from.

Skool's leaderboard/gamification is already available and is a free 20-point retention swing. Use it deliberately.

---

## Free → paid conversion

| Metric | Benchmark |
|---|---|
| Structured challenge as the free→paid bridge | **4–6x higher first-purchase conversion** than pitching membership directly |
| Paid challenges from a warm audience | 5–15% conversion |
| Free community growth rate (creator with 5–15k followers) | 80–150 new members/month |
| Paid community growth rate (same audience) | 15–35 new members/month |

**Applied:** this is the strongest single tactical finding in the research. It's why `OFFERS.md` says the free cohort is the right lead magnet but the paid offer must land **inside the final week** rather than in a follow-up sequence — the challenge *is* the conversion mechanism, and it only works while the participant is mid-win.

The free-vs-paid growth-rate gap (80–150 vs 15–35/month) also justifies keeping a free *cohort* while removing the free *tier*: the cohort captures the volume, the membership captures the committed, and the transition between them is a defined moment rather than an open-ended drift.

---

## Webinar funnel

| Metric | Benchmark |
|---|---|
| Webinar → sale, offers under $500 | **8–15%** |
| Webinar → sale, $500–$1,500 | 5–10% |
| Webinar → sale, $2,000+ | 1–4% |
| Cold/paid traffic | 30–50% lower across all bands |
| Registration → attendance | 44–50% (warm); 15–30% (paid ads) |
| Attendees taking a desired action | ~22% |

**Applied:** the Sprint sits under £500, so 8–15% is the right expectation from a warm list. `FUNNEL.md` sets the floor at 5% and states that below it, the problem is the offer, not the traffic. The attendance benchmark matters too — below 35% show-up means the reminder sequence is broken, which is a cheap fix that's easy to miss.

---

## Course completion

| Format | Completion |
|---|---|
| Self-paced | **~10–15%** |
| Cohort-based with discussions | 50–70% |
| Cohort-based with live components | **85–90%** (some report 85–96%) |

**Applied:** the 60% target in `REVENUE-STREAMS.md`, and the explicit warning that a live cohort failing to beat self-paced by a wide margin means the live element isn't actually working. Completion isn't vanity here — it's the leading indicator of testimonials, referrals, and membership conversion, all of which the model depends on.

---

## Email list value

| Metric | Benchmark |
|---|---|
| Early-stage creator earnings per subscriber | **$0.10–$0.50/sub/month** |
| Healthy mature list (rule of thumb) | ~$1/sub/month |
| Median subscriber, annual email-attributed revenue | $4.40/year |
| DTC at scale | $0.30–$1.00/sub/month |

**Applied:** the ~£1/subscriber/month maturity target in `FUNNEL.md`, with the explicit note that £0.10–£0.50 is normal early and shouldn't cause panic. Useful as a sanity check: a list of 2,000 at maturity is a ~£24k/year asset — meaningful, but nowhere near £100k on its own. Another data point against list-building as the primary strategy.

---

## Other

- **Communities with 3+ cohorts/year:** ~2.1x multiplier on total annual revenue. → 4 Sprints/year in `OFFERS.md`.
- **Creators including community elements earn ~2x those who don't** (Kajabi 2025 State of Creator Commerce). → validates keeping the community even in the scenario where Gate 1 fails and it's demoted to a lead source.
- **DM funnels convert at 15–25% vs ~2% for link-in-bio.** → worth testing for community acquisition; noted but not built into the model.
- **Average online course conversion rate: 1–3%** (cold, sales-page). → why the model relies on cohorts and community rather than evergreen course sales.

---

## Assumptions in the model that are *not* well-evidenced

Flagged honestly, because these are where the plan is most likely to be wrong:

| Assumption | Status |
|---|---|
| Audit → Build at 60% | No published benchmark found. Based on the general principle that paid discovery converts far better than free. **Measure from the first five.** |
| Build → Retainer at 40% | No benchmark found. Plausible but untested. |
| 5–10% of community members are latent DFY clients | No benchmark. Reasoned from ICP overlap. **This is load-bearing for the funnel and should be measured from Q1 2027.** |
| Certification pilot economics | Thin public data. Hence Gate 6. |
| SME training day rate reaching £1,400 by 2029 | Above the current AI-specialist band (£500–£1,200). Assumes the demand spike holds and reputation compounds. **Optimistic.** |
