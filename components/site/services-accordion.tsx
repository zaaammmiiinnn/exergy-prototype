"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  Check,
  Compass,
  Filter,
  Sparkles,
  Waves,
  Recycle,
  Building2,
  Snowflake,
  Flame,
  Wind,
  Zap,
  Layers,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Info,
  HelpCircle,
  TrendingDown,
  Activity,
  Cpu,
  ShieldCheck,
  Scale,
} from "lucide-react";

import {
  EngineeringDesignSchematic,
  WaterTreatmentSchematic,
  WaterQualitySchematic,
  DesalinationSchematic,
  WasteValorisationSchematic,
  MunicipalWastewaterSchematic,
  CoolingOptimizationSchematic,
  BoilerSteamSchematic,
  IndustrialDryingSchematic,
  WasteHeatRecoverySchematic,
  PinchAnalysisSchematic,
} from "./service-schematics";

interface ServiceItem {
  id: string;
  code: string;
  title: string;
  badge: string;
  shortDesc: string;
  challenge: string;
  solution: string;
  exergyPrinciple: string;
  bullets: string[];
  paramKey: string;
  diagram: React.ReactNode;
  icon: React.ComponentType<{ className?: string }>;
}

const ENERGY_SERVICES: ServiceItem[] = [
  {
    id: "cooling",
    code: "E-01",
    title: "Cooling & Chilled Water Optimization",
    badge: "CHILLERS & HVAC NETWORKS",
    shortDesc:
      "Chilled water, industrial refrigeration, and HVAC networks re-engineered to eliminate Low Delta-T Syndrome and minimize compressor lift.",
    challenge:
      "In high-ambient Gulf climates, cooling represents up to 65% of facility electricity bills. Most systems suffer from 'Low Delta-T Syndrome', where chillers operate far off their design curve, burning excess compressor kW.",
    solution:
      "We re-balance primary/secondary hydraulic loops, install variable-speed drive controls, optimize condenser water relief, and dynamically match chilled water flow to actual thermal demand.",
    exergyPrinciple:
      "Carnot Lift Minimization: Restoring return chilled water from 8°C to 12.5°C and lowering cooling tower approach reduces compressor pressure lift by 28%, eliminating parasitic thermodynamic destruction (T₀·S_gen) across the refrigeration cycle.",
    bullets: [
      "Primary/secondary hydraulic re-balancing eliminating Delta-T syndrome",
      "Condenser water relief lowering compressor head pressure by up to 28%",
      "Dynamic chilled water reset & automated cooling tower approach control",
    ],
    paramKey: "cooling",
    diagram: <CoolingOptimizationSchematic />,
    icon: Snowflake,
  },
  {
    id: "heating",
    code: "E-02",
    title: "Heating, Boiler & Steam Optimization",
    badge: "STEAM & COMBUSTION",
    shortDesc:
      "Boiler, steam, and hot-water networks integrated with flue gas condensing economizers, ultrasonic steam trap monitoring, and high-rate condensate recovery.",
    challenge:
      "Industrial boilers frequently lose 15–25% of fuel input up the exhaust stack, while leaking steam traps and unreturned condensate waste high-grade thermal exergy.",
    solution:
      "We implement O2-trim automated combustion, flue gas condensing economizers, ultrasonic steam trap arrays, and pressurized condensate recovery tanks (returning 90%+ hot water to the boiler).",
    exergyPrinciple:
      "Combustion Exergy Preservation: Burning gas at 1200°C simply to heat water destroys massive chemical work potential. We preserve high-pressure steam for high-temp processing, prevent throttling irreversibility, and recapture 100°C+ flue gas enthalpy directly into boiler feedwater.",
    bullets: [
      "Flue-gas condensing economizers capturing 100°C+ of stack waste heat",
      "High-rate condensate return system recovering 90%+ feedwater at 95°C",
      "Ultrasonic continuous steam trap monitoring preventing steam blow-through",
    ],
    paramKey: "heating",
    diagram: <BoilerSteamSchematic />,
    icon: Flame,
  },
  {
    id: "drying",
    code: "E-03",
    title: "Industrial Drying & Dewatering Processes",
    badge: "THERMAL DEWATERING",
    shortDesc:
      "Thermal and mechanical drying cycles redesigned to recover exhaust latent heat and optimize air humidity ratios in processing plants.",
    challenge:
      "Drying is often the single most energy-intensive process in manufacturing, paper, and food processing, discharging immense quantities of hot, humid air directly to the atmosphere.",
    solution:
      "We engineer air-to-air latent heat recovery systems and optimize mechanical pre-dewatering before thermal stages, recycling exhaust enthalpy to pre-heat fresh incoming air from 25°C to 68°C without burning additional fuel.",
    exergyPrinciple:
      "Latent Enthalpy Recycling: Water evaporation consumes 2,260 kJ/kg of latent heat. Discharging moist exhaust throws this useful enthalpy away. We extract latent and sensible heat through run-around coils to pre-heat intake air, cutting fuel burn for initial air heating to zero.",
    bullets: [
      "Latent and sensible heat recuperation from wet exhaust air streams",
      "Air humidity ratio optimization and variable exhaust air exchange",
      "Target moisture uniformity controls eliminating costly product over-drying",
    ],
    paramKey: "drying",
    diagram: <IndustrialDryingSchematic />,
    icon: Wind,
  },
  {
    id: "waste-heat",
    code: "E-04",
    title: "Industrial Waste Heat Recovery & Cascading",
    badge: "ORC & THERMAL CASCADING",
    shortDesc:
      "Direct conversion of high-temperature exhaust and flue gases into free on-site electrical power and chilled water via Organic Rankine Cycles.",
    challenge:
      "High-temperature exhaust from furnaces, kilns, and generators is routinely vented to the atmosphere, representing millions of dirhams in discarded thermal energy.",
    solution:
      "We design thermal cascading networks that capture exhaust heat via heat recovery boilers, coupling them to Organic Rankine Cycle (ORC) turbines for power generation or absorption chillers for free cooling.",
    exergyPrinciple:
      "Thermal-to-Work Conversion: High-temp exhaust (250°C–400°C) possesses high exergy density. Expanding this enthalpy across an Organic Rankine Cycle turbine extracts mechanical work to generate electricity, cascading residual low-grade heat into absorption cooling.",
    bullets: [
      "Waste-heat-to-power via Organic Rankine Cycle (ORC) expansion turbines",
      "Industrial absorption chillers delivering 7°C cooling from reject heat",
      "Multi-stage thermal cascading matching high-temperature sources to low-temperature sinks",
    ],
    paramKey: "waste-heat",
    diagram: <WasteHeatRecoverySchematic />,
    icon: Zap,
  },
  {
    id: "process",
    code: "E-05",
    title: "Process Integration & Pinch Analysis",
    badge: "PLANT-WIDE THERMODYNAMICS",
    shortDesc:
      "Comprehensive plant-wide Second-Law Pinch Analysis unifying energy and utility networks across complex industrial complexes.",
    challenge:
      "Plants often heat process streams with fuel in one area while expending electricity to cool another stream just 50 meters away, failing to cross-exchange thermal energy.",
    solution:
      "We construct rigorous Hot and Cold Composite Curves to locate the exact thermodynamic Pinch Point (ΔT min). We then design an optimal Heat Exchanger Network (HEN) that maximizes inter-process heat exchange before any external utility is purchased.",
    exergyPrinciple:
      "Pinch Composite Matching: Transferring heat across large temperature differences generates irreversible entropy. Pinch analysis matches hot stream donors to cold stream receivers with minimum ΔT, mathematically guaranteeing zero cross-pinch utility destruction.",
    bullets: [
      "Hot and cold composite curve modeling identifying the strict thermodynamic Pinch Point",
      "Heat Exchanger Network (HEN) synthesis eliminating cross-pinch utility waste",
      "Capex right-sizing de-risking plant expansions by up to 20%",
    ],
    paramKey: "process",
    diagram: <PinchAnalysisSchematic />,
    icon: Layers,
  },
];

const WATER_SERVICES: ServiceItem[] = [
  {
    id: "engineering-design-consultancy",
    code: "W-01",
    title: "Engineering Design & Consultancy for Water, Wastewater & Desalination",
    badge: "FEED & HYDRAULIC MODELING",
    shortDesc:
      "Front-End Engineering Design (FEED), thermodynamic process modeling, hydraulic transient analysis, and commissioning advisory for turnkey water infrastructure.",
    challenge:
      "Water and wastewater plants frequently suffer from oversized pumps, surge hammer damage, excessive hydraulic head loss, and suboptimal process design that bloats upfront capex and long-term operating costs.",
    solution:
      "We build 3D digital twins, perform transient surge analysis, and apply second-law exergy analysis to right-size piping, optimize pump head curves, and de-risk turnkey execution.",
    exergyPrinciple:
      "Hydraulic Exergy Optimization: Every meter of excessive friction head and every throttling valve represents lost mechanical flow exergy. Dynamic hydraulic transient modeling right-sizes pipe velocities and pump duty points, cutting wasted hydraulic power by up to 35%.",
    bullets: [
      "Front-End Engineering Design (FEED) & detailed 3D process flow integration",
      "Hydraulic network simulation, surge protection & exergy optimization",
      "Pre-construction optimization slashing capital expenditure by 12–18%",
    ],
    paramKey: "engineering-design-consultancy",
    diagram: <EngineeringDesignSchematic />,
    icon: Compass,
  },
  {
    id: "water-treatment-systems-design-installation",
    code: "W-02",
    title: "Water Treatment Systems Design, Installation & Maintenance",
    badge: "TURNKEY TREATMENT SKIDS",
    shortDesc:
      "Turnkey skid design, precision site installation, and preventative maintenance for industrial process water, ultrafiltration, and high-purity treatment trains.",
    challenge:
      "Poorly maintained membrane skids experience severe fouling and scaling, requiring excessive pumping pressure and frequent chemical cleanings that shorten membrane lifespan.",
    solution:
      "We fabricate modular 316L/duplex UF and NF skids with automated flux balancing, smart Clean-in-Place (CIP) neutralization, and continuous SCADA telemetry.",
    exergyPrinciple:
      "Critical Flux Preservation: Operating membranes above critical flux creates concentration polarization, accelerating hydraulic resistance and driving up high-pressure booster pump kilowatt draw. Automated CIP and flux balancing maintain minimum Net Driving Pressure (NDP).",
    bullets: [
      "Modular stainless-steel 316L and duplex UF / NF treatment skids",
      "Precision mechanical, electrical, and SCADA automation installation",
      "Automated Clean-in-Place (CIP) routines reducing energy use by up to 30%",
    ],
    paramKey: "water-treatment-systems-design-installation",
    diagram: <WaterTreatmentSchematic />,
    icon: Filter,
  },
  {
    id: "water-quality-improvement-treatment",
    code: "W-03",
    title: "Water Quality Improvement & Treatment Services",
    badge: "QUALITY POLISHING & COMPLIANCE",
    shortDesc:
      "Specialized water quality remediation, chemical conditioning, disinfection, scaling & corrosion mitigation, and environmental compliance.",
    challenge:
      "Heavy minerals, biological pathogens, and recalcitrant organics destroy boiler tubes, foul cooling heat exchangers, and cause non-compliance with strict municipal discharge standards.",
    solution:
      "We deploy multi-barrier UV disinfection, advanced oxidation processes (AOP), continuous electro-deionization (CEDI), and precision chemical conditioning skids.",
    exergyPrinciple:
      "U-Value Degradation Prevention: A mineral scale deposit of just 0.5 mm inside boiler tubes or chiller condensers reduces heat transfer coefficients by 15%, destroying high-grade thermal exergy. Precision water conditioning maintains pristine design U-values.",
    bullets: [
      "Advanced oxidation processes (AOP) & multi-barrier UV disinfection",
      "Boiler feedwater & cooling tower conditioning to prevent scale and corrosion",
      "100% compliance with Dubai Municipality and UAE federal effluent guidelines",
    ],
    paramKey: "water-quality-improvement-treatment",
    diagram: <WaterQualitySchematic />,
    icon: Sparkles,
  },
  {
    id: "seawater-brackish-water-desalination",
    code: "W-04",
    title: "Seawater & Brackish Water Desalination Systems",
    badge: "SWRO & BWRO DESALINATION",
    shortDesc:
      "High-recovery SWRO and BWRO desalination systems equipped with isobaric energy recovery devices for the lowest specific energy consumption in the GCC.",
    challenge:
      "Desalination in the Arabian Gulf is traditionally power-hungry due to high salinity and water temperatures, with high-pressure reject brine pressure wasted upon discharge.",
    solution:
      "We install ceramic isobaric pressure exchangers (PX) that recover 98% of brine pressure energy and transfer it directly to incoming seawater feed without conversion loss.",
    exergyPrinciple:
      "Isobaric Pressure Exergy Transfer: Discharging 65-bar reject brine across a throttle valve destroys 100% of its hydraulic exergy. Ceramic isobaric pressure exchangers transfer this high-pressure work directly into incoming feed with 98% efficiency, driving plant power down to < 2.8 kWh/m³.",
    bullets: [
      "Isobaric pressure exchanger (PX) energy recovery recycling 60%+ pumping energy",
      "Gulf seawater pre-treatment with DAF and ultrafiltration membranes",
      "Specific energy consumption cut to < 2.8 kWh/m³ with guaranteed membrane life",
    ],
    paramKey: "seawater-brackish-water-desalination",
    diagram: <DesalinationSchematic />,
    icon: Waves,
  },
  {
    id: "waste-management-resource-recovery-valorisation",
    code: "W-05",
    title: "Waste Management, Resource Recovery & Waste Valorisation Services",
    badge: "CIRCULAR ECONOMY & ZLD",
    shortDesc:
      "Circular industrial waste valorisation, biological sludge conversion, high-grade mineral recovery, and waste thermal energy cascading.",
    challenge:
      "Trucking away industrial effluent and sludge incurs punishing gate fees, environmental liabilities, and wastes valuable heat, water, and minerals.",
    solution:
      "We engineer high-rate anaerobic digestion (UASB) for renewable biogas capture, struvite nutrient precipitation, and Mechanical Vapor Recompression (MVR) for Zero Liquid Discharge (ZLD).",
    exergyPrinciple:
      "Chemical Exergy Reclamation: Organic industrial sludge and concentrated effluents hold significant chemical exergy. Anaerobic digestion recovers this work potential as clean biomethane fuel (350 kWh/ton COD), while MVR evaporators recover 98% pure water.",
    bullets: [
      "Effluent valorisation & Zero Liquid Discharge (ZLD) crystallization",
      "Anaerobic digestion generating renewable biogas energy from high-COD waste",
      "Nutrient and mineral reclamation converting operational waste into revenue",
    ],
    paramKey: "waste-management-resource-recovery-valorisation",
    diagram: <WasteValorisationSchematic />,
    icon: Recycle,
  },
  {
    id: "municipal-wastewater-treatment-reuse",
    code: "W-06",
    title: "Municipal Wastewater Treatment, Reuse & Resource Recovery Systems",
    badge: "MUNICIPAL STP & TSE REUSE",
    shortDesc:
      "Advanced municipal sewage treatment plants (STP), Membrane Bioreactors (MBR), and treated sewage effluent (TSE) polishing for district cooling and greening.",
    challenge:
      "Municipal wastewater treatment plants consume enormous electrical power for aeration, while discharge is often underutilized rather than recycled into high-value urban uses.",
    solution:
      "We implement submerged MBR hollow-fiber membranes, high-efficiency turbo blowers with automated dissolved oxygen (DO) control, and ultrafiltration TSE polishing trains.",
    exergyPrinciple:
      "Aeration Work Optimization: Aeration blowers consume 55–65% of an STP's electrical budget. Dynamic dissolved oxygen cascade algorithms and air-bearing turbo blowers eliminate valve throttling losses, slashing specific aeration exergy by up to 40%.",
    bullets: [
      "Membrane Bioreactor (MBR) and MBBR municipal sewage treatment systems",
      "Treated Sewage Effluent (TSE) ultrafiltration polishing for district cooling plants",
      "Aeration energy optimization reducing STP electrical consumption by up to 40%",
    ],
    paramKey: "municipal-wastewater-treatment-reuse",
    diagram: <MunicipalWastewaterSchematic />,
    icon: Building2,
  },
];

type DomainFilter = "all" | "energy" | "water";

export function ServicesAccordion() {
  const [activeFilter, setActiveFilter] = useState<DomainFilter>("all");
  const [openEnergyIndex, setOpenEnergyIndex] = useState<number | null>(0);
  const [openWaterIndex, setOpenWaterIndex] = useState<number | null>(0);
  const [exergyTab, setExergyTab] = useState<"what" | "comparison" | "how">("what");
  const shouldReduceMotion = useReducedMotion();

  const showEnergy = activeFilter === "all" || activeFilter === "energy";
  const showWater = activeFilter === "all" || activeFilter === "water";

  return (
    <section id="services" className="relative w-full bg-[hsl(190,30%,98%)] border-b border-slate-200/80 py-20 sm:py-28">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* ═══════════════════════════════════════════════════════════════════ */}
        {/* EDUCATIONAL HERO BANNER: WHAT IS EXERGY & HOW OUR SERVICES USE IT */}
        {/* ═══════════════════════════════════════════════════════════════════ */}
        <div className="p-6 sm:p-8 lg:p-10 rounded-3xl bg-gradient-to-br from-[#0A1A2F] via-[#0E2838] to-[#0A1A2F] text-white border border-teal-500/30 shadow-xl relative overflow-hidden">
          {/* Subtle glow background */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-4xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-950/80 border border-cyan-400/40 text-cyan-300 font-mono text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>THE EXERGY ADVANTAGE // SECOND-LAW PHYSICS</span>
            </div>

            <h2 className="font-heading text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
              What is Exergy?
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-teal-200 to-emerald-300">
                The physics that standard energy audits miss.
              </span>
            </h2>

            <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-sans max-w-3xl">
              Most industrial consultants focus on <strong>Energy</strong> (quantity). 
              Exergy Solutions focuses on <strong>Exergy</strong> (quality and work potential). 
              Understanding this difference is how we unlock 20% to 35% in verified bottom-line savings where conventional audits find only 3%.
            </p>

            {/* Interactive Explainer Tabs */}
            <div className="pt-2">
              <div className="flex flex-wrap gap-2 p-1.5 bg-slate-900/80 border border-slate-700/70 rounded-2xl w-fit">
                <button
                  type="button"
                  onClick={() => setExergyTab("what")}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    exergyTab === "what"
                      ? "bg-[#0c758d] text-white shadow-sm"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  1. The Definition (Plain English)
                </button>
                <button
                  type="button"
                  onClick={() => setExergyTab("comparison")}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    exergyTab === "comparison"
                      ? "bg-[#0c758d] text-white shadow-sm"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  2. Energy vs. Exergy (The Big Gap)
                </button>
                <button
                  type="button"
                  onClick={() => setExergyTab("how")}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    exergyTab === "how"
                      ? "bg-[#0c758d] text-white shadow-sm"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  3. How Our Services Do Exergy
                </button>
              </div>

              {/* Explainer Tab Content */}
              <div className="mt-5">
                <AnimatePresence mode="wait">
                  {exergyTab === "what" && (
                    <motion.div
                      key="tab-what"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-900/60 border border-slate-800 p-5 rounded-2xl"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-cyan-300 font-bold text-sm">
                          <Scale className="w-4 h-4 text-cyan-400" />
                          <span>The Physical Meaning</span>
                        </div>
                        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
                          <strong>Energy is conserved</strong> (1st Law) — it cannot be created or destroyed. Technically, your plant never &quot;destroys energy&quot;.
                          <br /><br />
                          <strong>Exergy is the useful work potential</strong> of that energy (2nd Law). Unlike energy, <em>exergy is permanently destroyed</em> whenever you throttle high pressure, mix hot and cold streams, or transfer heat across large temperature gaps.
                        </p>
                      </div>

                      <div className="space-y-2 bg-slate-950/60 p-4 rounded-xl border border-slate-800">
                        <div className="flex items-center gap-2 text-amber-300 font-bold text-sm">
                          <Lightbulb className="w-4 h-4 text-amber-400" />
                          <span>The Real-World Analogy</span>
                        </div>
                        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
                          Think of cash vs. frozen assets:
                          <br />
                          10,000 AED frozen in an unusable account has high &quot;energy&quot;, but zero &quot;exergy&quot; (purchasing power).
                          <br /><br />
                          In a plant: 1,000 liters of 35°C warm drain water has lots of heat energy, but you cannot boil an egg or power an engine with it. Its exergy is almost zero. But high-pressure steam has massive exergy. We stop plants from turning high-grade exergy into useless low-grade warmth.
                        </p>
                      </div>
                    </motion.div>
                  )}

                  {exergyTab === "comparison" && (
                    <motion.div
                      key="tab-comp"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-900/60 border border-slate-800 p-5 rounded-2xl"
                    >
                      <div className="p-4 rounded-xl bg-red-950/20 border border-red-800/40 space-y-2">
                        <div className="flex items-center gap-2 text-red-300 font-bold text-sm">
                          <AlertTriangle className="w-4 h-4 text-red-400" />
                          <span>Standard Energy Audit (1st Law Only)</span>
                        </div>
                        <ul className="text-xs text-slate-300 space-y-1.5 font-sans">
                          <li>• Treats 100°C steam heat the same as 35°C cooling tower heat.</li>
                          <li>• Advises buying expensive &quot;higher efficiency&quot; motors (2–3% savings).</li>
                          <li>• Blind to system-level temperature lift and pressure destruction.</li>
                          <li>• Leaves 80% of actionable thermal savings undiscovered.</li>
                        </ul>
                      </div>

                      <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-800/40 space-y-2">
                        <div className="flex items-center gap-2 text-emerald-300 font-bold text-sm">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                          <span>Exergy Solutions Engineering (2nd Law)</span>
                        </div>
                        <ul className="text-xs text-slate-300 space-y-1.5 font-sans">
                          <li>• Pinpoints exactly WHERE useful work capacity is destroyed.</li>
                          <li>• Rebalances thermodynamic cycles (Delta-T syndrome, Pinch matching).</li>
                          <li>• Recovers high-pressure brine exergy via isobaric rotors (98% recovery).</li>
                          <li>• Delivers 20% to 35% bottom-line reductions with 9–14 mo payback.</li>
                        </ul>
                      </div>
                    </motion.div>
                  )}

                  {exergyTab === "how" && (
                    <motion.div
                      key="tab-how"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 bg-slate-900/60 border border-slate-800 p-5 rounded-2xl"
                    >
                      <div className="p-3 bg-slate-950/70 border border-slate-800 rounded-xl space-y-1">
                        <div className="text-xs font-bold text-cyan-300 flex items-center gap-1.5">
                          <Snowflake className="w-3.5 h-3.5 text-cyan-400" />
                          <span>1. Lift Reduction</span>
                        </div>
                        <p className="text-[11px] text-slate-300 font-sans leading-relaxed">
                          In cooling, we lower condenser relief and restore Delta-T, slashing compressor head pressure by up to 28%.
                        </p>
                      </div>

                      <div className="p-3 bg-slate-950/70 border border-slate-800 rounded-xl space-y-1">
                        <div className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                          <Flame className="w-3.5 h-3.5 text-amber-400" />
                          <span>2. Thermal Cascading</span>
                        </div>
                        <p className="text-[11px] text-slate-300 font-sans leading-relaxed">
                          In steam &amp; drying, we capture high-temperature stack exergy before it degrades, pre-heating boiler and dryer feeds.
                        </p>
                      </div>

                      <div className="p-3 bg-slate-950/70 border border-slate-800 rounded-xl space-y-1">
                        <div className="text-xs font-bold text-teal-300 flex items-center gap-1.5">
                          <Waves className="w-3.5 h-3.5 text-teal-400" />
                          <span>3. Isobaric Pressure Work</span>
                        </div>
                        <p className="text-[11px] text-slate-300 font-sans leading-relaxed">
                          In SWRO desalination, we recycle 65-bar reject brine directly into feed water with 98% efficiency via ceramic rotors.
                        </p>
                      </div>

                      <div className="p-3 bg-slate-950/70 border border-slate-800 rounded-xl space-y-1">
                        <div className="text-xs font-bold text-emerald-300 flex items-center gap-1.5">
                          <Layers className="w-3.5 h-3.5 text-emerald-400" />
                          <span>4. Pinch Integration</span>
                        </div>
                        <p className="text-[11px] text-slate-300 font-sans leading-relaxed">
                          We map composite curves to ensure hot streams heat cold streams directly, eliminating cross-pinch utility destruction.
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>

        {/* ═══════════════════════════════════════════════════════════════════ */}
        {/* DOMAIN NAVIGATION CONTROLS (ENERGY VS WATER VS VIEW ALL)           */}
        {/* ═══════════════════════════════════════════════════════════════════ */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-4 border-t border-slate-200">
          <div>
            <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#12232b]">
              Our Complete Portfolio: 11 Integrated Disciplines
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 font-sans mt-0.5">
              Select an engineering division below or view all 11 disciplines simultaneously.
            </p>
          </div>

          <div className="flex items-center gap-2 p-1.5 bg-white border border-slate-200 rounded-2xl shadow-xs self-start md:self-auto shrink-0 flex-wrap">
            <button
              type="button"
              onClick={() => setActiveFilter("all")}
              className={`px-3.5 sm:px-4 py-2 rounded-xl font-medium text-xs sm:text-sm transition-all duration-200 cursor-pointer ${
                activeFilter === "all"
                  ? "bg-[#12232b] text-white font-bold shadow-sm"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
              }`}
            >
              <span>🌐 All 11 Disciplines</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveFilter("energy")}
              className={`flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl font-medium text-xs sm:text-sm transition-all duration-200 cursor-pointer ${
                activeFilter === "energy"
                  ? "bg-cyan-800 text-white font-bold shadow-sm"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
              }`}
            >
              <Snowflake className="w-3.5 h-3.5" />
              <span>⚡ Energy ({ENERGY_SERVICES.length})</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveFilter("water")}
              className={`flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl font-medium text-xs sm:text-sm transition-all duration-200 cursor-pointer ${
                activeFilter === "water"
                  ? "bg-[#0c758d] text-white font-bold shadow-sm"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
              }`}
            >
              <Waves className="w-3.5 h-3.5" />
              <span>💧 Water ({WATER_SERVICES.length})</span>
            </button>
          </div>
        </div>

        {/* ═══════════════════════════════════════════════════════════════════ */}
        {/* PILLAR 1: INDUSTRIAL ENERGY OPTIMIZATION & THERMODYNAMICS (5)       */}
        {/* ═══════════════════════════════════════════════════════════════════ */}
        {showEnergy && (
          <div className="pt-6">
            <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
              
              {/* LEFT STICKY COLUMN FOR ENERGY */}
              <div className="lg:w-[35%] lg:sticky lg:top-28 self-start">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-50 border border-cyan-200/60 mb-4">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-600" />
                  <span className="font-mono text-xs uppercase tracking-[0.14em] text-cyan-800 font-semibold">
                    PILLAR 01 // INDUSTRIAL ENERGY &amp; THERMODYNAMICS
                  </span>
                </div>

                <h3 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.03em] text-[#12232b] leading-[1.08] mb-6">
                  Five energy disciplines.
                  <br />
                  <span className="text-cyan-700">Zero wasted exergy.</span>
                </h3>

                <p className="text-base text-slate-600 leading-relaxed mb-6 max-w-md font-sans">
                  Industrial energy waste isn&apos;t solved by merely replacing a motor. We apply Second-Law thermodynamics and Pinch Analysis to eliminate irreversibilities across chillers, steam boilers, industrial drying, and waste heat loops — cutting total plant utility bills by 20–30%.
                </p>

                {/* Energy Key Metrics */}
                <div className="grid grid-cols-2 gap-3 mb-8 max-w-md">
                  <div className="p-3 bg-white border border-slate-200/80 rounded-xl shadow-2xs">
                    <div className="font-mono text-[10px] text-slate-400 uppercase tracking-wider font-semibold">
                      UTILITY CUT
                    </div>
                    <div className="font-heading text-xl font-bold text-cyan-700 mt-0.5">
                      20–30%
                    </div>
                    <div className="text-[11px] text-slate-500 font-sans mt-0.5">
                      Typical facility power &amp; fuel reduction
                    </div>
                  </div>

                  <div className="p-3 bg-white border border-slate-200/80 rounded-xl shadow-2xs">
                    <div className="font-mono text-[10px] text-slate-400 uppercase tracking-wider font-semibold">
                      CHILLER EFFICIENCY
                    </div>
                    <div className="font-heading text-xl font-bold text-[#12232b] mt-0.5">
                      0.58 kW/TR
                    </div>
                    <div className="text-[11px] text-slate-500 font-sans mt-0.5">
                      Restored COP benchmark in GCC
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <Link
                    href="/services"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-cyan-200 bg-white text-cyan-800 font-medium text-xs uppercase tracking-wider hover:bg-cyan-50 hover:border-cyan-300 transition-all shadow-xs group"
                  >
                    <span>Explore all 5 energy disciplines</span>
                    <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>

                {/* Delivery model callout */}
                <div className="hidden lg:block mt-8 p-5 bg-white border border-slate-200/80 rounded-2xl shadow-xs">
                  <div className="font-mono text-[10px] text-slate-400 uppercase tracking-widest mb-1 font-semibold">
                    ENERGY GUARANTEE
                  </div>
                  <div className="font-heading text-sm text-[#12232b] font-bold">
                    100% Performance-Guaranteed EPC
                  </div>
                  <div className="text-xs text-slate-500 mt-1 font-sans">
                    Verified under IPMVP protocols with calibrated telemetry and sub-metering.
                  </div>
                </div>
              </div>

              {/* RIGHT ACCORDION COLUMN FOR ENERGY */}
              <div className="lg:w-[65%] flex flex-col gap-4">
                {ENERGY_SERVICES.map((item, index) => {
                  const isOpen = openEnergyIndex === index;
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.id}
                      className={`relative rounded-2xl border transition-all duration-300 overflow-hidden bg-white ${
                        isOpen 
                          ? "border-cyan-600/50 shadow-md ring-1 ring-cyan-600/10" 
                          : "border-slate-200/80 shadow-xs hover:border-slate-300 hover:shadow-sm"
                      }`}
                    >
                      <div
                        className={`absolute left-0 top-0 bottom-0 w-[4px] transition-colors duration-200 ${
                          isOpen ? "bg-cyan-600" : "bg-transparent group-hover:bg-cyan-600/30"
                        }`}
                      />

                      <button
                        type="button"
                        onClick={() => setOpenEnergyIndex(isOpen ? null : index)}
                        aria-expanded={isOpen}
                        className="w-full text-left p-6 sm:p-7 flex items-start justify-between gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-600 group cursor-pointer"
                      >
                        <div className="flex items-start gap-4 sm:gap-5">
                          <div className={`w-12 h-12 rounded-xl border flex items-center justify-center shrink-0 transition-colors ${
                            isOpen 
                              ? "bg-cyan-800 border-cyan-800 text-white" 
                              : "bg-cyan-50/50 border-cyan-100 text-cyan-800 group-hover:bg-cyan-50"
                          }`}>
                            <Icon className="w-6 h-6" />
                          </div>

                          <div>
                            <div className="flex items-center gap-2 mb-1.5">
                              <span className="font-mono text-[10px] font-bold text-slate-400">
                                {item.code}
                              </span>
                              <span className="font-mono text-[10px] font-semibold text-cyan-800 uppercase tracking-wider bg-cyan-50 px-2 py-0.5 rounded-md">
                                {item.badge}
                              </span>
                            </div>

                            <h3 className="font-heading text-lg sm:text-xl font-bold text-[#12232b] group-hover:text-cyan-700 transition-colors">
                              {item.title}
                            </h3>

                            {!isOpen && (
                              <p className="text-sm text-slate-500 mt-1 line-clamp-2 font-sans">
                                {item.shortDesc}
                              </p>
                            )}
                          </div>
                        </div>

                        <div className={`w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center shrink-0 transition-transform duration-200 ${
                          isOpen ? "rotate-180 bg-slate-50 border-slate-300" : "group-hover:border-slate-300"
                        }`}>
                          <ChevronDown className="w-4 h-4 text-slate-600" />
                        </div>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{
                              duration: shouldReduceMotion ? 0 : 0.3,
                              ease: [0.16, 1, 0.3, 1],
                            }}
                          >
                            <div className="px-6 pb-6 sm:px-7 sm:pb-7 pt-2 border-t border-slate-100 flex flex-col gap-6">
                              <p className="text-base text-slate-700 leading-relaxed font-sans">
                                {item.shortDesc}
                              </p>

                              {/* How Exergy Principle Works Callout */}
                              <div className="p-4 rounded-xl bg-gradient-to-r from-cyan-950/90 to-[#0A1A2F] text-white border border-cyan-500/30 shadow-xs">
                                <div className="flex items-center gap-2 mb-1 text-cyan-300 font-mono text-xs font-bold uppercase tracking-wider">
                                  <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                                  <span>How Exergy Analysis Applies Here</span>
                                </div>
                                <p className="text-xs sm:text-sm text-slate-200 font-sans leading-relaxed">
                                  {item.exergyPrinciple}
                                </p>
                              </div>

                              {/* Problem vs Solution */}
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200/60">
                                  <div className="flex items-center gap-2 mb-1.5">
                                    <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                                    <span className="font-heading text-xs font-bold text-amber-900 uppercase tracking-wider">
                                      The Operational Challenge
                                    </span>
                                  </div>
                                  <p className="text-xs sm:text-sm text-amber-900/80 leading-relaxed font-sans">
                                    {item.challenge}
                                  </p>
                                </div>

                                <div className="p-4 rounded-xl bg-teal-50/70 border border-teal-200/60">
                                  <div className="flex items-center gap-2 mb-1.5">
                                    <Lightbulb className="w-4 h-4 text-[#0c758d] shrink-0" />
                                    <span className="font-heading text-xs font-bold text-teal-900 uppercase tracking-wider">
                                      Exergy Intervention
                                    </span>
                                  </div>
                                  <p className="text-xs sm:text-sm text-teal-900/80 leading-relaxed font-sans">
                                    {item.solution}
                                  </p>
                                </div>
                              </div>

                              {/* Bullets */}
                              <div className="grid grid-cols-1 gap-2.5 bg-slate-50 p-4 rounded-xl border border-slate-200/60">
                                <div className="font-mono text-[10px] text-slate-400 uppercase tracking-wider font-semibold mb-1">
                                  KEY ENGINEERING DELIVERABLES &amp; KPIS
                                </div>
                                {item.bullets.map((bullet, bIdx) => (
                                  <div key={bIdx} className="flex items-start gap-2.5">
                                    <div className="w-5 h-5 rounded-full bg-cyan-100/70 text-cyan-800 flex items-center justify-center shrink-0 mt-0.5">
                                      <Check className="w-3 h-3 stroke-[2.5]" />
                                    </div>
                                    <span className="text-sm text-slate-700 font-sans font-medium">
                                      {bullet}
                                    </span>
                                  </div>
                                ))}
                              </div>

                              {/* Schematic Diagram */}
                              <div className="w-full">
                                <div className="mb-2 flex items-center justify-between">
                                  <span className="font-mono text-[10px] text-slate-400 uppercase tracking-wider font-semibold">
                                    PROCESS SCHEMATIC &amp; THERMODYNAMIC FLOW
                                  </span>
                                  <span className="text-[10px] font-semibold text-slate-500">
                                    Interactive Architecture
                                  </span>
                                </div>
                                {item.diagram}
                              </div>

                              {/* Actions */}
                              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-2 border-t border-slate-100">
                                <Link
                                  href={`/services/${item.id}`}
                                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-800 hover:text-cyan-900 uppercase tracking-wider font-sans group"
                                >
                                  <span>Full engineering specifications</span>
                                  <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 transition-transform" />
                                </Link>

                                <Link
                                  href={`/assessment?service=${item.paramKey}`}
                                  className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-[#12232b] text-white text-xs font-semibold uppercase tracking-wider hover:bg-cyan-700 transition-colors shadow-xs"
                                >
                                  Request facility assessment
                                </Link>
                              </div>

                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>

            </div>
          </div>
        )}

        {/* ═══════════════════════════════════════════════════════════════════ */}
        {/* PILLAR 2: WATER, WASTEWATER & DESALINATION (6)                      */}
        {/* ═══════════════════════════════════════════════════════════════════ */}
        {showWater && (
          <div className={`${showEnergy ? "pt-16 border-t border-slate-300/80" : "pt-6"}`}>
            <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
              
              {/* LEFT STICKY COLUMN FOR WATER */}
              <div className="lg:w-[35%] lg:sticky lg:top-28 self-start">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 border border-teal-200/60 mb-4">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0c758d]" />
                  <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#0c758d] font-semibold">
                    PILLAR 02 // WATER &amp; WASTEWATER
                  </span>
                </div>

                <h3 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.03em] text-[#12232b] leading-[1.08] mb-6">
                  Six water disciplines.
                  <br />
                  <span className="text-[#0c758d]">One circular system.</span>
                </h3>

                <p className="text-base text-slate-600 leading-relaxed mb-6 max-w-md font-sans">
                  Water scarcity and rising tariffs demand closed-loop infrastructure. 
                  From FEED hydraulic simulation and isobaric SWRO desalination to high-rate MBR sewage treatment and Zero Liquid Discharge (ZLD) effluent recovery — we recycle wastewater into pristine cooling and process water.
                </p>

                {/* Water Key Metrics */}
                <div className="grid grid-cols-2 gap-3 mb-8 max-w-md">
                  <div className="p-3 bg-white border border-slate-200/80 rounded-xl shadow-2xs">
                    <div className="font-mono text-[10px] text-slate-400 uppercase tracking-wider font-semibold">
                      SWRO ENERGY
                    </div>
                    <div className="font-heading text-xl font-bold text-[#0c758d] mt-0.5">
                      &lt; 2.8 kWh/m³
                    </div>
                    <div className="text-[11px] text-slate-500 font-sans mt-0.5">
                      Isobaric pressure recovery benchmark
                    </div>
                  </div>

                  <div className="p-3 bg-white border border-slate-200/80 rounded-xl shadow-2xs">
                    <div className="font-mono text-[10px] text-slate-400 uppercase tracking-wider font-semibold">
                      WATER RECOVERY
                    </div>
                    <div className="font-heading text-xl font-bold text-emerald-700 mt-0.5">
                      Up to 98%
                    </div>
                    <div className="text-[11px] text-slate-500 font-sans mt-0.5">
                      ZLD industrial effluent recycling
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <Link
                    href="/services"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-teal-200 bg-white text-[#0c758d] font-medium text-xs uppercase tracking-wider hover:bg-teal-50 hover:border-teal-300 transition-all shadow-xs group"
                  >
                    <span>Explore all 6 water disciplines</span>
                    <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>

                {/* Delivery model callout */}
                <div className="hidden lg:block mt-8 p-5 bg-white border border-slate-200/80 rounded-2xl shadow-xs">
                  <div className="font-mono text-[10px] text-slate-400 uppercase tracking-widest mb-1 font-semibold">
                    DELIVERY MODEL
                  </div>
                  <div className="font-heading text-sm text-[#12232b] font-bold">
                    100% Turnkey EPC &amp; Guaranteed M&amp;V
                  </div>
                  <div className="text-xs text-slate-500 mt-1 font-sans">
                    Energy and water recovery backed by performance guarantees and calibrated instrumentation.
                  </div>
                </div>
              </div>

              {/* RIGHT ACCORDION COLUMN FOR WATER */}
              <div className="lg:w-[65%] flex flex-col gap-4">
                {WATER_SERVICES.map((item, index) => {
                  const isOpen = openWaterIndex === index;
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.id}
                      className={`relative rounded-2xl border transition-all duration-300 overflow-hidden bg-white ${
                        isOpen 
                          ? "border-[#0c758d]/50 shadow-md ring-1 ring-[#0c758d]/10" 
                          : "border-slate-200/80 shadow-xs hover:border-slate-300 hover:shadow-sm"
                      }`}
                    >
                      <div
                        className={`absolute left-0 top-0 bottom-0 w-[4px] transition-colors duration-200 ${
                          isOpen ? "bg-[#0c758d]" : "bg-transparent group-hover:bg-[#0c758d]/30"
                        }`}
                      />

                      <button
                        type="button"
                        onClick={() => setOpenWaterIndex(isOpen ? null : index)}
                        aria-expanded={isOpen}
                        className="w-full text-left p-6 sm:p-7 flex items-start justify-between gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0c758d] group cursor-pointer"
                      >
                        <div className="flex items-start gap-4 sm:gap-5">
                          <div className={`w-12 h-12 rounded-xl border flex items-center justify-center shrink-0 transition-colors ${
                            isOpen 
                              ? "bg-[#0c758d] border-[#0c758d] text-white" 
                              : "bg-teal-50/50 border-teal-100 text-[#0c758d] group-hover:bg-teal-50"
                          }`}>
                            <Icon className="w-6 h-6" />
                          </div>

                          <div>
                            <div className="flex items-center gap-2 mb-1.5">
                              <span className="font-mono text-[10px] font-bold text-slate-400">
                                {item.code}
                              </span>
                              <span className="font-mono text-[10px] font-semibold text-[#0c758d] uppercase tracking-wider bg-teal-50 px-2 py-0.5 rounded-md">
                                {item.badge}
                              </span>
                            </div>

                            <h3 className="font-heading text-lg sm:text-xl font-bold text-[#12232b] group-hover:text-[#0c758d] transition-colors">
                              {item.title}
                            </h3>

                            {!isOpen && (
                              <p className="text-sm text-slate-500 mt-1 line-clamp-2 font-sans">
                                {item.shortDesc}
                              </p>
                            )}
                          </div>
                        </div>

                        <div className={`w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center shrink-0 transition-transform duration-200 ${
                          isOpen ? "rotate-180 bg-slate-50 border-slate-300" : "group-hover:border-slate-300"
                        }`}>
                          <ChevronDown className="w-4 h-4 text-slate-600" />
                        </div>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{
                              duration: shouldReduceMotion ? 0 : 0.3,
                              ease: [0.16, 1, 0.3, 1],
                            }}
                          >
                            <div className="px-6 pb-6 sm:px-7 sm:pb-7 pt-2 border-t border-slate-100 flex flex-col gap-6">
                              <p className="text-base text-slate-700 leading-relaxed font-sans">
                                {item.shortDesc}
                              </p>

                              {/* How Exergy Principle Works Callout */}
                              <div className="p-4 rounded-xl bg-gradient-to-r from-teal-950/90 to-[#0A1A2F] text-white border border-teal-500/30 shadow-xs">
                                <div className="flex items-center gap-2 mb-1 text-teal-300 font-mono text-xs font-bold uppercase tracking-wider">
                                  <Sparkles className="w-3.5 h-3.5 text-teal-400" />
                                  <span>How Exergy Analysis Applies Here</span>
                                </div>
                                <p className="text-xs sm:text-sm text-slate-200 font-sans leading-relaxed">
                                  {item.exergyPrinciple}
                                </p>
                              </div>

                              {/* Problem vs Solution */}
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200/60">
                                  <div className="flex items-center gap-2 mb-1.5">
                                    <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                                    <span className="font-heading text-xs font-bold text-amber-900 uppercase tracking-wider">
                                      The Operational Challenge
                                    </span>
                                  </div>
                                  <p className="text-xs sm:text-sm text-amber-900/80 leading-relaxed font-sans">
                                    {item.challenge}
                                  </p>
                                </div>

                                <div className="p-4 rounded-xl bg-teal-50/70 border border-teal-200/60">
                                  <div className="flex items-center gap-2 mb-1.5">
                                    <Lightbulb className="w-4 h-4 text-[#0c758d] shrink-0" />
                                    <span className="font-heading text-xs font-bold text-teal-900 uppercase tracking-wider">
                                      Exergy Intervention
                                    </span>
                                  </div>
                                  <p className="text-xs sm:text-sm text-teal-900/80 leading-relaxed font-sans">
                                    {item.solution}
                                  </p>
                                </div>
                              </div>

                              {/* Bullets */}
                              <div className="grid grid-cols-1 gap-2.5 bg-slate-50 p-4 rounded-xl border border-slate-200/60">
                                <div className="font-mono text-[10px] text-slate-400 uppercase tracking-wider font-semibold mb-1">
                                  KEY ENGINEERING DELIVERABLES &amp; KPIS
                                </div>
                                {item.bullets.map((bullet, bIdx) => (
                                  <div key={bIdx} className="flex items-start gap-2.5">
                                    <div className="w-5 h-5 rounded-full bg-teal-100/70 text-[#0c758d] flex items-center justify-center shrink-0 mt-0.5">
                                      <Check className="w-3 h-3 stroke-[2.5]" />
                                    </div>
                                    <span className="text-sm text-slate-700 font-sans font-medium">
                                      {bullet}
                                    </span>
                                  </div>
                                ))}
                              </div>

                              {/* Schematic Diagram */}
                              <div className="w-full">
                                <div className="mb-2 flex items-center justify-between">
                                  <span className="font-mono text-[10px] text-slate-400 uppercase tracking-wider font-semibold">
                                    PROCESS SCHEMATIC &amp; THERMODYNAMIC FLOW
                                  </span>
                                  <span className="text-[10px] font-semibold text-slate-500">
                                    Interactive Architecture
                                  </span>
                                </div>
                                {item.diagram}
                              </div>

                              {/* Actions */}
                              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-2 border-t border-slate-100">
                                <Link
                                  href={`/services/${item.id}`}
                                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0c758d] hover:text-[#0a5c6e] uppercase tracking-wider font-sans group"
                                >
                                  <span>Full engineering specifications</span>
                                  <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 transition-transform" />
                                </Link>

                                <Link
                                  href={`/assessment?service=${item.paramKey}`}
                                  className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-[#12232b] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#0c758d] transition-colors shadow-xs"
                                >
                                  Request facility assessment
                                </Link>
                              </div>

                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
}
