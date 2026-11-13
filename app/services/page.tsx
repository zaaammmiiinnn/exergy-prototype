import React from "react";
import Link from "next/link";
import { getLiveServices } from "@/lib/services/service";
import { ServiceCard } from "@/components/site/service-card";
import { MotionDiv } from "@/components/site/motion";
import { CTABand } from "@/components/site/cta-band";
import { ServicesVideoShowcase } from "@/components/site/services-video-showcase";
import { ArrowRight, Layers, Film, Sparkles } from "lucide-react";

import { constructMetadata } from "@/lib/seo/metadata";
import { JsonLd } from "@/components/seo/json-ld";
import { getWebPageSchema, getBreadcrumbSchema } from "@/lib/seo/schema";

export const dynamic = "force-dynamic";

export const metadata = constructMetadata({
  title: "Engineering Services | Industrial Energy & Water Optimization Dubai",
  description:
    "Comprehensive industrial energy and water optimization services: cooling, heating, industrial drying, waste heat recovery, pinch analysis, and wastewater reuse.",
  path: "/services",
});

export default async function ServicesPage() {
  const allServices = await getLiveServices();
  const services = allServices.filter((s) => s.is_published !== false);

  const pageSchema = getWebPageSchema({
    title: "Engineering Services | Industrial Energy & Water Optimization",
    description:
      "Comprehensive industrial energy and water optimization services: cooling, heating, drying, waste heat recovery, pinch analysis, and wastewater reuse.",
    url: "/services",
    type: "CollectionPage",
  });

  const breadcrumbs = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Services", url: "/services" },
  ]);

  return (
    <div className="flex flex-col">
      <JsonLd data={[pageSchema, breadcrumbs]} />
      {/* Hero */}
      <section className="bg-slate-50 text-slate-900 pt-16 pb-20 border-b border-slate-200 relative">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl space-y-6">
            <MotionDiv delay={0.05}>
              <span className="text-teal-700 font-mono text-xs uppercase tracking-wider font-semibold">
                Turnkey Engineering Services
              </span>
            </MotionDiv>
            <MotionDiv delay={0.15}>
              <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Consulting solutions across every energy and water flow
              </h1>
            </MotionDiv>
            <MotionDiv delay={0.25}>
              <p className="text-lg text-slate-600 leading-relaxed">
                From a single utility to a fully integrated plant — we optimize both the capital you spend and the energy and water you consume through rigorous second-law thermodynamic analysis.
              </p>
            </MotionDiv>
          </div>
        </div>
      </section>

      {/* Interactive Video Showcase Section */}
      <section className="py-20 bg-white text-slate-900 border-b border-slate-200">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="max-w-3xl space-y-3">
            <div className="flex items-center gap-2 text-teal-700 font-mono text-xs uppercase font-semibold">
              <Film className="w-4 h-4" />
              <span>Interactive Service Video Demonstrations</span>
            </div>
            <h2 className="text-3xl font-extrabold text-slate-900">
              Thermodynamic Engineering in Action
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              Select any of our core industrial streams to view simulated exergy recovery, equipment configurations, and verified performance benchmarks.
            </p>
          </div>

          <ServicesVideoShowcase />
        </div>
      </section>

      {/* What is Exergy Explainer Banner */}
      <section className="py-12 bg-gradient-to-r from-[#0A1A2F] via-[#0E2838] to-[#0A1A2F] text-white border-b border-teal-500/30">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-cyan-950 border border-cyan-400/40 text-cyan-300 font-mono text-[10px] font-bold uppercase tracking-wider">
                <Sparkles className="w-3 h-3 text-cyan-400" />
                <span>Second-Law Foundation</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white">
                What is Exergy?
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed">
                Energy is always conserved (1st Law). Exergy is the <strong>useful work potential</strong> that can actually perform mechanical or thermal work (2nd Law).
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1.5">
              <div className="text-xs font-bold text-amber-300">
                Why Standard Audits Miss It
              </div>
              <p className="text-xs text-slate-300 font-sans leading-relaxed">
                Conventional audits only count total kWh and BTUs, treating lukewarm 35°C drain water the same as 1200°C furnace heat. They miss where useful capacity is permanently destroyed.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1.5">
              <div className="text-xs font-bold text-emerald-300">
                How Our Services Apply It
              </div>
              <p className="text-xs text-slate-300 font-sans leading-relaxed">
                We eliminate thermodynamic lift in chillers, preserve high-grade steam exergy, recover 98% of SWRO brine pressure, and match Pinch composite curves to cut plant bills by 20–30%.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid with Clear Division Separation */}
      <section className="py-20 bg-slate-50 text-slate-900">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 space-y-20">
          
          {/* DIVISION 1: ENERGY OPTIMIZATION */}
          <div>
            <div className="mb-10 max-w-3xl space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-100/70 border border-cyan-200 text-cyan-800 text-xs font-mono font-semibold uppercase tracking-wider">
                <span>⚡ Division 01 // Industrial Energy &amp; Thermodynamics</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
                Energy Optimization &amp; Thermal Systems
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Re-engineering chillers, steam boilers, drying cycles, and heat exchanger networks using Second-Law Pinch Analysis — eliminating thermodynamic destruction and slashing facility power and fuel bills by 20–30%.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services
                .filter((s) => ["cooling", "heating", "drying", "waste-heat", "process"].includes(s.slug))
                .map((service, index) => (
                  <ServiceCard key={service.id || service.slug} service={service} index={index} />
                ))}
            </div>
          </div>

          {/* DIVISION 2: WATER & WASTEWATER */}
          <div className="pt-8 border-t border-slate-200">
            <div className="mb-10 max-w-3xl space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-100/70 border border-teal-200 text-teal-800 text-xs font-mono font-semibold uppercase tracking-wider">
                <span>💧 Division 02 // Water, Wastewater &amp; Desalination</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
                Water, Wastewater &amp; Resource Recovery
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Turnkey FEED modeling, modular treatment skids, high-recovery SWRO/BWRO with isobaric energy recovery, MBR sewage reclamation, and Zero Liquid Discharge (ZLD) effluent valorisation.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services
                .filter((s) => !["cooling", "heating", "drying", "waste-heat", "process"].includes(s.slug))
                .map((service, index) => (
                  <ServiceCard key={service.id || service.slug} service={service} index={index} />
                ))}
            </div>
          </div>

        </div>
      </section>

      <CTABand />
    </div>
  );
}
