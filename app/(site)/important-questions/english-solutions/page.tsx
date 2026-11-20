import Link from "next/link";
import type { Metadata } from "next";
import { Icon } from "@/components/ui/Icon";
import { JsonLd } from "@/components/seo/JsonLd";
import { absoluteUrl, breadcrumbJsonLd, organizationJsonLd } from "@/lib/seo";
import { ENGLISH_SQP_META, ENGLISH_SQP_SECTIONS } from "@/lib/content/englishSqp";
import { NoPrintGuard } from "./NoPrintGuard";

export const metadata: Metadata = {
  title: "Class 10 English Sample Paper — Solutions (view only, not for printing)",
  description:
    "Official CBSE marking-scheme solutions for the Class 10 English (184) sample paper 2025-26. For self-checking on screen only - this page has no print or download button by design, so solve the paper honestly before looking here.",
  alternates: { canonical: "/important-questions/english-solutions" },
  robots: { index: true, follow: true },
};

export default function EnglishSolutionsPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 pb-20">
      <NoPrintGuard />
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "LearningResource",
            name: "CBSE Class 10 English (184) Sample Paper 2025-26 - Solutions",
            description: "Official marking-scheme solutions for self-checking, view-only.",
            url: absoluteUrl("/important-questions/english-solutions"),
            educationalLevel: "Class 10",
            learningResourceType: "answer key",
            provider: organizationJsonLd(),
          },
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "English", path: "/subjects/english" },
            { name: "Sample Paper", path: "/important-questions/english-sample-paper" },
            { name: "Solutions", path: "/important-questions/english-solutions" },
          ]),
        ]}
      />

      <nav className="flex items-center gap-1.5 text-[13.5px] font-medium text-ink-mute mt-5 mb-4 flex-wrap">
        <Link href="/" className="flex items-center gap-1 hover:text-black transition"><Icon name="home" size={15} /> Home</Link>
        <Icon name="chevronRight" size={14} />
        <Link href="/important-questions/english-sample-paper" className="hover:text-black transition">Sample Paper</Link>
        <Icon name="chevronRight" size={14} />
        <span className="text-ink font-semibold">Solutions</span>
      </nav>

      <div className="max-w-3xl">
        <p className="eyebrow">{ENGLISH_SQP_META.exam} · official marking scheme</p>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mt-2">Solutions</h1>
        <div className="mt-4 bg-amber-50 border border-amber-200 rounded-2xl p-4 flex gap-3">
          <Icon name="eyeOff" size={18} />
          <p className="text-[13.5px] text-ink-soft leading-relaxed">
            <span className="font-semibold text-ink">View only - not printable.</span> This page has
            no print or download button on purpose, and printing it is disabled, so it stays a
            self-check tool rather than something to copy during the test. Solve the{" "}
            <Link href="/important-questions/english-sample-paper" className="font-semibold text-brand-600 underline">
              sample paper
            </Link>{" "}
            first, in one timed sitting, then come back here to check your answers.
          </p>
        </div>
      </div>

      <div className="mt-10 space-y-12">
        {ENGLISH_SQP_SECTIONS.map((sec) => {
          const seen = new Set<number>();
          return (
            <section key={sec.id}>
              <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight border-b border-slate-200 pb-2">{sec.label}</h2>
              <div className="mt-5 space-y-6">
                {sec.blocks.map((b, bi) => {
                  const isAlt = !!b.alt;
                  return (
                    <div key={bi} className="bg-white border border-slate-200 rounded-2xl p-5">
                      {isAlt && b.alt === "B" && (
                        <p className="text-center font-bold text-[12px] text-brand-600 mb-2">— OR —</p>
                      )}
                      <div className="flex items-baseline justify-between gap-3 flex-wrap">
                        <h3 className="font-bold text-[15px]">Q{b.q}{isAlt ? b.alt : ""}. {b.title}</h3>
                        <span className="font-mono text-[12px] font-bold text-ink-mute shrink-0">{b.marksForBlock} marks</span>
                      </div>
                      {b.passage && (
                        <details className="mt-3">
                          <summary className="text-[12.5px] font-semibold text-brand-600 cursor-pointer select-none">Show passage / extract</summary>
                          <div className="mt-2 bg-slate-50 border border-slate-200 rounded-xl p-4 text-[13px] leading-relaxed whitespace-pre-line text-ink-soft">
                            {b.passage}
                          </div>
                        </details>
                      )}
                      <ol className="mt-4 space-y-4">
                        {b.subs.map((s, si) => (
                          <li key={si} className="border-t border-slate-100 pt-3 first:border-0 first:pt-0">
                            <p className="text-[13.5px] font-medium whitespace-pre-line">
                              {s.no && <span className="font-bold mr-1">{s.no}.</span>}
                              {s.q}
                              <span className="font-mono text-[11px] text-ink-mute ml-2">[{s.marks}]</span>
                            </p>
                            <div className="mt-2 bg-green-50 border border-green-100 rounded-lg p-3 flex gap-2">
                              <Icon name="checkCircle" size={15} />
                              <p className="text-[13px] text-ink-soft leading-relaxed whitespace-pre-line">{s.ans}</p>
                            </div>
                          </li>
                        ))}
                      </ol>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
