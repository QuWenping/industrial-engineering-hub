# Diesel SG/API Data Review

- Page: `/materials/diesel`
- Source file: `content/materials/diesel.mdx`
- Review date: 2026-11-30 (Asia/Shanghai)
- Review type: read-only engineering data review
- Production changes: `NOT AUTHORIZED / NOT APPLIED`
- Overall decision: `PENDING ENGINEERING APPROVAL`

## 1. Scope and decision boundary

This review checks the current SG/API statements against the mathematical conversion given on the same page and records what evidence is missing.

It does not decide that the published values are wrong. It does not select a replacement value, test method, standard version, fuel grade, region, or source. No product file was modified.

## 2. Current source statements

### 2.1 Current FAQ answer

Source: `content/materials/diesel.mdx`, lines 199-200.

```text
**What is the specific gravity of diesel?**
Specific gravity (SG) of diesel at 15°C is typically 0.82-0.845 (relative to water at 4°C). API gravity is approximately 36-38 degrees.
```

### 2.2 Other relevant statements on the same page

| Line | Current statement | Relevance |
|---:|---|---|
| 120 | `API = (141.5 / SG) - 131.5, where SG = density/1000 at 15°C` | Supplies the conversion formula and a 15°C SG link |
| 141 | `diesel at 15°C is SG 0.845 and about 36.0 °API` | Consistent with the formula at one endpoint |
| 194 | `Standard #2 diesel density is 820-845 kg/m³ at 15°C (EN590 specification)` | Establishes the #2/EN 590 context used elsewhere on the page |
| 206 | `API gravity = (141.5 / SG) - 131.5. For diesel with SG 0.84: API = ... 37.0°API` | Worked formula example |

## 3. Mathematical conversion check

The page uses:

```text
API = 141.5 / SG - 131.5
SG = 141.5 / (API + 131.5)
```

### 3.1 Converting the current SG range

| SG | Calculated API |
|---:|---:|
| 0.820 | 41.06°API |
| 0.840 | 36.95°API |
| 0.845 | 35.96°API |

The statement `SG 0.82-0.845` therefore maps to approximately `41.06-35.96°API` under the page formula.

### 3.2 Converting the current API range

| API | Calculated SG |
|---:|---:|
| 36 | 0.844776 |
| 37 | 0.839773 |
| 38 | 0.834808 |

The statement `API 36-38` therefore maps to approximately `SG 0.8448-0.8348` under the page formula.

### 3.3 Relationship between the two published ranges

- The formula itself is `VERIFIED`.
- The arithmetic shown above is `VERIFIED`.
- The published SG range and the published API range are not a full one-to-one match: `API 36-38` corresponds to only the denser portion of `SG 0.82-0.845`.
- This is a mathematical comparison, not a finding that either published value is wrong. The source and scope of each range remain unresolved.

| Review item | Conclusion |
|---|---|
| SG range present in source | `VERIFIED` |
| API range present in source | `VERIFIED` |
| Formula and conversion arithmetic | `VERIFIED` |
| Both ranges describe the same sample/grade/source | `PENDING ENGINEERING APPROVAL` |
| Source of the published ranges | `SOURCE NOT VERIFIED` |

## 4. Reference temperature, test standard, and source

| Field | Current evidence | Status |
|---|---|---|
| SG reference temperature | Page states `at 15°C` and references water at `4°C` | `PARTIALLY VERIFIED` |
| API reference temperature | Not stated in the API sentence | `PENDING ENGINEERING APPROVAL` |
| API test method | Not stated | `PENDING ENGINEERING APPROVAL` |
| Fuel grade / region applying to both ranges | The page context is diesel/#2 diesel, but the SG/API sentence does not identify one common grade or region | `PENDING ENGINEERING APPROVAL` |
| Standard version | EN 590 and ASTM D975 are mentioned elsewhere, without edition/year for this SG/API claim | `SOURCE NOT VERIFIED` |
| Source document, table, or link | No traceable source accompanies the SG/API sentence | `SOURCE NOT VERIFIED` |
| Same product applicability | Not demonstrated that SG and API ranges came from one product population | `PENDING ENGINEERING APPROVAL` |
| Reviewer and verification date | Not stated for the SG/API claim | `SOURCE NOT VERIFIED` |

## 5. Current FAQ text status

| Element | Current value | Status | Production action |
|---|---|---|---|
| SG | `0.82-0.845` at `15°C`, water at `4°C` | `PARTIALLY VERIFIED` | Keep unchanged |
| API | `approximately 36-38 degrees` | `PENDING ENGINEERING APPROVAL` | Keep unchanged |
| Relationship between the two | Formula-derived overlap is narrower than the displayed ranges | `PENDING ENGINEERING APPROVAL` | Keep unchanged pending source decision |

## 6. Questions requiring engineering-owner decisions

1. Which exact diesel grade, market/region, and standard edition govern this FAQ: EN 590, ASTM D975, another specification, or a generic engineering reference?
2. What reference temperature applies to the quoted SG range, and is the stated water reference exactly `4°C`?
3. What reference temperature and test/conversion basis apply to the quoted API range?
4. Were SG and API taken from the same source, sample population, grade, region, and verification date?
5. What authoritative source should be cited: standard clause/table, supplier certificate, laboratory method, handbook, or internal dataset?
6. Should the page retain both ranges with explicit conditions, narrow one range, or remove one range? This decision is `PENDING ENGINEERING APPROVAL`.
7. Who is the engineering reviewer, and on what date was the final source verified?

## 7. Final review decision

```text
DIESEL_SG_DATA_STATUS = PARTIALLY VERIFIED
DIESEL_API_DATA_STATUS = PENDING ENGINEERING APPROVAL
DIESEL_SOURCE_STATUS = SOURCE NOT VERIFIED
DIESEL_NUMERICAL_RELATIONSHIP = VERIFIED
OVERALL_DECISION = PENDING ENGINEERING APPROVAL
PRODUCTION_CHANGE = NOT AUTHORIZED / NOT APPLIED
```

No SG/API value, FAQ wording, standard, source, formula, or product file was changed by this review.
