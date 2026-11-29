import React from "react";
import Link from "next/link";
import { portfolioSeed } from "@/content/seed/portfolio";
import { MotionDiv } from "@/components/site/motion";
import { CTABand } from "@/components/site/cta-band";
import {
  Award,
  Building2,
  CheckCircle2,
  MapPin,
  Users,
  Briefcase,
  ArrowRight,
} from "lucide-react";
import { constructMetadata } from "@/lib/seo/metadata";
import { JsonLd } from "@/components/seo/json-ld";
import { getWebPageSchema, getBreadcrumbSchema } from "@/lib/seo/schema";

export const metadata = constructMetadata({
  title: "Professional Portfolio | Sarfraz H Dairkee & Exergy Solutions",
  description:
    "Professional engineering portfolio of Sarfraz H Dairkee and Exergy Solutions (ESTD. 2009). 12+ years, 18+ completed projects across industrial, residential, commercial, hospitality, and healthcare.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  const pageSchema = getWebPageSchema({
    title: "Professional Portfolio | Sarfraz H Dairkee & Exergy Solutions",
    description:
      "Professional engineering portfolio of Sarfraz H Dairkee and Exergy Solutions (ESTD. 2009).",
    url: "/portfolio",
    type: "CollectionPage",
  });

  const breadcrumbs = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Professional Portfolio", url: "/portfolio" },
  ]);

  return (
    <div className="flex flex-col">
      <JsonLd data={[pageSchema, breadcrumbs]} />

      {/* Hero */}
      <section className="bg-slate-50 text-slate-900 pt-16 pb-20 border-b border-slate-200">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl space-y-5">
            <MotionDiv delay={0.05}>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-[#0c758d] font-mono text-xs uppercase tracking-wider font-semibold">
                {portfolioSeed.established} · Sarfraz H Dairkee &amp; Exergy Solutions
              </span>
            </MotionDiv>
            <MotionDiv delay={0.12}>
              <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Professional Portfolio
              </h1>
            </MotionDiv>
            <MotionDiv delay={0.2}>
              <p className="text-lg text-slate-600 leading-relaxed">
                {portfolioSeed.aboutSummary}
              </p>
            </MotionDiv>
          </div>

          {/* Stats Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-12">
            {portfolioSeed.stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-white border border-slate-200 rounded-2xl p-5 border-l-4 border-l-[#0c758d] shadow-xs"
              >
                <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-mono">
                  {stat.value}
                </div>
                <div className="text-xs uppercase tracking-wider text-slate-500 font-semibold mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Accreditations & Key People */}
      <section className="py-20 bg-white text-slate-900 border-b border-slate-200">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Accreditations */}
          <div>
            <div className="flex items-center gap-2 text-teal-700 font-mono text-xs uppercase font-semibold mb-2">
              <Award className="w-4 h-4" />
              <span>Accreditations &amp; Memberships</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-6">
              Certified Engineering Leadership
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {portfolioSeed.accreditations.map((acc) => (
                <div
                  key={acc.title}
                  className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex items-start gap-3"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#0c758d] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-sm font-semibold text-slate-900">
                      {acc.title}
                    </div>
                    {acc.year && (
                      <div className="text-xs font-mono text-slate-500 mt-0.5">
                        Year {acc.year}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Key People */}
          <div>
            <div className="flex items-center gap-2 text-teal-700 font-mono text-xs uppercase font-semibold mb-2">
              <Users className="w-4 h-4" />
              <span>Key People</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-6">
              Principal Team
            </h2>
            <div className="space-y-4">
              {portfolioSeed.keyPeople.map((person) => (
                <div
                  key={person.name}
                  className="bg-slate-50 border border-slate-200 rounded-2xl p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-lg font-bold text-slate-900">
                      {person.name}
                    </h3>
                    <span className="px-2.5 py-0.5 rounded-full bg-teal-50 text-teal-800 border border-teal-200 text-xs font-medium">
                      {person.role}
                    </span>
                  </div>
                  <p className="text-xs font-mono text-slate-600 mt-2">
                    {person.credentials}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Building Typologies & Services Offered */}
      <section className="py-16 bg-slate-50 text-slate-900 border-b border-slate-200">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-10">
          <div>
            <div className="flex items-center gap-2 text-teal-700 font-mono text-xs uppercase font-semibold mb-3">
              <Building2 className="w-4 h-4" />
              <span>Building Typologies</span>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {portfolioSeed.typologies.map((typ) => (
                <span
                  key={typ}
                  className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-sm font-medium text-slate-800 shadow-xs"
                >
                  {typ}
                </span>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2 text-teal-700 font-mono text-xs uppercase font-semibold mb-3">
              <Briefcase className="w-4 h-4" />
              <span>Services Offered</span>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {portfolioSeed.servicesOffered.map((srv) => (
                <span
                  key={srv}
                  className="px-4 py-2 rounded-xl bg-teal-50 border border-teal-200 text-sm font-medium text-teal-900"
                >
                  {srv}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Completed Projects by Category */}
      <section className="py-20 bg-white text-slate-900">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-teal-700 font-mono text-xs uppercase font-semibold">
                Track Record
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
                Completed Projects Across Sectors
              </h2>
            </div>
            <Link
              href="/applications"
              className="text-xs font-semibold text-teal-700 hover:text-teal-800 inline-flex items-center gap-1.5"
            >
              <span>View detailed engineering case studies</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="space-y-12">
            {portfolioSeed.projectCategories.map((category) => (
              <div key={category.id}>
                <h3 className="text-lg font-bold text-slate-900 pb-3 mb-5 border-b border-slate-200 flex items-center justify-between">
                  <span>{category.label}</span>
                  <span className="text-xs font-mono text-slate-500 font-normal">
                    {category.projects.length} Projects
                  </span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {category.projects.map((project, idx) => (
                    <div
                      key={`${category.id}-${idx}`}
                      className="bg-slate-50 border border-slate-200 rounded-2xl p-5 flex flex-col justify-between"
                    >
                      <div>
                        <h4 className="text-base font-bold text-slate-900">
                          {project.name}
                        </h4>
                        <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-1.5">
                          <MapPin className="w-3.5 h-3.5 text-[#0c758d] shrink-0" />
                          <span>{project.location}</span>
                        </div>
                      </div>
                      <p className="text-xs font-medium text-teal-800 bg-teal-50 border border-teal-200/70 rounded-lg px-3 py-2 mt-4">
                        {project.scope}
                      </p>
                    </div>
                  ))}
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
