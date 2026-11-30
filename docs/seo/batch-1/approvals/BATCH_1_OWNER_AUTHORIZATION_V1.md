# Batch 1 Owner Authorization V1 — Execution Record

**Status:** `APPROVED — LIMITED SCOPE`  
**Recorded:** 2026-11-30  
**Authorization source:** `E:\Users\QuWenping\Desktop\Batch 1 Owner Approval & Phase 3 Implementation Authorization V1.0.txt`  
**Authorization source SHA-256:** `02125f094eac520cecf8e37434b8279ccfb534278a23aceaff61801715e76153`  
**Formal workspace:** `E:\Projects\industrial-engineering-hub-seo`  
**Branch:** `main`  
**Baseline HEAD:** `e14d8a7ca31c843097f0cdcd6622cb8695b059e3`

## Authorized implementation

| ID | Decision | Scope |
|---|---|---|
| D-LINK-01 | APPROVED | Diesel link to `/guides/pump-selection-guide` |
| D-LINK-02 | APPROVED | Diesel link to `/guides/pressure-drop-pipes` |
| D-LINK-03 | APPROVED | Diesel link to `/guides/tank-design-basics` |
| D-TEXT-01 | APPROVED | Purchasing, custody-transfer, and compliance boundary |
| D-TEXT-02 | APPROVED WITH CONDITIONS | Generic FAQ use boundary with SG/API values unchanged |

The only authorized product file is `content/materials/diesel.mdx`.

A new controlled SHA-256 baseline for that file was authorized only after the five approved changes and applicable tests passed.

## Exact wording authority

| Document | SHA-256 |
|---|---|
| `docs/seo/batch-1/proposals/DIESEL_INTERNAL_LINK_EXACT_DIFF.md` | `780c9b3fcf2fd88fa48c82081a2eaef9cf8ed96db855cb98d6b78c7d8bdef038` |
| `docs/seo/batch-1/proposals/DIESEL_CONTENT_EXACT_DIFF.md` | `f8e677bf3896db94449d693a113044c2e480dad12d05d95e4d151188d342ba76` |
| `docs/seo/batch-1/BATCH_1_PHASE_2_OWNER_REVIEW_REQUEST.md` | `7597aaf88a5150c1ad8b6e975904254cf04488c77a683c977a870f5ff279a047` |
| `docs/seo/batch-1/engineering-review/DIESEL_SG_API_DATA_REVIEW.md` | `9f2dbfd16384dfc50ae97a00ff7306b336dbd408f3743892176cda4eb3860a1b` |

## Explicit exclusions

```text
D-DATA-01 Diesel SG/API changes = NOT AUTHORIZED
TW-TEXT-01 / TW-TEXT-02 = NOT AUTHORIZED
Tank Weight JSON, formula, UI, results, FAQ = FROZEN
Schema / Dataset / License / sitemap / global components = NOT AUTHORIZED
Other material files and data/materials.json = NOT AUTHORIZED
Commit / Push / PR / Merge / Deploy = NOT AUTHORIZED
```

## Record status

Authorization was verified before implementation. The resulting implementation and evidence are recorded in `docs/seo/batch-1/BATCH_1_PHASE_3_IMPLEMENTATION_REPORT.md`.