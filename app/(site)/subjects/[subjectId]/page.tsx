import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SUBJECTS, getSubject } from "@/lib/syllabus";
import SubjectChapters from "@/components/subject/SubjectChapters";
import { Icon } from "@/components/ui/Icon";
import { JsonLd } from "@/components/seo/JsonLd";
import { absoluteUrl, breadcrumbJsonLd, organizationJsonLd } from "@/lib/seo";

export function generateStaticParams() {
 return SUBJECTS.map((s) => ({ subjectId: s.id }));
}

export async function generateMetadata({ params }: { params: { subjectId: string } }): Promise<Metadata> {
 const sub = getSubject(params.subjectId);
 if (!sub) return {};
 const path = `/subjects/${sub.id}`;
 const title = `Class 10 ${sub.name} — All Chapters`;
 const description = `${sub.tagline} Free Class 10 ${sub.name} chapters with NCERT-aligned slides, notes, quizzes and Smart Board support.`;
 return {
 title,
 description,
 alternates: { canonical: path },
 openGraph: { title, description, url: path, type: "website" },
 };
}

export default function SubjectPage({ params }: { params: { subjectId: string } }) {
 const sub = getSubject(params.subjectId);
 if (!sub) notFound();
 const total = sub.groups.reduce((a, g) => a + g.chapters.length, 0);
 const path = `/subjects/${sub.id}`;
 return (
 <div className="max-w-7xl mx-auto px-4 sm:px-6">
 <JsonLd
 data={[
 {
 "@context": "https://schema.org",
 "@type": "Course",
 name: `Class 10 ${sub.name}`,
 description: `${sub.tagline} Free Class 10 ${sub.name} chapters with slides, notes, quizzes and Smart Board support.`,
 url: absoluteUrl(path),
 educationalLevel: "Class 10",
 inLanguage: sub.id === "hindi" ? "hi" : "en",
 teaches: sub.groups.map((g) => g.label).join(", "),
 provider: organizationJsonLd(),
 },
 breadcrumbJsonLd([
 { name: "Home", path: "/" },
 { name: sub.name, path },
 ]),
 ]}
 />
 <nav className="flex items-center gap-1.5 text-[13.5px] font-medium text-ink-mute mt-5 mb-4">
 <Link href="/" className="flex items-center gap-1 hover:text-black transition"><Icon name="home" size={15} /> Home</Link>
 <Icon name="chevronRight" size={14} />
 <span className="text-ink font-semibold">{sub.name}</span>
 </nav>
 <div className="flex items-center gap-4 flex-wrap">
 <span className="w-14 h-14 rounded-2xl grid place-items-center text-white bg-slate-900 ">
 <Icon name={sub.icon} size={28} />
 </span>
 <div>
 <h1 className="text-2xl sm:text-[32px] font-extrabold tracking-tight leading-none">{sub.name}</h1>
 <p className="font-mono text-[12px] text-ink-mute mt-1.5">{total} chapters · slides, notes & quizzes</p>
 <p className="text-ink-soft mt-1 max-w-2xl text-[15px]">{sub.tagline}</p>
 </div>
 </div>
 <div className="mt-5"><SubjectChapters sub={sub} /></div>
 {sub.id === "ai" && (
 <Link
 href="/important-questions/ai"
 className="mt-6 flex items-center justify-between gap-4 bg-white border border-slate-200 rounded-2xl p-5 hover:shadow-lift hover:-translate-y-0.5 transition"
 >
 <div>
 <p className="font-mono text-[11px] font-semibold uppercase tracking-[.14em] text-ink-mute">Board exam prep</p>
 <h2 className="font-bold text-[17px] mt-1">50 Important Questions — full long answers (417)</h2>
 <p className="text-[13px] text-ink-soft mt-1">Every important long answer, unit-wise, with exam-ready solutions. Open beside the whiteboard in split view.</p>
 </div>
 <span className="flex items-center gap-1 text-[13px] font-bold text-brand-600 shrink-0">Open <Icon name="arrowUpRight" size={15} /></span>
 </Link>
 )}
 {sub.id === "ai" && (
 <Link
 href="/important-questions/ai-blueprint"
 className="mt-4 flex items-center justify-between gap-4 bg-white border border-slate-200 rounded-2xl p-5 hover:shadow-lift hover:-translate-y-0.5 transition"
 >
 <div>
 <p className="font-mono text-[11px] font-semibold uppercase tracking-[.14em] text-ink-mute">School paper · blue print</p>
 <h2 className="font-bold text-[17px] mt-1">AI Half Yearly — blue print model paper, fully solved</h2>
 <p className="text-[13px] text-ink-soft mt-1">21 questions / 50 marks exactly as the school blue print: Section A objective 24 and Section B subjective 26, with answers.</p>
 </div>
 <span className="flex items-center gap-1 text-[13px] font-bold text-brand-600 shrink-0">Open <Icon name="arrowUpRight" size={15} /></span>
 </Link>
 )}
 {sub.id === "ai" && (
 <Link
 href="/important-questions/ai-expected"
 className="mt-4 flex items-center justify-between gap-4 bg-white border border-slate-200 rounded-2xl p-5 hover:shadow-lift hover:-translate-y-0.5 transition"
 >
 <div>
 <p className="font-mono text-[11px] font-semibold uppercase tracking-[.14em] text-ink-mute">Half yearly · most expected</p>
 <h2 className="font-bold text-[17px] mt-1">Most expected questions and the 15-of-50 shortlist</h2>
 <p className="text-[13px] text-ink-soft mt-1">51 unit-wise questions with answers sized to the marks, plus the top 15 from the 50 solved list.</p>
 </div>
 <span className="flex items-center gap-1 text-[13px] font-bold text-brand-600 shrink-0">Open <Icon name="arrowUpRight" size={15} /></span>
 </Link>
 )}
 {sub.id === "ai" && (
 <Link
 href="/important-questions/ai-mcq"
 className="mt-4 flex items-center justify-between gap-4 bg-white border border-slate-200 rounded-2xl p-5 hover:shadow-lift hover:-translate-y-0.5 transition"
 >
 <div>
 <p className="font-mono text-[11px] font-semibold uppercase tracking-[.14em] text-ink-mute">Section A practice</p>
 <h2 className="font-bold text-[17px] mt-1">90 objective questions with answers and reasons</h2>
 <p className="text-[13px] text-ink-soft mt-1">Six unit-wise sets of 15 MCQs, including assertion-reason items, each with the correct option.</p>
 </div>
 <span className="flex items-center gap-1 text-[13px] font-bold text-brand-600 shrink-0">Open <Icon name="arrowUpRight" size={15} /></span>
 </Link>
 )}
 {sub.id === "ai" && (
 <Link
 href="/important-questions/ai-oldpaper"
 className="mt-4 flex items-center justify-between gap-4 bg-white border border-slate-200 rounded-2xl p-5 hover:shadow-lift hover:-translate-y-0.5 transition"
 >
 <div>
 <p className="font-mono text-[11px] font-semibold uppercase tracking-[.14em] text-ink-mute">School paper · solved</p>
 <h2 className="font-bold text-[17px] mt-1">AI Half Yearly 2025-26 — last year paper solved</h2>
 <p className="text-[13px] text-ink-soft mt-1">The school&apos;s own paper with every question answered - Section A options and Section B model answers.</p>
 </div>
 <span className="flex items-center gap-1 text-[13px] font-bold text-brand-600 shrink-0">Open <Icon name="arrowUpRight" size={15} /></span>
 </Link>
 )}
 {sub.id === "ai" && (
 <Link
 href="/important-questions/ai-pyq-match"
 className="mt-4 flex items-center justify-between gap-4 bg-white border border-slate-200 rounded-2xl p-5 hover:shadow-lift hover:-translate-y-0.5 transition"
 >
 <div>
 <p className="font-mono text-[11px] font-semibold uppercase tracking-[.14em] text-ink-mute">School paper · matched</p>
 <h2 className="font-bold text-[17px] mt-1">Which school-paper questions are in the 50 solved</h2>
 <p className="text-[13px] text-ink-soft mt-1">The 2025-26 paper matched question by question with the 50 solved list - and the topics that are not in the 50.</p>
 </div>
 <span className="flex items-center gap-1 text-[13px] font-bold text-brand-600 shrink-0">Open <Icon name="arrowUpRight" size={15} /></span>
 </Link>
 )}
 {sub.id === "english" && (
 <Link
 href="/important-questions/english-sample-paper"
 className="mt-4 flex items-center justify-between gap-4 bg-white border border-slate-200 rounded-2xl p-5 hover:shadow-lift hover:-translate-y-0.5 transition"
 >
 <div>
 <p className="font-mono text-[11px] font-semibold uppercase tracking-[.14em] text-ink-mute">Official CBSE 184 · printable</p>
 <h2 className="font-bold text-[17px] mt-1">English Sample Paper 2025-26</h2>
 <p className="text-[13px] text-ink-soft mt-1">The official sample paper, printable with one click, plus Advanced Print for double-sided printing. Solutions on a separate view-only page.</p>
 </div>
            <span className="flex items-center gap-1 text-[13px] font-bold text-brand-600 shrink-0">Open <Icon name="arrowUpRight" size={15} /></span>
          </Link>
        )}
        {sub.id === "english" && (
          <Link
            href="/important-questions/english-sqp-2026-27"
            className="mt-4 flex items-center justify-between gap-4 bg-white border border-slate-200 rounded-2xl p-5 hover:shadow-lift hover:-translate-y-0.5 transition"
          >
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[.14em] text-ink-mute">CBSE 184 · 2026-27 · fully solved</p>
              <h2 className="font-bold text-[17px] mt-1">English Sample Paper 2026-27 — fully solved</h2>
              <p className="text-[13px] text-ink-soft mt-1">A different, newer sample paper - every question answered in the simplest words with Hinglish tips where available, detailed answers everywhere else, important lines underlined.</p>
            </div>
            <span className="flex items-center gap-1 text-[13px] font-bold text-brand-600 shrink-0">Open <Icon name="arrowUpRight" size={15} /></span>
          </Link>
        )}
        {sub.id === "sst" && (
          <Link
            href="/important-questions/sst"
 className="mt-6 flex items-center justify-between gap-4 bg-white border border-slate-200 rounded-2xl p-5 hover:shadow-lift hover:-translate-y-0.5 transition"
 >
 <div>
 <p className="font-mono text-[11px] font-semibold uppercase tracking-[.14em] text-ink-mute">School paper · solved</p>
 <h2 className="font-bold text-[17px] mt-1">Half Yearly SST 2025-26 — full solved paper</h2>
 <p className="text-[13px] text-ink-soft mt-1">All 37 questions of the school paper with NCERT model answers. Open beside the whiteboard in split view and practise.</p>
 </div>
        <span className="flex items-center gap-1 text-[13px] font-bold text-brand-600 shrink-0">Open <Icon name="arrowUpRight" size={15} /></span>
      </Link>
      )}
      {sub.id === "sst" && (
      <Link
        href="/important-questions/sst-periodic2"
        className="mt-4 flex items-center justify-between gap-4 bg-white border border-slate-200 rounded-2xl p-5 hover:shadow-lift hover:-translate-y-0.5 transition"
      >
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[.14em] text-ink-mute">Periodic exam II · solved</p>
          <h2 className="font-bold text-[17px] mt-1">II Periodic Exam 2026-27 — solved paper</h2>
          <p className="text-[13px] text-ink-soft mt-1">All 28 questions of the 15-mark school paper with correct options, model answers, map locations and the trap in every question.</p>
        </div>
        <span className="flex items-center gap-1 text-[13px] font-bold text-brand-600 shrink-0">Open <Icon name="arrowUpRight" size={15} /></span>
      </Link>
      )}
      {sub.id === "sst" && (
      <Link
        href="/important-questions/sst-expected"
        className="mt-4 flex items-center justify-between gap-4 bg-white border border-slate-200 rounded-2xl p-5 hover:shadow-lift hover:-translate-y-0.5 transition"
      >
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[.14em] text-ink-mute">Half Yearly · all chapters</p>
          <h2 className="font-bold text-[17px] mt-1">Most expected questions — chapter &amp; topic wise</h2>
          <p className="text-[13px] text-ink-soft mt-1">87 questions from all 11 chapters of the portion with model answers, and the 53 highest-chance questions marked out to revise first.</p>
        </div>
        <span className="flex items-center gap-1 text-[13px] font-bold text-brand-600 shrink-0">Open <Icon name="arrowUpRight" size={15} /></span>
      </Link>
      )}
      {sub.id === "sst" && (
      <Link
        href="/important-questions/sst-blueprint"
        className="mt-4 flex items-center justify-between gap-4 bg-white border border-slate-200 rounded-2xl p-5 hover:shadow-lift hover:-translate-y-0.5 transition"
      >
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[.14em] text-ink-mute">Blue print model paper</p>
          <h2 className="font-bold text-[17px] mt-1">Half Yearly SST — 38 questions, 80 marks</h2>
          <p className="text-[13px] text-ink-soft mt-1">Built line by line from the school blue print — every section, question type, count and mark as printed, with chapter and topic tags.</p>
        </div>
        <span className="flex items-center gap-1 text-[13px] font-bold text-brand-600 shrink-0">Open <Icon name="arrowUpRight" size={15} /></span>
      </Link>
      )}
      {sub.id === "hindi" && (
      <Link
        href="/important-questions/hindi-blueprint"
        className="mt-6 flex items-center justify-between gap-4 bg-white border border-slate-200 rounded-2xl p-5 hover:shadow-lift hover:-translate-y-0.5 transition"
      >
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[.14em] text-ink-mute">Blue print model paper</p>
          <h2 className="font-bold text-[17px] mt-1">Hindi Half Yearly — 80 marks, 15 blue print rows</h2>
          <p className="text-[13px] text-ink-soft mt-1">Unseen passages, grammar (sentence types, voice, pad parichay, alankar), textbook questions and creative writing — every model answer with its word limit.</p>
        </div>
        <span className="flex items-center gap-1 text-[13px] font-bold text-brand-600 shrink-0">Open <Icon name="arrowUpRight" size={15} /></span>
      </Link>
      )}
      {sub.id === "hindi" && (
      <Link
        href="/important-questions/hindi-expected"
        className="mt-4 flex items-center justify-between gap-4 bg-white border border-slate-200 rounded-2xl p-5 hover:shadow-lift hover:-translate-y-0.5 transition"
      >
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[.14em] text-ink-mute">All chapters · Must do</p>
          <h2 className="font-bold text-[17px] mt-1">Most expected questions — Hindi Half Yearly</h2>
          <p className="text-[13px] text-ink-soft mt-1">All 10 chapters of Kshitij and Kritika, all four grammar topics and all four writing tasks with model answers, and the highest-chance questions marked to revise first.</p>
        </div>
        <span className="flex items-center gap-1 text-[13px] font-bold text-brand-600 shrink-0">Open <Icon name="arrowUpRight" size={15} /></span>
      </Link>
      )}
      {sub.id === "english" && (
      <Link
        href="/important-questions/english-blueprint"
        className="mt-6 flex items-center justify-between gap-4 bg-white border border-slate-200 rounded-2xl p-5 hover:shadow-lift hover:-translate-y-0.5 transition"
      >
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[.14em] text-ink-mute">Blue print · chapter packs</p>
          <h2 className="font-bold text-[17px] mt-1">English Half Yearly — blue print + summaries, 80 marks</h2>
          <p className="text-[13px] text-ink-soft mt-1">Every chapter in your blue print with a tap-to-open pack: detailed summary, characters, themes, extract lines with meanings and marks-sized Q&A — plus grammar and writing crash notes.</p>
        </div>
        <span className="flex items-center gap-1 text-[13px] font-bold text-brand-600 shrink-0">Open <Icon name="arrowUpRight" size={15} /></span>
      </Link>
      )}
    </div>
  );
}
