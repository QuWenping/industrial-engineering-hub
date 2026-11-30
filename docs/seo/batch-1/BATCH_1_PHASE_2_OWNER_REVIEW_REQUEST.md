# Batch 1 Phase 2 Owner Review Request

**Status:** `READY FOR OWNER REVIEW`  
**Project:** Industrial Engineering Studio SEO Sprint V1.4  
**Phase:** Batch 1 / Phase 2  
**Review date:** 2026-11-30 (Asia/Shanghai)  
**Workspace:** `E:\Projects\industrial-engineering-hub-seo`  
**Production changes:** `NONE`  
**Implementation authorization:** `NOT GRANTED`

## 1. Executive decision summary

| Decision item | Recommendation | Current state |
|---|---|---|
| Batch 0 working baseline | Keep closed and unchanged | Evidence present; protected assets 12/12 MATCH |
| Diesel Title | `MAINTAIN` | No change proposed |
| Diesel SG/API numerical values | `HOLD` | `PENDING ENGINEERING APPROVAL`; no value changed |
| Diesel internal links | Review three contextual links | Exact Diff prepared; `NOT APPLIED` |
| Diesel non-data wording | Review two low-risk limit sentences | Exact Diff prepared; `NOT APPLIED` |
| Tank Weight `890 kg` / `963 kg` | `HOLD` | Engineering reconciliation incomplete; both numbers preserved |
| Tank Weight non-calculation wording | Review two direct expression-aligned clarifications | Exact Diff prepared; `NOT APPLIED` |
| Tank result-label / FAQ candidates | Separate approval required | `MEDIUM` risk; not recommended for first text patch |
| Formulas, calculator data, materials, Schema, Dataset/License | Continue frozen | No change |
| Commit / push / PR / merge / deploy | Not authorized | Not executed |

The central constraint remains: do not change Tank Weight engineering content merely to accelerate SEO work.

## 2. Completed deliverables

| Deliverable | Purpose | SHA-256 |
|---|---|---|
| `docs/seo/batch-1/engineering-review/DIESEL_SG_API_DATA_REVIEW.md` | SG/API conversion, source and scope review | `9f2dbfd16384dfc50ae97a00ff7306b336dbd408f3743892176cda4eb3860a1b` |
| `docs/seo/batch-1/engineering-review/TANK_WEIGHT_890_963_RECONCILIATION.md` | 890/963 kg calculation-base reconciliation | `3cac1d2bca7bf5119164744ce8f29dbfe89b1eb74f6b841b6e002218e5a96f50` |
| `docs/seo/batch-1/proposals/DIESEL_INTERNAL_LINK_EXACT_DIFF.md` | Three internal-link hunks and context checks | `780c9b3fcf2fd88fa48c82081a2eaef9cf8ed96db855cb98d6b78c7d8bdef038` |
| `docs/seo/batch-1/proposals/DIESEL_CONTENT_EXACT_DIFF.md` | Two non-data Diesel wording candidates | `f8e677bf3896db94449d693a113044c2e480dad12d05d95e4d151188d342ba76` |
| `docs/seo/batch-1/proposals/TANK_WEIGHT_CONTENT_EXACT_DIFF.md` | Protected Tank wording candidates and exclusions | `7c3fa67e014609ae8ed113b3fc40813dab3d0fc340d80bfc9b78603c66570784` |
| `docs/seo/batch-1/BATCH_1_PHASE_2_OWNER_REVIEW_REQUEST.md` | This consolidated approval request | listed after creation |

## 3. Engineering review A — Diesel SG/API

### 3.1 Verified mathematical relationship

The page formula is:

```text
API = 141.5 / SG - 131.5
SG = 141.5 / (API + 131.5)
```

| Input | Conversion |
|---|---|
| SG 0.820 | 41.06°API |
| SG 0.845 | 35.96°API |
| SG 0.840 | 36.95°API |
| API 36 | SG 0.844776 |
| API 38 | SG 0.834808 |

The arithmetic is `VERIFIED`, but the two published ranges are not a complete one-to-one set. The page does not establish that both came from the same grade, region, sample population, reference condition and source.

### 3.2 Final status

```text
DIESEL_SG_API_CONVERSION = VERIFIED
DIESEL_SG_API_SOURCE = SOURCE NOT VERIFIED
DIESEL_SG_API_COMMON_APPLICABILITY = PENDING ENGINEERING APPROVAL
DIESEL_SG_API_NUMERICAL_CHANGE = NOT PROPOSED
DIESEL_FAQ_NUMBERS_CHANGE = NOT PROPOSED
OVERALL_DIESEL_DATA_DECISION = PENDING ENGINEERING APPROVAL
```

No source, test method, grade, region or replacement value was invented.

## 4. Engineering review B — Tank Weight 890/963 kg

### 4.1 Shared example basis

```text
D = 3 m
H = 6 m shell
t = 8 mm
Carbon steel density = 7,850 kg/m³
Liquid density = 1,000 kg/m³
```

| Component/result | Calculated value | Basis |
|---|---:|---|
| Cylindrical shell | 3,551.26 kg | `pi * D * H * t * rho` |
| One 2:1 elliptical head | 481.33 kg | `1.0843 * pi * D² / 4 * t * rho` |
| Two 2:1 elliptical heads | 962.66 kg | `2 * 481.33 kg` |
| Full cylindrical-shell water | 42,411.50 kg | `pi * (D/2)² * H * 1,000` |
| Option 4 empty result | 4,513.91 kg | shell + two formed heads |
| Option 4 filled result | 46,925.41 kg | shell + two formed heads + full-shell water |
| Empty result using an 890 kg head allowance | 4,441.26 kg | shell + 890 kg |
| Filled result using an 890 kg head allowance | 46,852.76 kg | shell + 890 kg + full-shell water |

### 4.2 Conclusion

```text
TANK_WEIGHT_890_SOURCE = UNKNOWN
TANK_WEIGHT_963_SOURCE = VERIFIED FOR CURRENT EXPRESSION
TANK_WEIGHT_890_963_RELATIONSHIP = PENDING ENGINEERING APPROVAL
TANK_WEIGHT_FORMULA = FROZEN
TANK_WEIGHT_JSON_NUMBERS = FROZEN
TANK_WEIGHT_FAQ_NUMBERS = FROZEN
```

The page also contains a separate text/formula inconsistency: `content.formula_explanation` at line 178 uses `(D/2 - thickness)^2`, while the actual expression uses `(D/2)^2`. This was recorded, not modified.

## 5. Diesel internal-link proposal

All target files exist and no target path currently appears in `content/materials/diesel.mdx`.

| ID | Target | Proposed anchor/context | Risk | Recommendation |
|---|---|---|---|---|
| D-LINK-01 | `/guides/pump-selection-guide` | `Pump Selection Guide`, after diesel pumping/viscosity context | `LOW` | `ACCEPT FOR OWNER REVIEW` |
| D-LINK-02 | `/guides/pressure-drop-pipes` | `Pipe Pressure Drop Calculation Guide`, after pipeline batching context | `LOW` | `ACCEPT FOR OWNER REVIEW` |
| D-LINK-03 | `/guides/tank-design-basics` | `Tank and Vessel Design Basics`, after storage sizing context | `LOW` | `ACCEPT FOR OWNER REVIEW` |

Exact line numbers, before/after hunks, search intent and engineering relevance are in `DIESEL_INTERNAL_LINK_EXACT_DIFF.md`.

No link was added. The existing five calculator links and eight frontmatter related entries remain unchanged.

## 6. Diesel content proposal

| ID | Candidate | Engineering/data dependency | Risk | Recommendation |
|---|---|---|---|---|
| D-TEXT-01 | Add a generic purchasing/custody-transfer/compliance use boundary after line 35 | No numerical or source change | `LOW` | `ACCEPT FOR OWNER REVIEW` |
| D-TEXT-02 | Add the same generic use boundary to the SG FAQ while preserving `0.82-0.845` and `36-38` exactly | Does not resolve the range mismatch | `LOW` | `CONDITIONAL REVIEW` |
| D-DATA-01 | Correct SG/API values | Requires approved engineering source and scope | `HIGH` if changed without evidence | `DEFER` |
| D-TITLE-01 | Change Diesel Title | Existing title matches primary query and was approved as maintain | `HIGH` relative to unnecessary change | `MAINTAIN` |

No new standard edition, test method, source, grade, region or material value is introduced.

## 7. Tank Weight content proposal

| ID | Target field | Candidate | Risk | Recommendation |
|---|---|---|---|---|
| TW-TEXT-01 | `content.sections[0].body` (line 182) | Replace contradictory head text; state selected structure is automatic and liquid uses cylinder volume only | `LOW-MEDIUM` | Review for limited approval |
| TW-TEXT-02 | `content.sections[6].body`, Option 4 paragraph (line 198) | State that horizontal filled weight is a conservative full-shell estimate, not partial-fill | `LOW-MEDIUM` | Review for limited approval |
| TW-TEXT-03 | `result.label` (line 90) | `Total Weight (selected structure + liquid)` | `MEDIUM` | Hold for separate result-definition/UX approval |
| TW-TEXT-04 | Worked example (line 186) | Add geometry-reconciliation caution; preserve `890`, `4,440`, `46,850` exactly | `MEDIUM` | Hold until 890 kg basis is confirmed |
| TW-TEXT-05 | FAQ 10 (line 146) | Clarify calculator-versus-installed scope; preserve `963`, `4,514`, `46,925` exactly | `MEDIUM` | Blocked pending engineering approval |

Only the exact wording in `TANK_WEIGHT_CONTENT_EXACT_DIFF.md` is proposed. The `890 kg` and `963 kg` values are not replaced, deleted or normalized.

Explicitly excluded:

- splitting Empty and Filled into separate results;
- changing a shared Calculator component;
- changing any formula, input, unit conversion, material density or test expectation;
- changing Schema, Dataset, License or production deployment.

## 8. Proposed modification scope

| File | Current task action | Possible future action | Approval state |
|---|---|---|---|
| `content/materials/diesel.mdx` | Read only | Content and/or link hunks from the two Diesel proposals | `NOT APPROVED / NOT APPLIED` |
| `content/calculators/tank-weight-calculator.json` | Read only | Selected text fields only, if separately approved | `NOT APPROVED / NOT APPLIED` |
| `src/components/calculator/**` | No action | No change proposed | `OUT OF SCOPE` |
| `src/app/tools/[slug]/page.tsx` | No action | No change proposed | `OUT OF SCOPE / PROTECTED` |
| Formula, material data, Schema, Dataset, License | No action | No change proposed | `FROZEN` |
| `docs/seo/batch-1/**` | Six report files created | Owner review only | `THIS TASK` |

No product-code file was modified by this phase.

## 9. Required regression and acceptance design

No implementation tests have been run because no product change has been applied. A future approved implementation must run the applicable set below.

### Diesel links and wording

```text
npm run test:safe-markdown
npm run test:related-resolver
npm run build
git diff --check
```

Additional checks:

- exact approved internal `href` values and anchor counts;
- no external/raw-HTML/forged-path insertion;
- no title, meta, H1 or SG/API numerical changes;
- no loss of tables, calculator embed or FAQ content;
- no new JSON-LD type.

### Tank Weight text

```text
npm run test:calculators
npm run build
git diff --check
```

Additional checks:

- valid JSON after field-level edits;
- all seven Tank Weight scenarios unchanged and passing;
- single result remains, with no Empty/Filled split;
- all input definitions, options, defaults and units unchanged;
- protected calculator engine/material hashes remain MATCH;
- approved Tank JSON text receives a new controlled hash baseline while frozen formula/data hashes remain unchanged.

## 10. Git and protection verification

| Check | Result |
|---|---|
| Branch | `main` |
| HEAD | `e14d8a7ca31c843097f0cdcd6622cb8695b059e3` |
| Staged files | `0` |
| Expected starting status | `31` visible entries |
| Current status after six task-created reports | `37` expected entries |
| Modified tracked files | `7`, all pre-existing Batch 0/SEO workspace changes |
| New product-code modification by this task | `0` |
| `git diff --check` | exit `0` |
| `git diff --cached --check` | exit `0` |
| Protected assets | `12/12 MATCH` |
| Commit / push / PR / merge / deploy | none |

### Protected SHA-256 results

| Asset | SHA-256 |
|---|---|
| `src/lib/calculator/engine.ts` | `71ea64d4416a63b7d2336fb29d027dd12b5001b2740d74d39698e31ea118ab53` |
| `src/lib/calculator/units.ts` | `d968d0a5d98b364ad50327052dffc35b4e4c14495eb8f069a17ae573c47c939e` |
| `src/lib/calculator/loader.ts` | `7bc74c2d0c35f54bdde348eb91f2c02a5f8a0695673c07d46283a303e437105c` |
| `src/lib/calculator/parser.ts` | `c48baa3d49f38480f981b482c159b556d341db5cf0d5d1c3334e6a0ba18fe4d6` |
| `content/materials/diesel.mdx` | `81a87ad7cf805733fc3a3eeb66e1ba7aa29f2bcd20a196f7e63452532db3abee` |
| `content/materials/glass.mdx` | `251e7bb67f75e0883edc4decf252013edee7f82ecbab0d1cf661febcb247cb09` |
| `content/materials/brass.mdx` | `f7b8c76e69dae267107002ebaafe6c140b531a9e89d4f102782d3cee50817f36` |
| `content/materials/copper.mdx` | `2e7586092e1a53df61529df5ead437c9b12a2685323247cf28460c3e5547124d` |
| `content/materials/hdpe.mdx` | `61397a50c2367a3a4c65e37c13deb1fe21461e2a99003b464345acae4edfb3ea` |
| `content/materials/concrete.mdx` | `0255fedffb8c97f90f424b475c6a81545809bc629a5cbe3f2505fa5d05e7b9d4` |
| `src/components/seo/SEO.tsx` | `1364ae154df4ea9cc81f65d38b26ee732ca64285d2704380e70a0eada4010c17` |
| `src/lib/seo/audit.ts` | `f0549ff029bd6f79c250d910bed6f462bcaf63983929d075f6a70c2ceabbf686` |

## 11. Questions requiring the engineering owner

### Diesel

1. Which exact fuel grade, market/region and standard edition governs the SG/API FAQ: EN 590, ASTM D975, another specification, or a generic reference?
2. What reference temperature and test/conversion basis apply to the API range?
3. Were SG and API taken from the same product population and condition?
4. What source document, table or authoritative link supports the SG/API sentence?
5. Who reviewed this claim, and on what date?
6. Should the page retain both ranges, qualify them with separate scopes, or defer the API statement?

### Tank Weight

1. What head geometry and developed area produce the `890 kg` allowance?
2. Are `890 kg` and `963 kg` intended to represent the same head type, thickness and density basis?
3. Are base plates, top plates, nozzles, manways, reinforcing pads, saddles, skirts and internal supports included in either example?
4. Is the entered thickness nominal, as-built, or adjusted for corrosion allowance?
5. Should liquid volume remain a cylindrical-shell estimate, or eventually include head/cone volume?
6. Should horizontal filled weight remain an explicitly conservative full-shell estimate?
7. What single result label best represents the current output without implying a complete installed-vessel weight?
8. Should FAQ 10 and the worked example retain both numbers with explicit unique scopes, or should one be revised after source approval?
9. Is a separate task authorized to correct the `content.formula_explanation` text from `(D/2 - thickness)^2` to match the expression's `(D/2)^2`?

## 12. Owner approval checklist

- [ ] Approve D-LINK-01 for implementation preparation.
- [ ] Approve D-LINK-02 for implementation preparation.
- [ ] Approve D-LINK-03 for implementation preparation.
- [ ] Approve D-TEXT-01 as a low-risk Diesel wording candidate.
- [ ] Accept or reject D-TEXT-02 without changing SG/API numbers.
- [ ] Keep Diesel SG/API values frozen.
- [ ] Keep Diesel Title as `MAINTAIN`.
- [ ] Approve TW-TEXT-01 for limited text-patch preparation.
- [ ] Approve TW-TEXT-02 for limited text-patch preparation.
- [ ] Decide whether TW-TEXT-03, TW-TEXT-04 and TW-TEXT-05 receive separate review.
- [ ] Confirm that formulas, material data, Schema, Dataset and License remain frozen.
- [ ] Confirm that commit, push, PR, merge and deployment remain unauthorized.

## 13. Final status

```text
BATCH_1_PHASE_2 = COMPLETE
ENGINEERING_REVIEWS = COMPLETE
EXACT_DIFF_PROPOSALS = COMPLETE
PRODUCTION_CODE_MODIFICATION = NOT AUTHORIZED
DIESEL_DATA_MODIFICATION = NOT EXECUTED
TANK_WEIGHT_FORMULA_MODIFICATION = NOT EXECUTED
TANK_WEIGHT_JSON_MODIFICATION = NOT EXECUTED
MATERIAL_DATA_MODIFICATION = NOT EXECUTED
SCHEMA_MODIFICATION = NOT EXECUTED
GIT_COMMIT = NOT EXECUTED
GIT_PUSH = NOT EXECUTED
PR_MERGE = NOT EXECUTED
PRODUCTION_DEPLOY = NOT EXECUTED
OWNER_REVIEW = REQUIRED
```

`READY FOR OWNER REVIEW — NO IMPLEMENTATION PERFORMED`
