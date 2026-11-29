export interface CaseStudyMetric {
  label: string;
  value: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  clientLabel: string;
  sector: string;
  leadEngineer: string;
  credentials: string;
  summary: string;
  systemSpecs: string[];
  methodology: string[];
  metrics: CaseStudyMetric[];
}

export const caseStudiesSeed: CaseStudy[] = [
  {
    id: "dcp2-chilled-water-pumping",
    title: "Downtown District Cooling Plant (DCP2) — Chilled Water Pumping System Analysis",
    clientLabel: "Exergy Solutions Engineering Study",
    sector: "District Cooling & HVAC",
    leadEngineer: "Sarfraz H Dairkee",
    credentials:
      "LEED-AP®, CEM®, CEA®, CBCP®, PSAT Specialist (DOE-USA), Qualified Trainer for Pumping System Optimization (Hydraulic Institute-USA)",
    summary:
      "Comprehensive hydraulic and pumping system analysis for a major Downtown Dubai district cooling plant serving iconic high-rise towers, retail complexes, and hospitality developments across ~34 Energy Transfer Stations (ETS).",
    systemSpecs: [
      "14 × 2,500 R Tons Duplex Chillers (Carrier Evergreen Model 19XR-8585587 EPS)",
      "1,100 mm diameter Primary Chilled Water (CHW) supply & return header",
      "14 × Bell & Gossett Model 12×12×12XL HSC3 Horizontal Split Case Pumps (244 mm impellers)",
      "~34 Energy Transfer Stations (ETS) with BMS-controlled plate heat exchangers",
    ],
    methodology: [
      "Site visits, shift-log verification, and BMS differential-pressure logging",
      "Digitalization of manufacturer H-Q-η pump characteristic curves",
      "Mathematical modeling of 1–14 parallel pump and chiller operation",
      "Chiller evaporator and CHW piping frictional head-loss curve analysis",
      "Off-peak throttling and ETS withdrawal-location sensitivity evaluation",
    ],
    metrics: [
      { label: "Plant Capacity", value: "35,000 R Tons" },
      { label: "Primary Pumps", value: "14 × B&G HSC3" },
      { label: "Connected ETS", value: "~34 Stations" },
      { label: "Header Diameter", value: "1,100 mm CHW" },
    ],
  },
  {
    id: "firps1-firps2-fire-irrigation",
    title: "FIRPS1 & FIRPS2 — Fire & Irrigation Pumping System Study",
    clientLabel: "DMCC / Concordia",
    sector: "Water & Irrigation Pumping",
    leadEngineer: "Sarfraz H Dairkee",
    credentials:
      "LEED-AP®, CEM®, CEA®, CBCP®, PSAT Specialist (DOE-USA), Qualified Trainer for Pumping System Optimization (Hydraulic Institute-USA)",
    summary:
      "Multi-year utility audit (July 2010 – September 2017) and high-resolution flow, pressure, and amperage logging for fire and irrigation pumping stations, culminating in a turbine-to-submersible pump retrofit.",
    systemSpecs: [
      "7+ years of DEWA electricity & water billing records (2010–2017)",
      "Specific energy (kW-hr/m³) trending and irrigation station schedule analysis (Drip, Sprayer, Sprinkler)",
      "High-frequency flow (L/s), pressure (Bar), and motor amperage logging",
      "Retrofit from existing turbine pump to high-efficiency submersible pumps",
    ],
    methodology: [
      "Historical DEWA bill normalization and specific energy baseline trending",
      "24-hour irrigation program flow-rate profiling (LPS)",
      "Continuous pressure, flow, and current telemetry before and after retrofit",
      "Daily kW-hr and AED operating cost verification",
    ],
    metrics: [
      { label: "Daily Energy Before", value: "1,030–1,137 kW-hr/day" },
      { label: "Daily Energy After", value: "175–278 kW-hr/day" },
      { label: "Daily Cost Before", value: "464–512 AED/day" },
      { label: "Daily Cost After", value: "79–125 AED/day" },
    ],
  },
];

