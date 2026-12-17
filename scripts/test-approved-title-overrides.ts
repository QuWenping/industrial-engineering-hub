import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import type { Metadata } from "next";
import { APPROVED_TITLE_OVERRIDES, applyApprovedTitleOverride } from "../src/lib/seo/approved-title-overrides";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

const EXPECTED_OVERRIDES: Readonly<Record<string, string>> = {
  "/disclaimer": "Disclaimer — Engineering Calculations | IE Studio",
  "/guides/bolt-torque-calculation": "Bolt Torque Calculation Guide | IE Studio",
  "/guides/centrifugal-pump-fundamentals": "Centrifugal Pump Fundamentals | IE Studio",
  "/guides/corrosion-prevention": "Corrosion Prevention in Industrial Systems | IE Studio",
  "/guides/engineering-unit-conversion": "Engineering Unit Conversion Reference | IE Studio",
  "/guides/fan-curve-selection": "Fan Selection and Fan Curve Basics | IE Studio",
  "/guides/heat-exchanger-selection": "Heat Exchanger Selection Guide | IE Studio",
  "/guides/painting-coating-selection": "Industrial Coating and Painting Selection | IE Studio",
  "/guides/pipe-material-selection": "Pipe Material Selection Guide | IE Studio",
  "/guides/piping-inspection-testing": "Piping Inspection and Testing | IE Studio",
  "/guides/pressure-vessel-design": "Pressure Vessel Design Basics | IE Studio",
  "/guides/pump-installation-commissioning": "Pump Installation and Commissioning | IE Studio",
  "/guides/pump-selection-guide": "Pump Selection Guide for Industrial Systems | IE Studio",
  "/guides/safety-relief-valve-selection": "Safety Relief Valve Selection and Sizing | IE Studio",
  "/guides/seal-selection-guide": "Mechanical Seal Selection Guide | IE Studio",
  "/guides/steam-trap-selection": "Steam Trap Selection and Management | IE Studio",
  "/guides/steel-material-properties": "Steel Material Properties Guide | IE Studio",
  "/materials/diesel": "Diesel Density: 820-845 kg/m³ (EN590) | IE Studio",
  "/materials/natural-gas": "Natural Gas Density: ~0.8 kg/m³ (ISO 0.72-0.85) | IE Studio",
  "/projects/beijing-tianjiayuan-plant-factory": "Beijing Shoucheng Tianjiayuan Plant Factory | IE Studio",
  "/projects/cosco-shipping-dalian-logistics": "COSCO Shipping (Dalian) Logistics Project | IE Studio",
  "/projects/dalian-bear-cave-street": "Dalian Bear Cave Street — Wisdom Park D4 | IE Studio",
  "/projects/dalian-hydrogen-testing-center": "Dalian Hydrogen Energy Testing Center | IE Studio",
  "/projects/dalian-station-north-parking": "Dalian Station North Automated Parking Structure | IE Studio",
  "/projects/satake-machinery-rd-manufacturing": "Satake Machinery R&D and Manufacturing Project | IE Studio",
  "/projects/seychelles-hotel-marina-office": "Seychelles Hotel, Yacht Marina and Office | IE Studio",
  "/projects/smart-energy-management": "Smart Energy Management System | IE Studio",
  "/services/chemical-plant-engineering": "Chemical Plant Engineering Services | IE Studio",
  "/services/energy-facility-engineering": "Energy Facility Engineering Services | IE Studio",
  "/tools/aluminum-weight-calculator": "Aluminum Weight Calculator - Sheet & Plate | IE Studio",
  "/tools/concrete-volume-calculator": "Concrete Volume Calculator - Free Online | IE Studio",
  "/tools/cone-volume-calculator": "Cone Volume Calculator - Hopper Silo | IE Studio",
  "/tools/cylinder-volume-calculator": "Cylinder Volume Calculator - Tank Volume | IE Studio",
  "/tools/darcy-weisbach-calculator": "Darcy-Weisbach Calculator - Pipe Pressure Drop | IE Studio",
  "/tools/density-calculator": "Density Calculator - Mass Volume | IE Studio",
  "/tools/fluid-density-calculator": "Fluid Density Calculator - SG API | IE Studio",
  "/tools/head-loss-calculator": "Head Loss Calculator - Pressure to Head | IE Studio",
  "/tools/heat-exchanger-calculator": "Heat Exchanger Calculator - LMTD Method | IE Studio",
  "/tools/hydraulic-diameter-calculator": "Hydraulic Diameter Calculator - Duct Flow | IE Studio",
  "/tools/liquid-volume-calculator": "Horizontal Tank Liquid Volume Calculator | IE Studio",
  "/tools/material-volume-calculator": "Material Volume Calculator - Mass to Volume | IE Studio",
  "/tools/metal-weight-calculator": "Metal Weight Calculator - All Metals | IE Studio",
  "/tools/npsh-calculator": "NPSH Calculator - Cavitation Prevention | IE Studio",
  "/tools/orifice-flow-calculator": "Orifice Plate Flow Calculator - ISO 5167 | IE Studio",
  "/tools/pipe-diameter-calculator": "Pipe Diameter Calculator - Size Pipes | IE Studio",
  "/tools/pipe-volume-calculator": "Pipe Volume Calculator - Fluid Capacity | IE Studio",
  "/tools/pressure-loss-calculator": "Pressure Loss Calculator - Pipe Fittings | IE Studio",
  "/tools/pressure-unit-converter": "Pressure Unit Converter - kPa psi bar MPa | IE Studio",
  "/tools/pump-head-calculator": "Pump Head Calculator - Total Dynamic Head | IE Studio",
  "/tools/pump-sizing-calculator": "Pump Sizing Calculator - Required Power | IE Studio",
  "/tools/reynolds-number-calculator": "Reynolds Number Calculator - Pipe Flow | IE Studio",
  "/tools/sphere-volume-calculator": "Sphere Volume Calculator - Spherical Tank | IE Studio",
  "/tools/stainless-steel-weight-calculator": "Stainless Steel Weight Calculator - 304/316 | IE Studio",
  "/tools/storage-capacity-calculator": "Storage Capacity Calculator - Days of Supply | IE Studio",
  "/tools/tank-capacity-calculator": "Tank Capacity Calculator - Liters Gallons | IE Studio",
  "/tools/thermal-resistance-calculator": "Thermal Resistance Calculator - R-Value U-Value | IE Studio",
  "/tools/water-velocity-calculator": "Water Velocity Calculator - Pipe Sizing | IE Studio",
};

const expectedPaths = Object.keys(EXPECTED_OVERRIDES);
const expectedTitles = Object.values(EXPECTED_OVERRIDES);

assert.equal(Object.keys(APPROVED_TITLE_OVERRIDES).length, 57, "allowlist must contain exactly 57 pages");
assert.equal(new Set(expectedPaths).size, 57, "owner matrix paths must be unique");
assert.deepEqual({ ...APPROVED_TITLE_OVERRIDES }, EXPECTED_OVERRIDES, "allowlist must exactly match the owner decision matrix");
assert.equal(new Set(expectedTitles).size, 57, "candidate titles must not introduce exact duplicates");

for (const [path, title] of Object.entries(EXPECTED_OVERRIDES)) {
  assert.ok(title.endsWith(" | IE Studio"), `${path} must retain the IE Studio brand signal`);
  assert.ok(title.length <= 60, `${path} candidate title must be <= 60 characters (actual ${title.length})`);
  assert.ok(!title.includes("Industrial Engineering Studio"), `${path} must not retain the full brand suffix`);
}

const metadata: Metadata = {
  title: "Original title | Industrial Engineering Studio",
  description: "Original description",
  alternates: { canonical: "https://www.industrialengineeringstudio.com/example" },
  openGraph: { title: "Original OG title", description: "Original OG description" },
  twitter: { card: "summary_large_image", title: "Original Twitter title", description: "Original Twitter description" },
};

for (const [path, title] of Object.entries(EXPECTED_OVERRIDES)) {
  const result = applyApprovedTitleOverride(path, metadata);
  assert.deepEqual(result.title, { absolute: title }, `${path} must use title.absolute`);
  assert.equal(result.openGraph?.title, title, `${path} must update openGraph.title`);
  assert.equal(result.twitter?.title, title, `${path} must update twitter.title`);
  assert.equal(result.description, metadata.description, `${path} must preserve description`);
  assert.equal(result.alternates?.canonical, metadata.alternates?.canonical, `${path} must preserve canonical`);
}

const nonWhitelistPaths = [
  "/tools",
  "/tools/pipe-flow-calculator",
  "/tools/tank-weight-calculator",
  "/tools/tank-surface-area-calculator",
  "/materials/glass",
  "/materials/hdpe",
  "/materials/concrete",
  "/projects/bac-energy-saving-display-unit",
];

for (const path of nonWhitelistPaths) {
  assert.strictEqual(applyApprovedTitleOverride(path, metadata), metadata, `${path} must remain unchanged`);
}

for (const relativePath of [
  "src/app/tools/[slug]/page.tsx",
  "src/app/guides/[slug]/page.tsx",
  "src/app/materials/[slug]/page.tsx",
  "src/app/projects/[slug]/page.tsx",
  "src/app/services/[slug]/page.tsx",
  "src/app/disclaimer/page.tsx",
]) {
  const source = readFileSync(resolve(root, relativePath), "utf8");
  assert.match(source, /applyApprovedTitleOverride/, `${relativePath} must opt into the page-level wrapper`);
}

const sharedSeo = readFileSync(resolve(root, "src/components/seo/SEO.tsx"), "utf8");
assert.doesNotMatch(sharedSeo, /APPROVED_TITLE_OVERRIDES|applyApprovedTitleOverride/, "shared SEO.tsx must remain unchanged by PATCH B");

console.log(`PATCH B SEO title tests PASS: ${expectedPaths.length} exact page overrides, ${nonWhitelistPaths.length} non-whitelist guards`);