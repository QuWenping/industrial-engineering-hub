# Tank Weight Content Exact Diff Proposal

- Page: `/tools/tank-weight-calculator`
- Source: `content/calculators/tank-weight-calculator.json`
- Review date: 2026-11-30 (Asia/Shanghai)
- Page status: `PROTECTED`
- Proposal status: `DIFF_PREPARED_PENDING_OWNER_AND_ENGINEERING_APPROVAL`
- Application status: `NOT APPLIED`
- Formula / calculation logic: `FROZEN`
- `890 kg` / `963 kg`: `BOTH PRESERVED`
- Shared Calculator component: `NO CHANGE`

## 1. Evidence boundary

The current expression is the authority for what the calculator includes:

```text
pi * diameter * height * thickness * density
+ selected-structure head/cone plate term
+ pi * (diameter/2)^2 * height * liquid_density
```

Verified behavior:

| Item | Current behavior |
|---|---|
| Cylindrical shell | Included for every structure |
| Option 1 end plates | Not included |
| Option 2 | One 2:1 elliptical head included |
| Option 3 | One 60-degree conical bottom included |
| Option 4 | Two 2:1 elliptical heads included |
| Liquid | Full cylindrical-shell volume only |
| Heads/cones liquid | Not included |
| Horizontal result | Full-shell conservative estimate, not partial-fill |
| Nozzles/manways/saddles/skirts/supports | Not included |

No formula, input, unit conversion, test expectation, material density, result count or Schema is proposed for change.

## 2. Required topic coverage

| Topic | Proposal ID | Decision |
|---|---|---|
| Head weight explanation | TW-TEXT-01 | Exact text replacement prepared; `LOW-MEDIUM` risk |
| Liquid-weight applicability | TW-TEXT-01 | Exact text replacement prepared; `LOW-MEDIUM` risk |
| Horizontal mode estimate | TW-TEXT-02 | Exact text addition prepared; `LOW-MEDIUM` risk |
| Total Weight result name/definition | TW-TEXT-03 | Exact one-line candidate prepared; `MEDIUM` risk; recommend separate review |
| Example calculation explanation | TW-TEXT-04 | Caution sentence prepared without changing numbers; `MEDIUM` risk; hold until engineering confirms |
| Existing FAQ 10 boundary | TW-TEXT-05 | Candidate preserves all numbers; `MEDIUM` risk; blocked pending engineering approval |
| `content.formula_explanation` inconsistency | DEFERRED | Frozen field; record only, no diff |

## 3. TW-TEXT-01 — Align section text with the current structure expression

Current source, line 182. The JSON string uses `\n`; line breaks below are shown for review readability.

```text
Empty (shell) weight: W_shell = pi x D x t x H x rho, where D = tank diameter (m), t = wall thickness (m, converted from mm), H = shell height (m), rho = material density (kg/m3). The shell weight is the steel volume of the cylindrical wall (surface area pi x D x H times thickness) multiplied by density.

Heads: each flat/elliptical head adds approximately pi x D^2 / 4 x t x rho for a flat head, and roughly 5-10% of shell weight for two 2:1 elliptical heads. This engine reports shell + liquid weight; add head weight separately for total empty vessel weight.

Liquid weight: W_liquid = pi x (D/2)^2 x H x rho_liquid. Filled weight = empty weight + liquid weight. Always use the filled weight for foundation design and the empty weight plus fittings for transport planning.
```

Proposed replacement for line 182:

```text
Empty (shell) weight: W_shell = pi x D x t x H x rho, where D = tank diameter (m), t = wall thickness (m, converted from mm), H = shell height (m), rho = material density (kg/m3). The shell weight is the steel volume of the cylindrical wall (surface area pi x D x H times thickness) multiplied by density.

End structures: the selected structure adds plate weight to the cylindrical shell. Option 1 adds no end plate; option 2 adds one 2:1 elliptical head; option 3 adds a 60 degree conical bottom; and option 4 adds two 2:1 elliptical heads. Those selected head or cone plate weights are already included by the calculator, so do not add them a second time.

Liquid weight: W_liquid = pi x (D/2)^2 x H x rho_liquid. Liquid weight uses the full cylindrical shell volume only; it does not include liquid contained in heads or a cone, and a horizontal result is a conservative full-shell estimate rather than a partial-fill calculation. Filled weight = empty weight + liquid weight. Always use the filled weight for foundation design and the empty weight plus fittings for transport planning.
```

### Exact source-level hunk

```diff
@@ content.sections[0].body (line 182) @@
- "body": "Empty (shell) weight: ...\nHeads: each flat/elliptical head adds approximately pi x D^2 / 4 x t x rho for a flat head, and roughly 5-10% of shell weight for two 2:1 elliptical heads. This engine reports shell + liquid weight; add head weight separately for total empty vessel weight.\nLiquid weight: W_liquid = pi x (D/2)^2 x H x rho_liquid. Filled weight = empty weight + liquid weight. Always use the filled weight for foundation design and the empty weight plus fittings for transport planning."
+ "body": "Empty (shell) weight: ...\nEnd structures: the selected structure adds plate weight to the cylindrical shell. Option 1 adds no end plate; option 2 adds one 2:1 elliptical head; option 3 adds a 60 degree conical bottom; and option 4 adds two 2:1 elliptical heads. Those selected head or cone plate weights are already included by the calculator, so do not add them a second time.\nLiquid weight: W_liquid = pi x (D/2)^2 x H x rho_liquid. Liquid weight uses the full cylindrical shell volume only; it does not include liquid contained in heads or a cone, and a horizontal result is a conservative full-shell estimate rather than a partial-fill calculation. Filled weight = empty weight + liquid weight. Always use the filled weight for foundation design and the empty weight plus fittings for transport planning."
```

The `...` in the diff denotes unchanged leading text shown in full above; implementation must replace only the two changed paragraphs in the exact JSON field.

| Field | Value |
|---|---|
| Engineering meaning | Explains exactly which plate and liquid terms are included |
| Scope | `content.sections[0].body` only |
| Formula dependency | None; text is derived from the frozen expression |
| New data introduced | None |
| Engineering-owner dependency | Recommended review because the text defines result scope |
| Risk | `LOW-MEDIUM` |
| Recommendation | `ACCEPT FOR LIMITED OWNER REVIEW` |

## 4. TW-TEXT-02 — Horizontal mode is a conservative full-shell estimate

Current line 198, Option 4 paragraph:

```text
Option 4 - horizontal cylinder with two 2:1 elliptical heads. The standard horizontal storage vessel, with both ends formed, so twice a single head plate is added (about 27% of shell plate at H = 2D). Saddles, nozzles, manways and the reinforcing pads around them are not included.
```

Proposed replacement for that paragraph only:

```text
Option 4 - horizontal cylinder with two 2:1 elliptical heads. The standard horizontal storage vessel, with both ends formed, so twice a single head plate is added (about 27% of shell plate at H = 2D). The liquid result remains a full-cylinder-shell estimate; it does not calculate a partial liquid level or the liquid volume in the two heads. Treat the filled result for a horizontal vessel as a conservative estimate only. Saddles, nozzles, manways and the reinforcing pads around them are not included.
```

### Exact source-level hunk

```diff
@@ content.sections[6].body, Option 4 paragraph (line 198) @@
-Option 4 - horizontal cylinder with two 2:1 elliptical heads. The standard horizontal storage vessel, with both ends formed, so twice a single head plate is added (about 27% of shell plate at H = 2D). Saddles, nozzles, manways and the reinforcing pads around them are not included.
+Option 4 - horizontal cylinder with two 2:1 elliptical heads. The standard horizontal storage vessel, with both ends formed, so twice a single head plate is added (about 27% of shell plate at H = 2D). The liquid result remains a full-cylinder-shell estimate; it does not calculate a partial liquid level or the liquid volume in the two heads. Treat the filled result for a horizontal vessel as a conservative estimate only. Saddles, nozzles, manways and the reinforcing pads around them are not included.
```

| Field | Value |
|---|---|
| Engineering meaning | Prevents users from treating the horizontal filled weight as a partial-fill result |
| Scope | `content.sections[6].body`, Option 4 paragraph |
| Formula dependency | None; mirrors `(D/2)^2 * H` liquid expression |
| New data introduced | None |
| Engineering-owner dependency | Recommended review of conservative-estimate wording |
| Risk | `LOW-MEDIUM` |
| Recommendation | `ACCEPT FOR LIMITED OWNER REVIEW` |

## 5. TW-TEXT-03 — Result label candidate

Current source, line 90:

```text
90: "label": "Total Weight (shell + water)",
```

Candidate:

```diff
@@ result.label (line 90) @@
- "label": "Total Weight (shell + water)",
+ "label": "Total Weight (selected structure + liquid)",
```

| Field | Value |
|---|---|
| Engineering meaning | Label no longer implies water-only liquid or a shell-only structure |
| Scope | Display label only; no result split, formula or output count change |
| Formula dependency | Text reflects current inputs and expression |
| New data introduced | None |
| Engineering-owner dependency | Yes, because this changes how the single primary result is defined to users |
| Risk | `MEDIUM` |
| Recommendation | `HOLD FOR SEPARATE UX/DEFINITION APPROVAL`; do not include in the first text patch |

This proposal does not split Empty and Filled results and does not modify a shared Calculator component.

## 6. TW-TEXT-04 — Example calculation explanation

Current source, line 186, final sentence:

```text
If two 8 mm elliptical heads are added (approx 890 kg), the full empty vessel weight is about 4,440 kg and the filled total is about 46,850 kg.
```

`890 kg`, `4,440 kg`, `46,850 kg` and the method text must remain unchanged in this phase.

A cautious explanatory sentence can be appended without changing those numbers:

```text
Head-plate weight depends on the selected geometry; do not combine this allowance with a take-off using a different head type, thickness, or density without reconciling the assumptions.
```

| Field | Value |
|---|---|
| Engineering meaning | Warns against mixing the example allowance with a different head take-off |
| Scope | Example explanation only |
| Numbers changed | None |
| Formula dependency | None |
| Depends on engineering decision | Yes, because the source of `890 kg` remains `UNKNOWN` |
| Risk | `MEDIUM`; `HIGH` if any number is changed |
| Recommendation | `HOLD WITH TW-TEXT-05` until the engineering owner confirms the 890 kg basis |

## 7. TW-TEXT-05 — FAQ 10 boundary candidate

Current source, lines 144-146:

```text
"q": "How much does a horizontal tank weigh?",
"a": "A horizontal tank weighs the shell plus two heads plus its saddles. For a 3 m diameter, 6 m shell, 8 mm carbon steel vessel the shell is 3,551 kg and two 2:1 elliptical heads add about 963 kg, giving roughly 4,514 kg empty and 46,925 kg full of water on a full-shell basis. Horizontal vessels are usually not filled above the top of the shell, so the real operating weight is a little lower. Select option 4 in the calculator to get this figure automatically."
```

Candidate answer, preserving `963 kg`, `4,514 kg` and `46,925 kg` exactly:

```text
A horizontal tank's installed weight includes the shell, two heads, saddles and other attachments. For a 3 m diameter, 6 m shell, 8 mm carbon steel vessel, the shell is 3,551 kg and two 2:1 elliptical heads add about 963 kg. The calculator's 4,514 kg empty result covers the selected shell and heads only; its 46,925 kg filled result uses a conservative full-shell water estimate. Add saddles, nozzles, manways and other accessories separately. Select option 4 in the calculator to get the calculator result automatically.
```

| Field | Value |
|---|---|
| Engineering meaning | Separates calculator scope from complete installed-vessel weight |
| Scope | FAQ 10 answer wording only |
| Existing numbers changed | None |
| Formula dependency | None; clarifies saddle/accessory exclusion already present in the expression explanation |
| Depends on engineering decision | Yes, because the FAQ contains the `963 kg` statement under reconciliation |
| Risk | `MEDIUM` |
| Recommendation | `BLOCKED PENDING ENGINEERING APPROVAL`; do not apply with the first low-risk text patch |

## 8. Deferred inconsistency in `content.formula_explanation`

Current line 178 says:

```text
Liquid Volume = pi x (D/2 - thickness)^2 x height.
```

The current formula expression uses:

```text
pi * (diameter/2)^2 * height * liquid_density
```

This is a real text/formula inconsistency, but `content.formula_explanation` is treated as part of the frozen calculation-definition surface in this phase. No diff is proposed here. The owner should decide later whether this field can be corrected independently of the formula object, with a full JSON and page review.

## 9. Explicit exclusions

```text
formula.expression = NO CHANGE
formula.unit = NO CHANGE
formula.explanation = NO CHANGE
inputs = NO CHANGE
tests = NO CHANGE
visualization = NO CHANGE
material densities = NO CHANGE
890 kg = NO CHANGE
963 kg = NO CHANGE
4,440 kg / 46,850 kg = NO CHANGE
4,514 kg / 46,925 kg = NO CHANGE
Empty/Filled result split = NOT PROPOSED
Shared Calculator component = NO CHANGE
Schema / Dataset / License = NO CHANGE
```

## 10. Test and acceptance plan for a later approved text-only patch

```text
npm run test:calculators
npm run build
git diff --check
```

Additional checks:

- Parse the JSON and confirm the file remains valid.
- Confirm all calculator test expectations remain unchanged and pass.
- Confirm the seven Tank Weight scenarios still return their baseline results.
- Confirm input labels, default values, options and units are unchanged.
- Confirm the page still has one primary result and no Empty/Filled split.
- Confirm `890 kg`, `963 kg`, `4,440 kg`, `46,850 kg`, `4,514 kg` and `46,925 kg` remain byte-for-byte unchanged unless separately approved.
- Confirm the calculator engine, materials data and shared components retain their approved SHA-256 baselines.
- Compare before/after rendered text and JSON-LD; no Schema addition is expected.

## 11. Rollback plan

Apply each approved field as a separate JSON hunk. Rollback must restore only the affected string field and must not reset or replace the full file. Preserve before/after JSON, rendered HTML and test evidence. No commit, push, merge or deployment is authorized.

## 12. Final state

```text
TANK_WEIGHT_CONTENT_DIFF = PREPARED
LOW_RISK_TEXT_CANDIDATES = TW-TEXT-01, TW-TEXT-02
MEDIUM_RISK_HOLD_ITEMS = TW-TEXT-03, TW-TEXT-04, TW-TEXT-05
FORMULA_CHANGE = NONE
JSON_NUMERICAL_CHANGE = NONE
TANK_WEIGHT_CONTENT_APPLIED = FALSE
OWNER_APPROVAL_REQUIRED = TRUE
```
