# Business OS Patterns

How comparable solo-to-small-team knowledge businesses structure their internal systems. Behind `business-os/TRACKING.md`, `OPERATING-CADENCE.md` and `data/`.

---

## The dominant pattern: Notion as the single workspace

Notion-as-business-OS is the clear default for solopreneurs and small knowledge businesses. The recurring components across the templates and setups reviewed:

- A **dashboard** with key metrics — current month's revenue, active clients, tasks completed this week
- **SOPs organised by business area** — marketing, sales, operations, finance, client delivery
- Linked databases for **clients, projects, content, finances**
- **Weekly founder review** as a recurring, structured ritual
- An **operating manual that lives outside the founder's head**, specifically so delegation can work later

**Applied:** the six databases in `TRACKING.md` map onto this pattern, trimmed to what's genuinely needed at this stage. Deliberately *not* included: a full CRM, a content calendar database, a projects database. Those get added when there's someone else to use them (2028, per the build order) — starting with twelve databases is the reliable way to abandon the system by November.

---

## The SOP structure worth copying

A recurring recommended SOP format:

> **purpose → trigger → numbered steps with screenshots → tools used → last updated date**

And the reason given: documenting how you do things lets you delegate faster and stay consistent on your worst days.

**Applied:** the `templates/` folder follows this shape, and `AUTOMATIONS.md` says explicitly to record a Loom for every recurring task *before* hiring the VA. The "last updated" convention became the `Last reviewed` line at the foot of every OS file — a cheap way to know whether a file is fact or hypothesis.

---

## Why markdown-in-git rather than Notion for the OS itself

The templates reviewed are all Notion-native, and Notion is the right home for *data*. But the strategic layer — the reasoning, the decision gates, the model — is better in markdown in a repo, for reasons specific to how Marni works:

1. **Claude reads the whole folder at once.** That's the point of the whole exercise. A Notion workspace has to be fetched page by page; a folder of markdown is one context load.
2. **Version history.** Git shows exactly what she believed about pricing in August 2026 versus what she believes in January 2027. That's genuinely useful at a quarterly review and impossible to reconstruct otherwise.
3. **She already uses Claude Code.** The system lives where the work happens.
4. **It survives tool churn.** Markdown will outlast whichever platform is fashionable in 2029.

Hence the split: **markdown for thinking, Notion for numbers.** The two are joined by `data/` — CSV schemas that import directly into Notion, so there's one definition of each database and no drift between the plan and the tracker.

---

## The failure mode this design is built against

The universal pattern across abandoned business systems: they're built in one enthusiastic weekend, they're too complete, nothing forces a return visit, and they're dead within a quarter.

The countermeasures built into this OS:

| Countermeasure | Where |
|---|---|
| **Automated capture, manual review** — the tedium is automated so the thinking doesn't have to compete with data entry | `TRACKING.md`, `AUTOMATIONS.md` A1 |
| **A weekly digest that arrives whether or not she opens the folder** | `AUTOMATIONS.md` A7 |
| **One non-negotiable ritual** — the monthly close. Everything else is skippable | `OPERATING-CADENCE.md` |
| **Explicit pruning** — delete unused files every quarter | `OPERATING-CADENCE.md`, quarterly review |
| **Staged build order** — two databases now, six by Q1 2027 | `TRACKING.md` |
| **Prompts written into the README** so opening the OS starts with an action, not a decision | `README.md` |

The stated design goal — "a system I'll actually open and update, not a PDF that gets read once" — was treated as a functional requirement, not a preference. It's why the OS is deliberately smaller than it could be.

---

## AI-agent-run operations

Little rigorous published data on AI-agent-run ops for businesses at this scale; most of what exists is vendor marketing. The defensible position from the tooling research: a well-configured Claude + n8n + Notion stack at roughly £150–£250/month substitutes for a meaningful share of a part-time assistant's work, and pushes the first human hire out by a year or more.

**Applied:** "Hire 0 — Tools & AI" is a first-class entry in `TEAM-AND-HIRING.md`, and `AUTOMATIONS.md` sequences the builds by ROI rather than by novelty. The boundary is set explicitly: community replies, sales calls, the monthly close, and content publishing stay human — not for sentiment, but because they're where the trust and the judgement actually live.
