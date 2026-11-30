# GSC Day 0 Collection Template

**Status:** `NOT STARTED`  
**Prerequisite:** All gates in `PHASE_4_RELEASE_GATE.md` must pass.

## 1. Release identity

| Field | Value |
|---|---|
| Day 0 date | |
| Commit SHA | |
| Deployment record | |
| Production page URL | |
| First production verification time | |
| Collected by | |

## 2. Required exports

Create three separate Google Search Console web exports under the same Diesel page filter:

1. Pages
2. Queries
3. Dates

Do not use the Search Analytics API.

## 3. Export metadata

| Field | Pages | Queries | Dates |
|---|---|---|---|
| Export ID | | | |
| Export date | | | |
| Start date | | | |
| End date | | | |
| Page filter | | | |
| Search type | Web | Web | Web |
| Country filter | | | |
| Device filter | | | |
| Search appearance | | | |
| Export rows | | | |
| Truncated | YES / NO / UNKNOWN | YES / NO / UNKNOWN | YES / NO / UNKNOWN |
| Source file name | | | |
| Source file SHA-256 | | | |
| Notes | | | |

## 4. Aggregate values

| Export | Clicks | Impressions | CTR | Average position |
|---|---:|---:|---:|---:|
| Pages | | | | |
| Queries | | | | |
| Dates | | | | |

## 5. Comparability checks

- [ ] Exact URL normalization recorded.
- [ ] Search Type is identical across exports.
- [ ] Country and device settings are unchanged or explicitly recorded.
- [ ] Date boundaries are recorded.
- [ ] Query export limits are disclosed.
- [ ] GSC freshness delay is recorded.
- [ ] Pages/Dates aggregate difference is investigated if material.
- [ ] Historical pre-release values remain separated from Day 0.

## 6. Known limitations

GSC data exported on Day 0 may still describe mostly pre-release search activity. It is a post-release data-capture baseline, not proof that Diesel V2 already affected performance.

## 7. Sign-off

```text
DAY_0_COLLECTION =
GSC_DATA_COMPARABILITY =
KNOWN_DATA_GAPS =
READY_FOR_DAY_7 =
```