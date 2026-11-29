"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MotionDiv } from "./motion";
import { ArrowUpRight, CheckCircle2, TrendingDown, ShieldAlert } from "lucide-react";

interface TeaserCaseStudy {
  id: string;
  tabLabel: string;
  headline: string;
  subheadline: string;
  problemTitle: string;
  problemDesc: string;
  problemBaseline: string;
  approachTitle: string;
  approachDesc: string;
  approachMethod: string;
  metrics: {
    value: string;
    label: string;
    colorClass: string;
  }[];
  footerLeft: string;
  footerRight: string;
}

const TEASER_STUDIES: TeaserCaseStudy[] = [
  {
    id: "paper-mill",
    tabLabel: "Paper Mill · 42% Less Steam",
    headline: "A paper mill. 42% less steam.",
    subheadline:
      "Industrial paper packaging facility in the Northern Emirates. Operational optimization, heat integration, and dryer hood exhaust recuperation delivered as a turnkey performance contract.",
    problemTitle: "Severe Exhaust Thermal Venting & Low Condensate Return",
    problemDesc:
      "Operating 3 rotary paper drying hoods venting 82°C moist exhaust air directly into the atmosphere, while boiler makeup water entered cold at 24°C with excessive raw fuel consumption.",
    problemBaseline: "4.8 T/HR steam duty at 7.5 bar",
    approachTitle: "Pinch Analysis & Yankee Hood Heat Exchanger Recuperation",
    approachDesc:
      "Exergy Solutions performed on-site ultrasonic mass/energy balance auditing and synthesized a cross-hood air preheater network using corrosion-resistant plate heat exchangers and high-pressure condensate return.",
    approachMethod: "Second-Law Pinch Modeling + EPC Oversight",
    metrics: [
      { value: "42%", label: "Steam Reduction", colorClass: "text-[#0c758d]" },
      { value: "AED 1.8M", label: "Annual Fuel OPEX Cut", colorClass: "text-[#30a66a]" },
      { value: "9.2 MO", label: "Turnkey Payback", colorClass: "text-white" },
      { value: "100%", label: "Guaranteed Under IPMVP", colorClass: "text-[#F0A431]" },
    ],
    footerLeft: "CASE ID: EXG-AE-2025-PM04",
    footerRight: "VERIFIED BY: CERTIFIED ENERGY AUDITOR (CEA)",
  },
  {
    id: "dcp2-chilled-water",
    tabLabel: "District Cooling · DCP2",
    headline: "Downtown DCP2. 35,000 RT modeled.",
    subheadline:
      "Exergy Solutions engineering study for a major Downtown Dubai district cooling plant serving high-rise towers, retail complexes, and ~34 Energy Transfer Stations (ETS).",
    problemTitle: "Off-Peak Pumping Inefficiency & ETS Differential Discrepancy",
    problemDesc:
      "14 × 2,500 R Tons duplex chillers and 14 × Bell & Gossett 12×12×12XL HSC3 pumps exhibited wide flow and CHW pressure-differential discrepancies during off-peak operation and valve throttling.",
    problemBaseline: "14 × 2,500 RT chillers · 1,100 mm CHW header",
    approachTitle: "Parallel Pump Modeling & Hydraulic Curve Digitalization",
    approachDesc:
      "Exergy Solutions verified shift logs and BMS differential-pressure data, digitalized manufacturer H-Q-η curves, and modeled 1–14 parallel pumps with chiller evaporator and CHW piping head-loss curves.",
    approachMethod: "PSAT Hydraulic Modeling + Site Verification",
    metrics: [
      { value: "35,000 RT", label: "Plant Capacity", colorClass: "text-[#0c758d]" },
      { value: "14 × B&G", label: "HSC3 Primary Pumps", colorClass: "text-[#30a66a]" },
      { value: "~34 ETS", label: "Connected Stations", colorClass: "text-white" },
      { value: "1,100 mm", label: "CHW Header Diameter", colorClass: "text-[#F0A431]" },
    ],
    footerLeft: "CASE ID: EXG-AE-DCP2-CHW",
    footerRight: "LEAD: SARFRAZ H DAIRKEE (LEED-AP, CEM, CEA, PSAT)",
  },
  {
    id: "firps-irrigation",
    tabLabel: "Fire & Irrigation · FIRPS1 & 2",
    headline: "FIRPS1 & 2. 75%+ daily energy cut.",
    subheadline:
      "DMCC / Concordia fire and irrigation pumping system study combining 7+ years of DEWA utility records with high-resolution flow, pressure, and amperage telemetry.",
    problemTitle: "High Specific Energy & Oversized Turbine Pump Operation",
    problemDesc:
      "Historical DEWA billing (2010–2017) and 24-hour irrigation program logging revealed rising specific energy (kW-hr/m³) and excessive daily electricity consumption (~1,030–1,137 kW-hr/day).",
    problemBaseline: "464–512 AED/day · Turbine pump baseline",
    approachTitle: "Utility Normalization & Submersible Pump Retrofit",
    approachDesc:
      "Normalized 7+ years of DEWA water/electricity bills, profiled drip/sprayer/sprinkler LPS schedules, and executed a turbine-to-submersible pump retrofit verified with continuous telemetry.",
    approachMethod: "DEWA Audit + Flow/Pressure/Amps Logging",
    metrics: [
      { value: "175–278", label: "kW-hr/day After (vs 1,030+)", colorClass: "text-[#0c758d]" },
      { value: "79–125", label: "AED/day After (vs 464+)", colorClass: "text-[#30a66a]" },
      { value: "7+ YRS", label: "DEWA Bill Audit", colorClass: "text-white" },
      { value: "~75%+", label: "Daily Energy Reduction", colorClass: "text-[#F0A431]" },
    ],
    footerLeft: "CASE ID: EXG-AE-DMCC-FIRPS",
    footerRight: "LEAD: SARFRAZ H DAIRKEE (HI PUMPING TRAINER)",
  },
];

export function CaseStudyTeaser() {
  const [activeId, setActiveId] = useState<string>(TEASER_STUDIES[0].id);
  const activeStudy =
    TEASER_STUDIES.find((s) => s.id === activeId) ?? TEASER_STUDIES[0];

  return (
    <section
      id="case-study"
      className="py-28 md:py-36 bg-[hsl(190,30%,98%)] border-t border-slate-200/80 text-[#12232b] relative overflow-hidden"
    >
      <div className="container max-w-[1400px] mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6 pb-8 border-b border-slate-200/80">
          <div className="max-w-2xl">
            <MotionDiv delay={0.05}>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 border border-teal-200/60 mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0c758d]" />
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#0c758d] font-semibold">
                  05 / CASE STUDY · VERIFIED RESULTS
                </span>
              </div>
            </MotionDiv>
            <MotionDiv delay={0.15}>
              <h2 className="text-3xl sm:text-5xl font-heading font-semibold text-[#12232b] tracking-[-0.03em] leading-[1.08]">
                {activeStudy.headline}
              </h2>
            </MotionDiv>
            <MotionDiv delay={0.25}>
              <p className="text-slate-600 text-base md:text-lg mt-4 leading-relaxed font-sans max-w-xl">
                {activeStudy.subheadline}
              </p>
            </MotionDiv>
          </div>

          <MotionDiv delay={0.3}>
            <Link
              href="/applications"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-teal-200 bg-white text-[#0c758d] font-medium text-xs uppercase tracking-wider hover:bg-teal-50 hover:border-teal-300 transition-all shadow-xs group"
            >
              <span>Read application dossier</span>
              <ArrowUpRight className="w-4 h-4 text-[#0c758d] transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </MotionDiv>
        </div>

        {/* Case Study Switcher */}
        <div className="flex flex-wrap items-center gap-2.5 mb-8">
          {TEASER_STUDIES.map((study) => {
            const isActive = study.id === activeStudy.id;
            return (
              <button
                key={study.id}
                type="button"
                onClick={() => setActiveId(study.id)}
                className={`px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider transition-all border ${
                  isActive
                    ? "bg-[#0c758d] text-white border-[#0c758d] shadow-xs"
                    : "bg-white text-slate-600 border-slate-200 hover:border-teal-300 hover:text-[#0c758d]"
                }`}
              >
                {study.tabLabel}
              </button>
            );
          })}
        </div>

        {/* 3-Column Technical Showcase Box with rich petrol navy contrast */}
        <div className="bg-gradient-to-br from-[#061821] via-[#09222c] to-[#0c303d] border border-teal-900/40 rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden text-white">
          {/* Subtle Top Accent */}
          <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#0c758d] via-[#30a66a] to-transparent" />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12 divide-y lg:divide-y-0 lg:divide-x divide-teal-900/40">
            {/* Col 1: The Problem */}
            <div className="space-y-4 pt-6 lg:pt-0">
              <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#F0A431] flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-[#F0A431]" />
                <span>01. THE PROBLEM</span>
              </div>
              <h3 className="font-heading text-xl font-semibold text-white">
                {activeStudy.problemTitle}
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed font-sans">
                {activeStudy.problemDesc}
              </p>
              <div className="font-mono text-xs text-slate-400 pt-2 flex items-center gap-2">
                <span className="text-[#F0A431]">BASELINE:</span>
                <span>{activeStudy.problemBaseline}</span>
              </div>
            </div>

            {/* Col 2: The Approach */}
            <div className="space-y-4 pt-8 lg:pt-0 lg:pl-12">
              <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#30a66a] flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#30a66a]" />
                <span>02. THE APPROACH</span>
              </div>
              <h3 className="font-heading text-xl font-semibold text-white">
                {activeStudy.approachTitle}
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed font-sans">
                {activeStudy.approachDesc}
              </p>
              <div className="font-mono text-xs text-slate-400 pt-2 flex items-center gap-2">
                <span className="text-[#0c758d]">METHOD:</span>
                <span>{activeStudy.approachMethod}</span>
              </div>
            </div>

            {/* Col 3: The Result */}
            <div className="space-y-6 pt-8 lg:pt-0 lg:pl-12">
              <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#30a66a] flex items-center gap-2">
                <TrendingDown className="w-4 h-4 text-[#30a66a]" />
                <span>03. VERIFIED OUTCOME</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {activeStudy.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="p-4 bg-[#061821]/90 border border-teal-800/40 rounded-2xl"
                  >
                    <div className={`font-mono text-2xl sm:text-3xl font-bold ${m.colorClass}`}>
                      {m.value}
                    </div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400 mt-1">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Reference Bar */}
          <div className="mt-10 pt-6 border-t border-teal-900/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-mono text-[11px] text-slate-400">
            <span>{activeStudy.footerLeft}</span>
            <span>{activeStudy.footerRight}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
