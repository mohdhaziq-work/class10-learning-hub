import Link from "next/link";
import type { Metadata } from "next";
import { Icon } from "@/components/ui/Icon";
import { JsonLd } from "@/components/seo/JsonLd";
import { absoluteUrl, breadcrumbJsonLd, organizationJsonLd } from "@/lib/seo";
import {
  ENGLISH_SQP_2627_BLOCKS,
  ENGLISH_SQP_2627_KEY,
  ENGLISH_SQP_2627_META,
} from "@/lib/content/englishSqp2627";
import type { Sub } from "@/lib/content/englishSqp2627Types";
import { PrintBtn } from "./PrintBtn";

export const metadata: Metadata = {
  title: "Class 10 English Sample Paper 2026-27 (184) — fully solved, easy answers",
  description:
    "CBSE Class 10 English (184) Sample Question Paper 2026-27, fully solved - simple, easy-to-remember answers with Hinglish tips where available, detailed marking-scheme-style answers everywhere else, and important lines underlined.",
  alternates: { canonical: "/important-questions/english-sqp-2026-27" },
  openGraph: {
    title: "Class 10 English Sample Paper 2026-27 — fully solved",
    description: "Every question answered - easy version where available, detailed version otherwise, important lines underlined.",
    url: "/important-questions/english-sqp-2026-27",
    type: "website",
  },
};

const SECTION_A = ENGLISH_SQP_2627_BLOCKS.filter((b) => b.q === 1 || b.q === 2);
const SECTION_B = ENGLISH_SQP_2627_BLOCKS.filter((b) => b.q === 3 || b.q === 4 || b.q === 5);
const SECTION_C = ENGLISH_SQP_2627_BLOCKS.filter((b) => b.q >= 6);

function MarksTag({ n }: { n: number }) {
  return <span className="font-mono text-[11px] font-bold text-ink-mute shrink-0">[{n}]</span>;
}

function Tip({ text }: { text: string }) {
  return (
    <div className="mt-2 bg-amber-50 border border-amber-200 rounded-lg p-3 flex gap-2.5">
      <Icon name="lightbulb" size={15} />
      <p className="text-[12.5px] text-ink-soft leading-relaxed">
        <span className="font-bold text-ink">Yaad rakhne ka tarika: </span>
        {text}
      </p>
    </div>
  );
}

function SubQA({ s }: { s: Sub }) {
  return (
    <li className="border-t border-slate-100 pt-3.5 first:border-0 first:pt-0">
      <p className="text-[13.5px] font-medium whitespace-pre-line">
        {s.no && <span className="font-bold mr-1">{s.no}.</span>}
        {s.q}
        <span className="ml-2 inline-block"><MarksTag n={s.marks} /></span>
      </p>
      <div className="mt-2 bg-blue-50 border border-blue-100 rounded-lg p-3 flex gap-2.5">
        <Icon name="checkCircle" size={15} />
        <p
          className="text-[13px] text-ink-soft leading-relaxed whitespace-pre-line"
          dangerouslySetInnerHTML={{ __html: s.ans }}
        />
      </div>
      {s.tip && <Tip text={s.tip} />}
    </li>
  );
}

function PassageBox({ text }: { text: string }) {
  return (
    <details className="mt-3 group" open>
      <summary className="text-[12.5px] font-semibold text-brand-600 cursor-pointer select-none flex items-center gap-1.5">
        <Icon name="bookOpen" size={14} /> Passage / Extract
      </summary>
      <div className="mt-2 bg-slate-50 border border-slate-200 rounded-xl p-4 text-[13px] leading-relaxed whitespace-pre-line text-ink-soft">
        {text}
      </div>
    </details>
  );
}

function QuestionCard({ children, q, alt, title, marks, note }: { children: React.ReactNode; q: number; alt?: string; title: string; marks: number; note?: string }) {
  return (
    <div id={`q${q}`} className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 scroll-mt-24 break-inside-avoid-page">
      <div className="flex items-baseline justify-between gap-3 flex-wrap">
        <h3 className="font-bold text-[15.5px]">
          Q{q}
          {alt ?? ""}. {title}
        </h3>
        <span className="font-mono text-[12px] font-bold text-ink-mute shrink-0">{marks} marks</span>
      </div>
      {note && <p className="text-[12.5px] text-ink-soft italic mt-1">{note}</p>}
      {children}
    </div>
  );
}

export default function EnglishSqp2627Page() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 pb-20">
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "LearningResource",
            name: "CBSE Class 10 English (184) Sample Question Paper 2026-27 — Fully Solved",
            description:
              "Combined, fully solved English sample paper 2026-27 - easy answers with Hinglish tips where available, detailed answers otherwise, important lines underlined.",
            url: absoluteUrl("/important-questions/english-sqp-2026-27"),
            educationalLevel: "Class 10",
            learningResourceType: "sample question paper with solutions",
            provider: organizationJsonLd(),
          },
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "English", path: "/subjects/english" },
            { name: "Sample Paper 2026-27", path: "/important-questions/english-sqp-2026-27" },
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
        <span className="text-ink font-semibold">Sample Paper 2026-27</span>
      </nav>

      <div className="max-w-3xl print:hidden">
        <p className="eyebrow">CBSE Class 10 · Code 184 · 2026-27</p>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mt-2">
          Sample Paper 2026-27 — fully solved
        </h1>
        <p className="text-ink-soft mt-4 text-[16px] leading-relaxed">
          Every question is answered here in the <span className="font-semibold text-ink">simplest, easiest words</span>{" "}
          wherever that version was available (with a Hinglish &quot;yaad rakhne ka tarika&quot; tip alongside it), and in
          full detailed marking-scheme style everywhere else — so the entire paper is covered with no gaps. The
          <span className="font-semibold text-ink"> important lines in every answer are underlined</span> so you can
          revise fast before the exam.
        </p>
        <dl className="grid grid-cols-2 sm:grid-cols-4 gap-5 mt-8 max-w-2xl">
          {[
            { v: "11", l: "Questions" },
            { v: `${ENGLISH_SQP_2627_META.totalMarks}`, l: "Marks" },
            { v: ENGLISH_SQP_2627_META.time, l: "Duration" },
            { v: "3", l: "Sections A-C" },
          ].map((s) => (
            <div key={s.l} className="border-t-2 border-slate-900 pt-3">
              <dd className="text-[26px] font-extrabold tracking-tight leading-none">{s.v}</dd>
              <dt className="text-[12.5px] font-medium text-ink-mute mt-1.5">{s.l}</dt>
            </div>
          ))}
        </dl>

        <div className="flex gap-3 mt-7 flex-wrap">
          <PrintBtn />
          <a href="#answer-key" className="btn-g btn-g-white text-[15px]">
            <Icon name="listChecks" size={18} /> Jump to quick answer key
          </a>
        </div>

        <nav aria-label="Quick jump" className="mt-7 flex flex-wrap gap-2">
          {ENGLISH_SQP_2627_BLOCKS.map((b) => (
            <a
              key={b.q}
              href={`#q${b.q}`}
              className="px-3 py-1.5 rounded-full border border-slate-200 text-[12.5px] font-semibold text-ink-soft hover:border-brand-200 hover:text-brand-600 hover:bg-brand-50 transition"
            >
              Q{b.q}
            </a>
          ))}
        </nav>
      </div>

      <article className="mt-10 space-y-14">
        <section>
          <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight border-b-2 border-slate-900 pb-2 flex items-center gap-2">
            <Icon name="bookOpen" size={19} /> Section A — Reading Skills
          </h2>
          <div className="mt-5 space-y-6">
            {SECTION_A.map((b) =>
              b.kind === "reading" ? (
                <QuestionCard key={b.q} q={b.q} title={b.title} marks={b.totalMarks}>
                  <PassageBox text={b.passage} />
                  <ol className="mt-4 space-y-4">
                    {b.subs.map((s, i) => <SubQA key={i} s={s} />)}
                  </ol>
                </QuestionCard>
              ) : null
            )}
          </div>
        </section>

        <section>
          <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight border-b-2 border-slate-900 pb-2 flex items-center gap-2">
            <Icon name="pencil" size={19} /> Section B — Grammar &amp; Creative Writing
          </h2>
          <div className="mt-5 space-y-6">
            {SECTION_B.map((b) => {
              if (b.kind === "grammar") {
                return (
                  <QuestionCard key={b.q} q={b.q} title={b.title} marks={b.totalMarks} note={b.note}>
                    <ol className="mt-4 space-y-4">
                      {b.items.map((it, i) => (
                        <li key={i} className="border-t border-slate-100 pt-3.5 first:border-0 first:pt-0">
                          <p className="text-[13.5px] font-medium whitespace-pre-line">
                            <span className="font-bold mr-1">{it.no}.</span>
                            {it.q}
                          </p>
                          <div className="mt-2 bg-blue-50 border border-blue-100 rounded-lg p-3 flex gap-2.5">
                            <Icon name="checkCircle" size={15} />
                            <p
                              className="text-[13px] text-ink-soft leading-relaxed whitespace-pre-line"
                              dangerouslySetInnerHTML={{ __html: it.ans }}
                            />
                          </div>
                        </li>
                      ))}
                    </ol>
                  </QuestionCard>
                );
              }
              if (b.kind === "writing") {
                return (
                  <QuestionCard key={b.q} q={b.q} title={b.title} marks={b.totalMarks} note={b.note}>
                    <div className="mt-4 grid md:grid-cols-2 gap-5">
                      {b.options.map((op, i) => (
                        <div key={i} className="border border-slate-200 rounded-xl p-4">
                          <p className="font-mono text-[11px] font-bold text-brand-600 uppercase tracking-wide">{op.tag}</p>
                          <p className="text-[13px] text-ink-soft mt-1.5 leading-relaxed">{op.prompt}</p>
                          <div className="mt-3 bg-slate-50 border border-slate-200 rounded-lg p-4 text-[12.5px] leading-relaxed whitespace-pre-line font-mono text-ink">
                            {op.body}
                          </div>
                        </div>
                      ))}
                    </div>
                  </QuestionCard>
                );
              }
              return null;
            })}
          </div>
        </section>

        <section>
          <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight border-b-2 border-slate-900 pb-2 flex items-center gap-2">
            <Icon name="sparkles" size={19} /> Section C — Literature
          </h2>
          <div className="mt-5 space-y-6">
            {SECTION_C.map((b) => {
              if (b.kind === "extract") {
                return (
                  <QuestionCard key={b.q} q={b.q} title={b.title} marks={b.totalMarks} note={b.note}>
                    <div className="mt-4 space-y-6">
                      {b.options.map((op, i) => (
                        <div key={i} className="border border-slate-200 rounded-xl p-4">
                          <p className="font-mono text-[11px] font-bold text-brand-600 uppercase tracking-wide">{op.tag}</p>
                          <PassageBox text={op.passage} />
                          <ol className="mt-4 space-y-4">
                            {op.subs.map((s, si) => <SubQA key={si} s={s} />)}
                          </ol>
                        </div>
                      ))}
                    </div>
                  </QuestionCard>
                );
              }
              if (b.kind === "short") {
                return (
                  <QuestionCard key={b.q} q={b.q} title={b.title} marks={b.totalMarks} note={b.note}>
                    <ol className="mt-4 space-y-4">
                      {b.subs.map((s, i) => <SubQA key={i} s={s} />)}
                    </ol>
                  </QuestionCard>
                );
              }
              if (b.kind === "long") {
                return (
                  <QuestionCard key={b.q} q={b.q} title={b.title} marks={b.totalMarks} note={b.note}>
                    <div className="mt-4 grid md:grid-cols-2 gap-5">
                      {b.options.map((op, i) => (
                        <div key={i} className="border border-slate-200 rounded-xl p-4">
                          <p className="font-mono text-[11px] font-bold text-brand-600 uppercase tracking-wide">{op.tag}</p>
                          <p className="text-[13px] font-medium mt-1.5 leading-relaxed">{op.prompt}</p>
                          <div className="mt-3 bg-blue-50 border border-blue-100 rounded-lg p-3 flex gap-2.5">
                            <Icon name="checkCircle" size={15} />
                            <p
                              className="text-[13px] text-ink-soft leading-relaxed whitespace-pre-line"
                              dangerouslySetInnerHTML={{ __html: op.ans }}
                            />
                          </div>
                          {op.tip && <Tip text={op.tip} />}
                        </div>
                      ))}
                    </div>
                  </QuestionCard>
                );
              }
              return null;
            })}
          </div>
        </section>
      </article>

      <section id="answer-key" className="mt-14 scroll-mt-24 print:hidden">
        <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight border-b-2 border-slate-900 pb-2 flex items-center gap-2">
          <Icon name="listChecks" size={19} /> Quick answer key — MCQ / fill-in style items
        </h2>
        <p className="text-[13.5px] text-ink-soft mt-3">For fast last-minute revision of the objective-style sub-questions.</p>
        <div className="mt-4 overflow-x-auto bg-white border border-slate-200 rounded-2xl">
          <table className="w-full text-[13px]">
            <thead>
              <tr className="text-left border-b border-slate-200">
                <th className="px-4 py-2.5 font-bold">Question</th>
                <th className="px-4 py-2.5 font-bold">Answer</th>
              </tr>
            </thead>
            <tbody>
              {ENGLISH_SQP_2627_KEY.map((row) => (
                <tr key={row.q} className="border-b border-slate-100 last:border-0">
                  <td className="px-4 py-2 font-mono font-semibold whitespace-nowrap">{row.q}</td>
                  <td className="px-4 py-2 text-ink-soft">{row.a}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-10 print:hidden">
        <div className="bg-white border border-slate-200 rounded-2xl p-5 flex gap-3">
          <Icon name="info" size={17} />
          <p className="text-[14px] text-ink-soft leading-relaxed">
            This is a different sample paper from the{" "}
            <Link href="/important-questions/english-sample-paper" className="font-semibold text-brand-600 underline">
              2025-26 English sample paper
            </Link>{" "}
            already on this site — the reading passages and literature extracts here are new. Underlined text marks the
            most important line(s) to remember in each answer.
          </p>
        </div>
      </section>
    </div>
  );
}
