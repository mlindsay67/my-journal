# Data — schemas and import files

Six CSVs matching the six databases in `TRACKING.md`, plus `quarterly-targets.csv` (the full Q4 2026 → Q4 2030 plan, which reconciles exactly to the annual totals in `REVENUE-MODEL.md`).

> **The Notion databases are already built and seeded** — see [Business OS — Tracker](https://app.notion.com/p/3bd20add4589817fb99bef3372560166). You don't need to import anything.
>
> These files are kept as the **canonical schema definition**: they're what you'd rebuild from if Notion breaks, if you move to a spreadsheet, or if you want Claude to read your numbers straight from the repo. Keep them in sync at the quarterly review, or delete them if Notion sticks and you never look at them.

## How to import (only if rebuilding)

1. Notion → new page "Business OS" → `/database` → **Import** → CSV
2. Notion guesses property types from the data. Fix these by hand after import:

| Database | Fix these properties |
|---|---|
| `revenue-log.csv` | `Date` → Date · `Amount` → Number (£, 2dp) · `Stream`, `Type`, `Source` → Select |
| `pipeline.csv` | `Est value` → Number · `Probability` → Number (percent) · `Stage` → **Select** · `Next action date` → Date |
| `clients.csv` | `Status`, `Sector` → Select · `LTV`, `Retainer monthly` → Number · dates → Date |
| `members.csv` | `Tier`, `Status`, `Source` → Select · `Grandfathered` → Checkbox · `MRR` → Number |
| `metrics-monthly.csv` | everything except `Month` and `Notes` → Number |
| `experiments.csv` | `Keep or kill` → Select · dates → Date |

3. **Then add these formulas** (the reason this lives in Notion rather than a spreadsheet):

**Pipeline → `Weighted value`**
```
prop("Est value") * prop("Probability") / 100
```

**Metrics Monthly → `Pct of target`**
```
if(prop("Target") == 0, 0, round(prop("Revenue") / prop("Target") * 100))
```

**Metrics Monthly → `Churn pct`**
```
if(prop("Members start") == 0, 0,
   round(prop("Cancellations") / prop("Members start") * 1000) / 10)
```

**Metrics Monthly → `Rolling 12m turnover`** — ⚠️ the VAT tripwire. Notion can't sum backwards across rows natively; either keep a running manual column, or have automation A7 write it weekly. Either way: **do not lose sight of this number.** See `FINANCE.md`.

4. Create these views:
   - Revenue Log → **Board by Stream**, and **Calendar by Date**
   - Pipeline → **Board by Stage** (this is your daily working view)
   - Pipeline → **Table filtered `Next action date` is before today** — your overdue list
   - Clients → **Table filtered `Last contact` before 90 days ago** — your warm pipeline
   - Members → **Board by Tier**
   - Metrics Monthly → **Table sorted by Month descending**

## Alternative: keep it as CSV

If Notion doesn't stick after a month, these files work as-is in Google Sheets, and Claude can read them directly from this repo. **A tracking system you use beats a better one you don't.** Just pick one and don't run both.
