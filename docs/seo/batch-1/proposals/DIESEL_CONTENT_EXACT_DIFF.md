# Diesel Content Exact Diff Proposal

- Page: `/materials/diesel`
- Source: `content/materials/diesel.mdx`
- Review date: 2026-11-30 (Asia/Shanghai)
- Status: `DIFF_PREPARED_PENDING_OWNER_APPROVAL`
- Application status: `NOT APPLIED`
- Diesel title: `MAINTAIN`
- SG/API data decision: `PENDING ENGINEERING APPROVAL`

## 1. Scope and non-goals

This proposal covers non-data wording only:

- first-screen explanation;
- material-parameter interpretation;
- FAQ framing;
- engineering-application explanation;
- page hierarchy.

It does not change any SG/API number, density value, temperature, fuel grade, standard version, test method, source claim or example calculation. It does not add `FAQPage`, `Dataset`, license output or Schema.

## 2. Review of existing page structure

| Area | Current evidence | Recommendation |
|---|---|---|
| First screen | Title, description, overview and a nominal density formula already establish the page's information intent | `NO CHANGE`; do not add another competing value or sales claim |
| Material-parameter explanation | Lines 26-49 explain grade and temperature dependence, but the purchasing/fitness-for-use boundary can be stated more directly | Prepare one low-risk limit sentence |
| FAQ | SG/API FAQ is technically unfinished pending source review; surrounding text can caution against generic use without changing the numbers | Prepare one low-risk limit sentence |
| Engineering applications | Pumping, storage and emissions sections provide useful context and are not thin | `NO CHANGE`; do not insert generic keyword paragraphs |
| Page hierarchy | Overview → properties → conversions → applications → storage → FAQ is coherent | `NO CHANGE`; do not reorganize the page in this phase |

## 3. Exact content candidates

### D-TEXT-01 — Material-parameter use boundary

Current source, lines 35-37:

```text
35: Two grades that look identical on a specification sheet can differ in density by 40-60 kg/m³, which is 5-7% of the delivered mass. On a 30,000 L delivery that is roughly 1.5-2 tonnes, so always state the grade and the reference temperature (15°C in ISO/EN practice, 20°C in lab data) when quoting a diesel density value.
36:
37: ## Physical Properties (#2 Diesel, 15°C)
```

Proposed unified diff:

```diff
@@ -35,6 +35,10 @@
-Two grades that look identical on a specification sheet can differ in density by 40-60 kg/m³, which is 5-7% of the delivered mass. On a 30,000 L delivery that is roughly 1.5-2 tonnes, so always state the grade and the reference temperature (15°C in ISO/EN practice, 20°C in lab data) when quoting a diesel density value.
+Two grades that look identical on a specification sheet can differ in density by 40-60 kg/m³, which is 5-7% of the delivered mass. On a 30,000 L delivery that is roughly 1.5-2 tonnes, so always state the grade and the reference temperature (15°C in ISO/EN practice, 20°C in lab data) when quoting a diesel density value. For purchasing, custody-transfer, or compliance decisions, verify the applicable grade, reference temperature, test method, and governing specification rather than relying only on a generic handbook range.
 
 ## Physical Properties (#2 Diesel, 15°C)
```

| Field | Value |
|---|---|
| Engineering meaning | Distinguishes a generic reference range from a transaction- or compliance-grade determination |
| Scope | Material-parameter interpretation; no value added or removed |
| New data introduced | None |
| New standard/test identifier introduced | None |
| Depends on engineering decision | No, provided the wording remains generic |
| User search intent | Users comparing diesel-density values should understand why grade and reference conditions matter |
| Risk | `LOW` |
| Recommendation | `ACCEPT FOR OWNER REVIEW` |

### D-TEXT-02 — FAQ use boundary without changing SG/API values

Current source, lines 199-201:

```text
199: **What is the specific gravity of diesel?**
200: Specific gravity (SG) of diesel at 15°C is typically 0.82-0.845 (relative to water at 4°C). API gravity is approximately 36-38 degrees.
201:
```

Proposed unified diff:

```diff
@@ -199,3 +199,3 @@
 **What is the specific gravity of diesel?**
-Specific gravity (SG) of diesel at 15°C is typically 0.82-0.845 (relative to water at 4°C). API gravity is approximately 36-38 degrees.
+Specific gravity (SG) of diesel at 15°C is typically 0.82-0.845 (relative to water at 4°C). API gravity is approximately 36-38 degrees. These are typical reference ranges; verify the applicable grade, reference temperature, test method, and governing specification for the intended use.
```

| Field | Value |
|---|---|
| Engineering meaning | Adds a use boundary while preserving the exact SG range `0.82-0.845` and API range `36-38` |
| Scope | Visible FAQ wording only |
| New data introduced | None |
| New standard/test identifier introduced | None |
| Depends on engineering decision | The numerical relationship remains `PENDING ENGINEERING APPROVAL`; this sentence does not resolve it |
| User search intent | Answers the specific-gravity question while warning that the answer is not a universal purchase specification |
| Risk | `LOW` |
| Recommendation | `ACCEPT FOR OWNER REVIEW` only if the owner accepts generic use-boundary wording before source reconciliation |

## 4. Explicitly deferred content

| Candidate | Status | Reason |
|---|---|---|
| Change SG range from `0.82-0.845` | `DEFERRED` | Source, sample population, and common applicability are not established |
| Change API range from `36-38` | `DEFERRED` | The ranges do not fully reconcile under the page formula and require engineering decision |
| Add a standard edition, test method or source link | `DEFERRED` | No approved source evidence was supplied |
| Rewrite first-screen introduction | `NOT RECOMMENDED` | Existing title, description and overview already match the information intent |
| Add FAQPage Schema | `DEFERRED` | Separate Schema authorization required |
| Change Diesel Title | `MAINTAIN` | Owner decision already recorded |
| Add internal guide links | `SEPARATE PROPOSAL` | See `DIESEL_INTERNAL_LINK_EXACT_DIFF.md` |

## 5. Test and acceptance plan

If separately approved and applied later:

```text
npm run test:safe-markdown
npm run build
git diff --check
```

Manual checks:

- The SG and API numerical strings are byte-for-byte unchanged.
- No new external link, raw HTML, standard edition, source or material property appears.
- The Diesel Title, Meta Description, H1, canonical, OG and Twitter fields remain unchanged.
- Tables, formula callouts, calculator embed and all FAQ answers render without content loss.
- Existing JSON-LD types remain unchanged.
- A rendered page comparison confirms that only the approved text candidates changed.

## 6. Rollback plan

Both candidates are single-paragraph replacements in `content/materials/diesel.mdx`. Roll back only the approved line and preserve all other Diesel content and Batch 0 changes.

## 7. Final state

```text
DIESEL_CONTENT_DIFF = PREPARED
DIESEL_TITLE_CHANGE = NOT PROPOSED
DIESEL_SG_API_CHANGE = NOT PROPOSED
DIESEL_CONTENT_APPLIED = FALSE
PRODUCTION_CODE_MODIFICATION = NOT AUTHORIZED
```
