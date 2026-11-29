import React from "react";
import Link from "next/link";
import { servicesSeed } from "@/content/seed/services";
import { industriesSeed } from "@/content/seed/industries";
import { caseStudiesSeed } from "@/content/seed/case-studies";
import { MotionDiv } from "@/components/site/motion";
import { CTABand } from "@/components/site/cta-band";
import { ArrowRight, Layers, CheckCircle2 } from "lucide-react";

import { constructMetadata } from "@/lib/seo/metadata";
import { JsonLd } from "@/components/seo/json-ld";
import { getWebPageSchema, getBreadcrumbSchema } from "@/lib/seo/schema";

export const metadata = constructMetadata({
  title: "Industrial Applications & Projects | Exergy Solutions Dubai",
  description:
    "Explore thermodynamic applications across industrial chillers, boilers, drying systems, and water treatment. Integrated energy-water optimization with guaranteed capex/opex reductions.",
  path: "/applications",
});

export default function ApplicationsPage() {
  const pageSchema = getWebPageSchema({
    title: "Industrial Applications & Projects | Exergy Solutions Dubai",
    description:
      "Explore thermodynamic applications across industrial chillers, boilers, drying systems, and water treatment. Integrated energy-water optimization with guaranteed capex/opex reductions.",
    url: "/applications",
    type: "CollectionPage",
  });

  const breadcrumbs = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Applications & Projects", url: "/applications" },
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
                Integrated Industrial Applications
              </span>
            </MotionDiv>
            <MotionDiv delay={0.15}>
              <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Energy- and water-intensive, made efficient
              </h1>
            </MotionDiv>
            <MotionDiv delay={0.25}>
              <p className="text-lg text-slate-600 leading-relaxed">
                Wherever heat, cold, moisture or water quality drives your costs, exergy analysis reveals a leaner path. We treat energy and water as one integrated system — because in nature, they always are.
              </p>
            </MotionDiv>
          </div>
        </div>
      </section>

      {/* Applications Matrix */}
      <section className="py-20 bg-white text-slate-900">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6">
          <div className="mb-12">
            <span className="text-teal-700 font-mono text-xs uppercase font-semibold">
              Cross-Utility Optimization
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
              Where Thermodynamic Losses Occur & How We Intervene
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {servicesSeed.map((service) => (
              <div
                key={service.slug}
                className="bg-slate-50 border border-slate-200 rounded-2xl p-7 flex flex-col justify-between shadow-xs hover:shadow-md transition-shadow"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold text-slate-900">
                      {service.title}
                    </h3>
                    <span className="px-2.5 py-1 rounded bg-teal-50 text-teal-800 border border-teal-200 font-mono text-xs font-semibold">
                      Contractual Guarantee
                    </span>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed mb-6">
                    {service.summary}
                  </p>

                  <div className="space-y-2 mb-6 text-xs text-slate-600">
                    {service.highlights.map((h, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-xs font-semibold text-teal-700 hover:text-teal-800 inline-flex items-center gap-1.5"
                  >
                    <span>Deep dive</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    href={`/assessment?service=${service.slug}`}
                    className="text-xs text-slate-500 hover:text-slate-800"
                  >
                    Request audit
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Engineering Case Studies */}
      <section className="py-20 bg-slate-50 text-slate-900 border-t border-slate-200">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6">
          <div className="mb-12">
            <span className="text-teal-700 font-mono text-xs uppercase font-semibold">
              Verified Field Studies
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
              Featured Engineering Case Studies
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2 max-w-2xl">
              Real-world pumping and district cooling system analyses compiled and led by our principal engineering team.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {caseStudiesSeed.map((study) => (
              <div
                key={study.id}
                className="bg-white border border-slate-200 rounded-2xl p-7 flex flex-col justify-between shadow-xs"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="px-2.5 py-1 rounded bg-teal-50 text-teal-800 border border-teal-200 font-mono text-xs font-semibold">
                      {study.sector}
                    </span>
                    <span className="text-xs font-medium text-slate-500">
                      {study.clientLabel}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 mb-3">
                    {study.title}
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed mb-6">
                    {study.summary}
                  </p>

                  {/* Key Metrics */}
                  <div className="grid grid-cols-2 gap-3 mb-6">
                    {study.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="bg-slate-50 border border-slate-200 rounded-xl p-3"
                      >
                        <div className="text-[11px] font-mono uppercase text-slate-500">
                          {metric.label}
                        </div>
                        <div className="text-sm font-bold text-slate-900 mt-0.5">
                          {metric.value}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* System Specs */}
                  <div className="mb-5">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 font-semibold mb-2">
                      System &amp; Scope
                    </h4>
                    <ul className="space-y-1.5 text-xs text-slate-600">
                      {study.systemSpecs.map((spec, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 shrink-0 mt-0.5" />
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Methodology */}
                  <div className="mb-6">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 font-semibold mb-2">
                      Engineering Methodology
                    </h4>
                    <ul className="space-y-1.5 text-xs text-slate-600">
                      {study.methodology.map((step, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <Layers className="w-3.5 h-3.5 text-teal-600 shrink-0 mt-0.5" />
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-500">
                  <div>
                    <span className="font-semibold text-slate-700">
                      Lead Engineer: {study.leadEngineer}
                    </span>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      {study.credentials}
                    </p>
                  </div>
                  <Link
                    href="/assessment"
                    className="text-xs font-semibold text-teal-700 hover:text-teal-800 inline-flex items-center gap-1.5 shrink-0"
                  >
                    <span>Request similar study</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABand />
    </div>
  );
}
