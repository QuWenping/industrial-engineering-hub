# Tank Weight 890/963 Reconciliation Review

- Page: `/tools/tank-weight-calculator`
- Source file: `content/calculators/tank-weight-calculator.json`
- Review date: 2026-11-30 (Asia/Shanghai)
- Review type: read-only engineering reconciliation
- Production changes: `NOT AUTHORIZED / NOT APPLIED`
- Overall decision: `PENDING ENGINEERING APPROVAL`

## 1. Scope and decision boundary

This review records where `890 kg` and `963 kg` appear, the current calculator expression's boundary, and the evidence needed to reconcile them.

It does not modify the JSON, formula, calculation logic, tests, page numbers, FAQ, result labels, material data, or shared calculator components. Values without enough evidence are marked `UNKNOWN`.

## 2. Locations of the two values and related text

| Source location | Current content | Meaning in the page |
|---:|---|---|
| `formula.expression`, line 13 | Shell term plus structure-dependent head/cone term plus full cylindrical-shell liquid term | Current executable calculation definition |
| `formula.explanation`, line 15 | States that options 2/3/4 add end closures and that liquid uses cylindrical shell volume only | Current formula boundary statement |
| `result.label`, line 90 | `Total Weight (shell + water)` | User-visible result name |
| FAQ 10, line 146 | Shell plus heads plus saddles; `963 kg`; `4,514 kg` empty; `46,925 kg` full | Horizontal-vessel FAQ |
| Section 1, line 182 | Says engine reports shell + liquid and to add head weight separately | Contradicts the current expression, which adds selected end closures |
| Worked example, line 186 | `two 8 mm elliptical heads (approx 890 kg)`, `4,440 kg`, `46,850 kg` | Example using the 890 kg allowance |
| Structure options, line 198 | States added plate weight is included automatically; option 4 adds two 2:1 elliptical heads; saddles/nozzles/manways not included | Structure boundary |
| Worked examples, line 206 | `two elliptical heads: head plate = 2 x 481 = 963 kg`; `4,514 kg`; `46,925 kg` | Example consistent with the current option-4 expression |
| Tests, lines 239-260 | Structure 2 expected about `46,444 kg`; structure 3 about `46,851 kg`; structure 4 about `46,925 kg` | Existing regression expectations |

## 3. Common example dimensions and inputs

The page's worked examples use the following common basis:

| Input | Value | Source |
|---|---:|---|
| Diameter, D | 3 m | Lines 98, 186, 206 |
| Shell height, H | 6 m | Lines 99, 186, 206 |
| Wall/head thickness, t | 8 mm = 0.008 m | Lines 100, 186, 206 |
| Carbon-steel density, rho | 7,850 kg/m³ | Line 101 and line 186 |
| Liquid density | 1,000 kg/m³ | Line 102 and line 186 |
| Structure for the 963 kg example | Option 4: horizontal cylinder plus two 2:1 elliptical heads | Lines 83-84, 198, 206 |

## 4. Current formula boundaries

The current `formula.expression` is the authority for what the calculator actually computes. Its structure terms are:

| Structure | Structural plate included by expression | Separate base/top plate treatment | Liquid-volume basis |
|---:|---|---|---|
| 1 | Cylindrical shell only | No separate top or bottom plate is added | Full cylinder, using `pi * (D/2)^2 * H` |
| 2 | Shell plus one 2:1 elliptical top head | No separate bottom plate; one top head is included | Full cylinder only; head liquid is not added |
| 3 | Shell plus one 60-degree conical bottom | No separate top plate; one cone bottom is included | Full cylinder only; cone liquid is not added |
| 4 | Shell plus two 2:1 elliptical heads | Both formed ends are included; no saddles or other supports | Full cylinder only; head liquid and partial-fill geometry are not added |

Additional boundaries:

- Shell and end-closure plate use the entered material density (default carbon steel is 7,850 kg/m³).
- Shell and end closures use the entered nominal thickness; corrosion allowance and measured/effective thickness are `UNKNOWN`.
- Nozzles, manways, reinforcing pads, saddles, skirts, ladders, platforms, insulation supports, and internal trays are excluded.
- The liquid term uses the full cylindrical shell volume, not a wetted-segment or partial-fill volume.
- For horizontal option 4, the full-cylinder liquid term is a conservative full-shell estimate, not a partial-fill result.
- The content field `formula_explanation` at line 178 says liquid volume uses `pi x (D/2 - thickness)^2 x height`, while `formula.expression` line 13 uses `pi * (diameter/2)^2 * height * liquid_density`. This is a documentation/implementation mismatch. The executable expression remains frozen and was not changed.
- Attachment allowances, support weights, and lift/rigging factors are outside the expression.

## 5. Independent arithmetic check of the current expression

Using D = 3 m, H = 6 m, t = 0.008 m, carbon-steel density = 7,850 kg/m³, water density = 1,000 kg/m³:

| Item | Calculated value | Derivation |
|---|---:|---|
| Cylindrical shell | 3,551.26 kg | `pi * D * H * t * rho` |
| One 2:1 elliptical head | 481.33 kg | `1.0843 * pi * D^2 / 4 * t * rho` |
| Two 2:1 elliptical heads | 962.66 kg | `2 * 481.33 kg` |
| Two flat circular plates, for numerical comparison only | 887.81 kg | `2 * pi * D^2 / 4 * t * rho` |
| Full cylindrical-shell water | 42,411.50 kg | `pi * (D/2)^2 * H * 1,000` |
| Option 4 empty weight from current expression | 4,513.91 kg | Shell + two formed heads |
| Option 4 filled weight from current expression | 46,925.41 kg | Shell + two formed heads + full-shell water |
| Empty weight using an 890 kg head allowance | 4,441.26 kg | Shell + 890 kg |
| Filled weight using an 890 kg head allowance | 46,852.76 kg | Shell + 890 kg + full-shell water |

The rounded values on the page (`963`, `4,514`, `46,925`, `890`, `4,440`, `46,850`) are consistent with these two different head-weight assumptions.

## 6. 890 kg and 963 kg comparison

| Comparison item | Finding | Status |
|---|---|---|
| `963 kg` source | Exactly matches `2 x 481 kg` for two 2:1 elliptical heads under the current option-4 formula | `VERIFIED FOR CURRENT EXPRESSION` |
| `890 kg` source | Page calls it two 8 mm elliptical heads but does not state the head type, developed area, source, or calculation basis | `UNKNOWN` |
| Numerical similarity to flat plates | 890 kg is close to the calculated 887.8 kg for two plain circular plates, but the page does not state that this is the intended basis | `UNKNOWN` |
| Same head type for both values | Not demonstrated | `UNKNOWN` |
| Same thickness and density | The examples state 8 mm and 7,850 kg/m³ | `VERIFIED FOR THE SHARED EXAMPLE` |
| Whether 890 and 963 should both remain | Requires engineering-owner decision | `PENDING ENGINEERING APPROVAL` |
| Whether either value is erroneous | Not established by source evidence | `UNKNOWN` |

The difference must not be described as a simple typo or silently replaced. The two numbers may represent different calculation bases, but the page currently does not document those bases.

## 7. Missing engineering evidence

| Missing item | Current status | Relevance |
|---|---|---|
| Source of the 890 kg allowance | `UNKNOWN` | Cannot reconcile against 963 kg |
| Exact head geometry used for 890 kg | `UNKNOWN` | Elliptical, dished, flat, or another developed area |
| Base plate and top plate assumptions | `UNKNOWN` | Structure 1 currently adds neither |
| Corrosion allowance | `UNKNOWN` | May change effective plate thickness |
| Nominal versus measured thickness | `UNKNOWN` | Page uses nominal entered thickness |
| Attachment allowance | `UNKNOWN` | Nozzles, manways, pads, and supports are excluded |
| Saddles and support-steel weight | `UNKNOWN` | FAQ currently mentions saddles but expression excludes them |
| Manufacturing tolerance and plate rounding | `UNKNOWN` | Could alter small differences |
| Liquid contained in heads/cone | `UNKNOWN` | Current expression uses cylinder volume only |
| Partial-fill liquid geometry | `UNKNOWN` | Horizontal full-shell result is conservative, not exact |
| Whether the two examples represent identical vessel scope | `UNKNOWN` | The page has conflicting structural descriptions |

## 8. Questions for the engineering owner

1. What exact head type and developed area produce the `890 kg` allowance?
2. Is `890 kg` intended for two flat circular plates, two 2:1 elliptical heads, or another component set?
3. Should the 890 kg example and the 963 kg option-4 example use the same head type and plate thickness?
4. Are base plates, top plates, nozzles, manways, reinforcing pads, saddles, skirts, and internal supports included or excluded in each example?
5. Is the entered thickness nominal, as-built, or already adjusted for corrosion allowance?
6. Should liquid volume include head/cone volume, or remain a cylindrical-shell estimate?
7. Is the horizontal option intended as a full-shell conservative estimate or a partial-fill calculation?
8. What authoritative calculation sheet or source supports the 890 kg value?
9. Which result label best describes the current output without implying a water-only or complete installed-vessel weight?
10. Should the page retain both example numbers with explicit scopes, revise one after engineering approval, or defer the example text?

## 9. Current decision

```text
TANK_WEIGHT_890_SOURCE = UNKNOWN
TANK_WEIGHT_963_SOURCE = VERIFIED FOR CURRENT EXPRESSION
TANK_WEIGHT_890_963_RELATIONSHIP = PENDING ENGINEERING APPROVAL
FORMULA = FROZEN / NOT CHANGED
CALCULATION_LOGIC = FROZEN / NOT CHANGED
JSON = FROZEN / NOT CHANGED
PAGE_NUMBERS = FROZEN / NOT CHANGED
FAQ = FROZEN / NOT CHANGED
OVERALL_DECISION = PENDING ENGINEERING APPROVAL
```

No product code, formula, JSON, test, material property, result label, page number, or FAQ was changed by this review.
