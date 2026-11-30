# Phase 4 SEO Monitoring Plan

**Project:** Industrial Engineering Studio SEO Sprint  
**Phase:** Batch 1 / Phase 4A  
**Version:** V1.0  
**Prepared:** 2026-11-30  
**Status:** `PHASE_4A_READ_ONLY_PREPARATION = COMPLETE`

## 1. Purpose

This phase evaluates whether the five accepted Diesel V2 changes produce defensible search-performance signals after production release. It is a monitoring phase, not a new content-optimization phase.

The monitoring questions are:

1. Did Diesel clicks, impressions, CTR, or average position change after release?
2. Did the query mix become more relevant to diesel selection, procurement, and engineering use?
3. Are the three approved internal links present, accessible, and discoverable?
4. Are changes attributable to the accepted content update rather than incomplete or incomparable GSC data?
5. Should the Sprint continue, narrow, pause, or extend monitoring?

## 2. Scope boundaries

In scope:

- Read-only production verification after release.
- Manual Google Search Console exports for Pages, Queries, and Dates.
- Day 7, Day 14, and Day 28 comparisons.
- Internal-link availability and crawl evidence.
- Anomaly registration and owner review.

Out of scope:

- Search Analytics API integration.
- Diesel content, Title, SG/API data, or source changes.
- Tank Weight content, JSON, formulas, or calculation logic.
- Formula, material-property, Schema, Dataset, License, sitemap, or global-component changes.
- Commit, push, PR, merge, or production deployment.
- Automatic repairs while monitoring.

## 3. Controlled Diesel baseline

```text
File   = content/materials/diesel.mdx
SHA-256 = 415240a7dfe01336b3fa456f6031c974e7eb35b9fcfa1e03eb573088adf79303
```

Accepted IDs:

- `D-LINK-01` Pump Selection Guide link
- `D-LINK-02` Pipe Pressure Drop Guide link
- `D-LINK-03` Tank Design Basics link
- `D-TEXT-01` Procurement, handover, and compliance boundary
- `D-TEXT-02` General FAQ usage boundary

Any later change to the Diesel file invalidates this controlled baseline and blocks monitoring until rebaselined through a separate approval.

## 4. Phase split

### Phase 4A — Read-only preparation

Completed before production release:

- Verify Diesel V2 and Phase 3 evidence.
- Confirm protected assets.
- Preserve all pre-existing worktree changes.
- Create monitoring templates.
- Register known data limitations.

### Phase 4B — Post-release monitoring

Starts only after all release gates pass:

- Confirm production contains Diesel V2.
- Save Day 0 GSC exports and metadata.
- Perform Day 7, Day 14, and Day 28 reviews.
- Record anomalies and final recommendations.

## 5. Measurement windows

| Review | Timing | Primary purpose | Output |
|---|---|---|---|
| Day 0 | First verified production date | Save post-release baseline and export metadata | GSC Day 0 collection record |
| Day 7 | Day 0 + 7 calendar days | Technical and indexing anomaly check | `DAY_7_REVIEW.md` |
| Day 14 | Day 0 + 14 calendar days | Early signal comparison | `DAY_14_REVIEW.md` |
| Day 28 | Day 0 + 28 calendar days | Final decision for this monitoring cycle | `DAY_28_FINAL_REVIEW.md` |

Comparisons should use equal-length windows where possible. The Day 0 export can still describe mostly pre-release search behavior; this limitation must remain explicit.

## 6. Data sources and required exports

Use Google Search Console web exports only:

- Pages export filtered to the exact Diesel URL.
- Queries export under the same page filter.
- Dates export under the same page filter.

Record Search Type, country, device, search appearance, export dates, row count, truncation state, and file provenance. Do not treat a sampled query export as a complete query universe.

## 7. Core metrics

For each comparable window, retain raw values and calculate:

```text
CTR = Clicks / Impressions * 100
Click Change = Current Clicks - Baseline Clicks
Impression Change = Current Impressions - Baseline Impressions
CTR Change = Current CTR - Baseline CTR
Position Change = Current Position - Baseline Position
```

Average position must be interpreted alongside query-mix changes. A lower numerical position is generally better, but composition changes can move the average without a page-level ranking improvement.

## 8. Historical baseline

The pre-release 30-day dataset remains historical context only:

| Dataset | Clicks | Impressions | CTR |
|---|---:|---:|---:|
| Site Pages | 208 | 27,045 | 0.769% |
| Site Dates | 208 | 26,824 | 0.775% |
| Query Sample | 22 | 9,791 | 0.225% |
| Diesel Page | 27 | 8,478 | 0.320% |
| Tank Weight Page | 67 | 3,416 | 1.960% |

Known data-quality item: `GSC-AGG-30D-221` remains `Pending`. The historical query export is a 1,000-row sample and must not be described as complete.

## 9. Decision rules

Day 7 conclusions:

- `NORMAL`
- `NEEDS INVESTIGATION`
- `TECHNICAL ISSUE`
- `DATA INSUFFICIENT`

Day 14 conclusions:

- `POSITIVE SIGNAL`
- `NEUTRAL`
- `NEGATIVE SIGNAL`
- `INSUFFICIENT DATA`

Day 28 decisions:

- `SUCCESS — CONTINUE STRATEGY`
- `PARTIAL SUCCESS — TARGETED FOLLOW-UP`
- `NEUTRAL — MAINTAIN`
- `NEGATIVE — INVESTIGATE`
- `INSUFFICIENT DATA — EXTEND MONITORING`

No decision may rely only on a click increase. Query quality, technical health, comparability, and engineering-risk boundaries must be shown separately.

## 10. Protected status

```text
TANK_WEIGHT = PROTECTED
DIESEL_SG_API_DATA = PENDING ENGINEERING APPROVAL
PRODUCT_CODE_CHANGES_DURING_PHASE_4 = NOT AUTHORIZED
SEARCH_ANALYTICS_API = NOT USED
GIT_COMMIT = NOT AUTHORIZED
GIT_PUSH = NOT AUTHORIZED
PRODUCTION_DEPLOY = NOT AUTHORIZED
```