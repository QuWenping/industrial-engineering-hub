import type { Metadata } from "next";

// PATCH B: explicit page-level allowlist from the owner decision matrix.
// This file does not change the shared SEO title-generation strategy.
export const APPROVED_TITLE_OVERRIDES: Readonly<Record<string, string>> = {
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
};

export function applyApprovedTitleOverride(path: string, metadata: Metadata): Metadata {
  const approvedTitle = APPROVED_TITLE_OVERRIDES[path];
  if (!approvedTitle) return metadata;

  return {
    ...metadata,
    title: { absolute: approvedTitle },
    openGraph: metadata.openGraph
      ? { ...metadata.openGraph, title: approvedTitle }
      : metadata.openGraph,
    twitter: metadata.twitter
      ? { ...metadata.twitter, title: approvedTitle }
      : metadata.twitter,
  };
}
