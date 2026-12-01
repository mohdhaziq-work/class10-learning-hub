/* English (184) Sample Question Paper 2026-27 - combined edition.
   Merged from two sources the user provided: a complete, detailed solved paper and a
   simple-words (Hinglish-tip) answer sheet that only covered some sub-questions.
   Rule followed: wherever the simple-words sheet answers a sub-question, that answer
   is used (plus its Hinglish memory tip, when given); every other sub-question keeps
   the detailed answer. One answer (Q11 Option A) was factually wrong in the detailed
   sheet - mixed up with a different story - the simple sheet's corrected version is
   used instead. Important lines are marked with <u> inside the answer text, rendered
   with dangerouslySetInnerHTML (all text here is self-authored, not user input). */

export interface Sub {
  no?: string;
  marks: number;
  q: string;
  ans: string; // may contain <b> and <u>
  tip?: string; // Hinglish memory tip, only present where the simple sheet had one
}

export interface GrammarItem {
  no: string;
  q: string;
  ans: string;
}

export interface WritingOption {
  tag: string; // "OPTION A" etc
  prompt: string;
  body: string; // letter / paragraph, whitespace-pre-line for letters
}

export interface ExtractOption {
  tag: string; // "EXTRACT A - The Proposal"
  passage: string;
  subs: Sub[];
}

export interface LongOption {
  tag: string;
  prompt: string;
  ans: string;
  tip?: string;
  correctedNote?: string;
}

export type Block =
  | { kind: "reading"; q: number; title: string; totalMarks: number; passage: string; subs: Sub[] }
  | { kind: "grammar"; q: number; title: string; totalMarks: number; note: string; items: GrammarItem[] }
  | { kind: "writing"; q: number; title: string; totalMarks: number; note: string; options: WritingOption[] }
  | { kind: "extract"; q: number; title: string; totalMarks: number; note: string; options: ExtractOption[] }
  | { kind: "short"; q: number; title: string; totalMarks: number; note: string; subs: Sub[] }
  | { kind: "long"; q: number; title: string; totalMarks: number; note: string; options: LongOption[] };

export interface KeyRow {
  q: string;
  a: string;
}
