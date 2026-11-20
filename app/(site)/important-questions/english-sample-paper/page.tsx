import Link from "next/link";
import type { Metadata } from "next";
import { Icon } from "@/components/ui/Icon";
import { JsonLd } from "@/components/seo/JsonLd";
import { absoluteUrl, breadcrumbJsonLd, organizationJsonLd } from "@/lib/seo";
import { ENGLISH_SQP_META, ENGLISH_SQP_SECTIONS, ENGLISH_SQP_TOTAL_MARKS } from "@/lib/content/englishSqp";
import { PrintBar } from "./PrintBar";

export const metadata: Metadata = {
  title: "Class 10 English Sample Paper (184) 2025-26 — printable, with Advanced Print",
  description:
    "Official CBSE Class 10 English Language and Literature Sample Question Paper 2025-26, printable with one click plus an Advanced Print mode for double-sided (duplex) printing on any printer - print odd pages, flip, then even pages.",
  alternates: { canonical: "/important-questions/english-sample-paper" },
  openGraph: {
    title: "Class 10 English Sample Paper 2025-26 — printable",
    description: "The official CBSE English (184) sample paper, printable and duplex-ready.",
    url: "/important-questions/english-sample-paper",
    type: "website",
  },
};

export default function EnglishSamplePaperPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 pb-20">
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "LearningResource",
            name: "CBSE Class 10 English (184) Sample Question Paper 2025-26",
            description: "The official CBSE English Language and Literature sample paper, printable.",
            url: absoluteUrl("/important-questions/english-sample-paper"),
            educationalLevel: "Class 10",
            learningResourceType: "sample question paper",
            provider: organizationJsonLd(),
          },
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "English", path: "/subjects/english" },
            { name: "Sample Paper", path: "/important-questions/english-sample-paper" },
          ]),
        ]}
      />

      <nav className="flex items-center gap-1.5 text-[13.5px] font-medium text-ink-mute mt-5 mb-4 flex-wrap print:hidden">
        <Link href="/" className="flex items-center gap-1 hover:text-black transition">
          <Icon name="home" size={15} /> Home
        </Link>
        <Icon name="chevronRight" size={14} />
        <Link href="/subjects/english" className="hover:text-black transition">English</Link>
        <Icon name="chevronRight" size={14} />
        <span className="text-ink font-semibold">Sample Paper</span>
      </nav>

      <div className="max-w-3xl print:hidden">
        <p className="eyebrow">{ENGLISH_SQP_META.exam} · Code {ENGLISH_SQP_META.code}</p>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mt-2">
          English Sample Paper — official, printable
        </h1>
        <p className="text-ink-soft mt-4 text-[16px] leading-relaxed">
          This is the official CBSE Class 10 English (Language and Literature) sample question paper
          for 2025-26, transcribed exactly from cbseacademic.nic.in. Print it in one click, or open{" "}
          <span className="font-semibold text-ink">Advanced Print</span> below to set up a clean,
          double-sided printout even on a printer that cannot print both sides automatically.
        </p>
        <dl className="grid grid-cols-2 sm:grid-cols-4 gap-5 mt-8 max-w-2xl">
          {[
            { v: "11", l: "Questions" },
            { v: `${ENGLISH_SQP_TOTAL_MARKS}`, l: "Marks" },
            { v: ENGLISH_SQP_META.time, l: "Duration" },
            { v: "3", l: "Sections A-C" },
          ].map((s) => (
            <div key={s.l} className="border-t-2 border-slate-900 pt-3">
              <dd className="text-[26px] font-extrabold tracking-tight leading-none">{s.v}</dd>
              <dt className="text-[12.5px] font-medium text-ink-mute mt-1.5">{s.l}</dt>
            </div>
          ))}
        </dl>
      </div>

      <PrintBar />

      <div className="flex gap-3 mt-3 flex-wrap print:hidden">
        <Link href="/important-questions/english-solutions" className="btn-g btn-g-white text-[15px]">
          <Icon name="eye" size={18} /> View solutions (not printable)
        </Link>
      </div>

      {/* ---------- the paper itself ---------- */}
      <article id="paper-content" className="mt-12 bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 print:border-0 print:p-0 print:mt-0">
        <header className="text-center border-b-2 border-slate-900 pb-4 mb-8 print:mb-6">
          <p className="font-mono text-[11px] uppercase tracking-[.14em] text-ink-mute">{ENGLISH_SQP_META.exam}</p>
          <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight mt-1">
            {ENGLISH_SQP_META.title} — Code {ENGLISH_SQP_META.code}
          </h2>
          <p className="text-[13px] text-ink-soft mt-2">
            Time allowed: {ENGLISH_SQP_META.time} &nbsp;·&nbsp; Maximum Marks: {ENGLISH_SQP_META.marks} (+ {ENGLISH_SQP_META.internal} internal assessment)
          </p>
          <p className="text-[12px] text-ink-mute mt-3 max-w-2xl mx-auto leading-relaxed">
            General instructions: this question paper comprises 11 questions. All questions are
            compulsory. The paper has THREE sections — A: Reading Skills, B: Grammar and Creative
            Writing Skills, C: Literature Textbook. Attempt questions as directed for each part.
          </p>
        </header>

        {ENGLISH_SQP_SECTIONS.map((sec) => {
          const seen = new Set<number>();
          return (
            <section key={sec.id} className="mb-10 break-inside-avoid-page">
              <h3 className="text-[17px] font-extrabold tracking-tight uppercase border-b border-slate-300 pb-2 mb-5">
                {sec.label}
              </h3>
              {sec.blocks.map((b, bi) => {
                const isAlt = !!b.alt;
                const first = !seen.has(b.q);
                seen.add(b.q);
                return (
                  <div key={bi} className="mb-6 break-inside-avoid-page">
                    {isAlt && b.alt === "B" && (
                      <p className="text-center font-bold text-[13px] text-brand-600 my-3">— OR —</p>
                    )}
                    <div className="flex items-baseline justify-between gap-3 flex-wrap">
                      <h4 className="font-bold text-[15px]">
                        Q{b.q}{isAlt ? b.alt : ""}. {b.title}
                      </h4>
                      <span className="font-mono text-[12px] font-bold text-ink-mute shrink-0">{b.marksForBlock} marks</span>
                    </div>
                    {b.note && <p className="text-[12.5px] text-ink-soft italic mt-1">{b.note}</p>}
                    {b.passage && (
                      <div className="mt-3 bg-slate-50 border border-slate-200 rounded-xl p-4 text-[13.5px] leading-relaxed whitespace-pre-line text-ink-soft">
                        {b.passage}
                      </div>
                    )}
                    <ol className="mt-3 space-y-3">
                      {b.subs.map((s, si) => (
                        <li key={si} className="text-[14px] leading-relaxed">
                          <span className="flex items-start justify-between gap-3">
                            <span className="whitespace-pre-line">
                              {s.no && <span className="font-bold mr-1">{s.no}.</span>}
                              {s.q}
                            </span>
                            <span className="font-mono text-[11px] text-ink-mute shrink-0">[{s.marks}]</span>
                          </span>
                        </li>
                      ))}
                    </ol>
                  </div>
                );
              })}
            </section>
          );
        })}
        <p className="text-center text-[12px] text-ink-mute mt-6">— End of the paper —</p>
      </article>

      <section className="mt-14 print:hidden">
        <div className="bg-white border border-slate-200 rounded-2xl p-5 flex gap-3">
          <Icon name="info" size={17} />
          <p className="text-[14px] text-ink-soft leading-relaxed">
            Solutions (the official CBSE marking scheme, value point by value point) are kept on a
            separate page so this paper stays a clean mock test. The solutions page is for checking
            your answers on screen only — it has no print or download button on purpose.
          </p>
        </div>
      </section>
    </div>
  );
}
