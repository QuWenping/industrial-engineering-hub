# Diesel MDX Controlled Baseline V2

**File:** `content/materials/diesel.mdx`  
**Recorded:** 2026-11-30  
**Status:** `VERIFIED — CONTROLLED BASELINE V2`  
**Authorization:** Batch 1 Phase 3 owner authorization, `APPROVED — LIMITED SCOPE`

## Hash transition

| Field | Value |
|---|---|
| Previous controlled SHA-256 | `81a87ad7cf805733fc3a3eeb66e1ba7aa29f2bcd20a196f7e63452532db3abee` |
| New controlled SHA-256 | `415240a7dfe01336b3fa456f6031c974e7eb35b9fcfa1e03eb573088adf79303` |
| Replayed approved-result SHA-256 | `415240a7dfe01336b3fa456f6031c974e7eb35b9fcfa1e03eb573088adf79303` |
| Exact approved-result match | `TRUE` |
| Previous baseline retained | `TRUE` |

## Included approved IDs

```text
D-LINK-01  IMPLEMENTED
D-LINK-02  IMPLEMENTED
D-LINK-03  IMPLEMENTED
D-TEXT-01  IMPLEMENTED
D-TEXT-02  IMPLEMENTED
```

## Change reason

The five approved Diesel links and explanatory boundaries were applied exactly as specified in the Phase 2 proposals. The SG and API ranges, page Title, frontmatter metadata, calculator behavior, formulas, material data, Schema, Dataset, and License remain unchanged.

## Verification

- Final file byte-for-byte matches a replay of the five approved replacements from the pre-change snapshot.
- Frontmatter is unchanged.
- `0.82-0.845` remains present exactly once.
- `36-38 degrees` remains present exactly once.
- All three approved Guide target files exist.
- `git diff --check` and `git diff --cached --check` pass.
- `npm run test:calculators` passes 72/72.
- `npm run test:safe-markdown` passes 16/16.
- `npm run test:related-resolver` passes 19/19.
- `npm run test:seo-title` passes.
- `npm run build` exits 0.
- Lint remains at the known historical baseline of 112 errors and 89 warnings; no Diesel lint entry appears in the log.

## Evidence

- `docs/seo/batch-1/evidence/phase3/APPROVED_SCOPE_EXACT_MATCH.json`
- `docs/seo/batch-1/evidence/phase3/FINAL_DIESEL_DIFF.diff`
- `docs/seo/batch-1/evidence/phase3/FOCUSED_TEST_RESULTS.json`
- `docs/seo/batch-1/evidence/phase3/BUILD_RESULT.json`
- `docs/seo/batch-1/evidence/phase3/LINT_RESULT.json`
- `docs/seo/batch-1/evidence/phase3/PROTECTED_ASSET_COMPARISON.csv`

This baseline applies only to the authorized Phase 3 version of this file and does not authorize any later content change.