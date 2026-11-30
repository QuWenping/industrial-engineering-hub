# Diesel Internal Link Exact Diff Proposal

- Page: `/materials/diesel`
- Source: `content/materials/diesel.mdx`
- Review date: 2026-11-30 (Asia/Shanghai)
- Status: `DIFF_PREPARED_PENDING_OWNER_APPROVAL`
- Application status: `NOT APPLIED`
- Product code changes: `NONE`
- Title decision: `MAINTAIN`

## 1. Decision boundary

This document prepares three contextual internal-link hunks only. It does not add links to production, does not modify the existing `related` frontmatter, and does not add a generic "Related Guides" block.

All three target files were verified in the clean repository:

| Target | Verified page title |
|---|---|
| `/guides/tank-design-basics` | `Tank and Vessel Design Basics` |
| `/guides/pump-selection-guide` | `Pump Selection Guide for Industrial Systems` |
| `/guides/pressure-drop-pipes` | `Pipe Pressure Drop Calculation Guide — Darcy-Weisbach & Hazen-Williams` |

The current Diesel source contains zero references to any of these three paths. The links therefore do not duplicate an existing full-path reference.

## 2. Exact source context

### 2.1 Pumping and pipeline section

Current `content/materials/diesel.mdx`, lines 76-81:

```text
76: ### Pumping & Pipeline
77: - Density 840 kg/m³ means centrifugal pump power is 16% less than for water at same head/flow
78: - Higher viscosity (2-4 cSt) requires viscosity corrections for pump performance (minor at this level)
79: - Diesel oil pipelines use same infrastructure as gasoline/jet fuel in batching
80:
81: ### Storage
```

Proposed unified diff:

```diff
@@ -76,6 +76,10 @@
 ### Pumping & Pipeline
 - Density 840 kg/m³ means centrifugal pump power is 16% less than for water at same head/flow
 - Higher viscosity (2-4 cSt) requires viscosity corrections for pump performance (minor at this level)
 - Diesel oil pipelines use same infrastructure as gasoline/jet fuel in batching
+
+For pump and system-curve selection, see the
+[Pump Selection Guide](/guides/pump-selection-guide). For line sizing and
+friction losses, see the
+[Pipe Pressure Drop Calculation Guide](/guides/pressure-drop-pipes).
 
 ### Storage
```

The two links are specified separately below so that the owner can approve them independently even though this proposal places them in one insertion hunk.

### 2.2 Storage section

Current `content/materials/diesel.mdx`, lines 179-185:

```text
179: ### Tank Sizing
180: - ULSD storage tanks typically sized for 7-30 days of consumption
181: - Fill factor 0.85-0.90 (allow ullage for thermal expansion)
182: - Underground tanks: double-wall with leak detection
183: - Above-ground tanks: dyke/bund capacity ≥ 110% of largest tank
184:
185: ### Material Compatibility
```

Proposed unified diff:

```diff
@@ -180,6 +180,9 @@
 - ULSD storage tanks typically sized for 7-30 days of consumption
 - Fill factor 0.85-0.90 (allow ullage for thermal expansion)
 - Underground tanks: double-wall with leak detection
 - Above-ground tanks: dyke/bund capacity ≥ 110% of largest tank
+
+For storage-tank geometry, design pressure, and material-selection fundamentals,
+see [Tank and Vessel Design Basics](/guides/tank-design-basics).
 
 ### Material Compatibility
```

## 3. Per-link review record

### Link D-LINK-01 — Pump Selection Guide

| Field | Value |
|---|---|
| Source location | After line 79, `Pumping & Pipeline` |
| Original context | Discussion of pump power, viscosity correction, and diesel pipeline service |
| Proposed content | `For pump and system-curve selection, see the [Pump Selection Guide](/guides/pump-selection-guide).` |
| Anchor text | `Pump Selection Guide` |
| Target | `/guides/pump-selection-guide` |
| Engineering relevance | High: target covers centrifugal/positive-displacement selection, system curves, BEP and NPSH |
| User search intent | Continue from diesel transfer properties into equipment selection and duty-point definition |
| Duplicate check | No existing reference to the target path in the source |
| Engineering-data dependency | None; no diesel value or standard is added or changed |
| Risk | `LOW` |
| Recommendation | `ACCEPT FOR OWNER REVIEW` |

### Link D-LINK-02 — Pipe Pressure Drop Calculation Guide

| Field | Value |
|---|---|
| Source location | After line 79, `Pumping & Pipeline` |
| Original context | Diesel pipeline batching and liquid transport |
| Proposed content | `For line sizing and friction losses, see the [Pipe Pressure Drop Calculation Guide](/guides/pressure-drop-pipes).` |
| Anchor text | `Pipe Pressure Drop Calculation Guide` |
| Target | `/guides/pressure-drop-pipes` |
| Engineering relevance | Medium-High: target covers Darcy-Weisbach, Hazen-Williams, pipe friction and line sizing |
| User search intent | Continue from bulk transfer to pressure-loss and line-sizing calculations |
| Duplicate check | No existing reference to the target path in the source |
| Engineering-data dependency | None; this is a calculation-workflow link, not a diesel-property claim |
| Risk | `LOW` |
| Recommendation | `ACCEPT FOR OWNER REVIEW` |

### Link D-LINK-03 — Tank and Vessel Design Basics

| Field | Value |
|---|---|
| Source location | After line 183, `Storage → Tank Sizing` |
| Original context | Diesel storage sizing, ullage, leak detection and bunding |
| Proposed content | `For storage-tank geometry, design pressure, and material-selection fundamentals, see [Tank and Vessel Design Basics](/guides/tank-design-basics).` |
| Anchor text | `Tank and Vessel Design Basics` |
| Target | `/guides/tank-design-basics` |
| Engineering relevance | High: target covers tank versus vessel classification, volume, wall thickness, materials and design considerations |
| User search intent | Continue from fuel-specific storage constraints into general tank and vessel design |
| Duplicate check | No existing reference to the target path in the source |
| Engineering-data dependency | None; no tank standard, pressure rating or thickness value is introduced |
| Risk | `LOW` |
| Recommendation | `ACCEPT FOR OWNER REVIEW` |

## 4. Context gate

A link should not be implemented if the final page context is materially different from the source reviewed here. Specifically:

- Do not insert the links into the `related` frontmatter.
- Do not create a link-only heading or link farm.
- Do not alter the existing five calculator links or eight frontmatter related entries.
- Do not add external links, raw HTML or a new Markdown feature.
- Do not combine these hunks with the SG/API content proposal.

## 5. Test and acceptance plan

If separately approved and applied later:

```text
npm run test:safe-markdown
npm run test:related-resolver
npm run build
git diff --check
```

Acceptance checks:

- Exactly three approved new internal anchors appear, and no unapproved anchor appears.
- Every rendered `href` equals the approved target path.
- Existing calculator links and `related` items remain unchanged in order and count.
- No raw HTML, external link or forged path is introduced.
- Diesel title, meta description, H1, SG/API values and FAQ values remain unchanged.
- The page renders without body-content loss or build failure.

## 6. Rollback plan

Each hunk is an independent paragraph insertion. Rollback consists of removing only the approved paragraph and retaining all Batch 0 and existing Diesel content. No file replacement is required.

## 7. Final state

```text
DIESEL_INTERNAL_LINK_DIFF = PREPARED
LINKS_APPLIED = FALSE
PRODUCTION_CODE_MODIFICATION = NOT AUTHORIZED
OWNER_APPROVAL_REQUIRED = TRUE
```
