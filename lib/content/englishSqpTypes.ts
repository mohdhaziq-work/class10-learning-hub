/* CBSE Class 10 English (Language and Literature, Code 184) Sample Question Paper
   2025-26 - official text from cbseacademic.nic.in (EnglishL-SQP.pdf / EnglishL-MS.pdf).
   Transcribed exactly; nothing invented. Used by both the printable sample-paper
   page (question only) and the solutions page (question + official marking-scheme
   answer). */

export interface SqpSub {
  no?: string; // "I", "II" ... blank for single-part questions
  marks: number;
  q: string;
  ans: string; // official marking-scheme value points
}

export interface SqpBlock {
  q: number; // 1..11, matches the paper's question numbers
  alt?: "A" | "B"; // set when the question offers an EITHER/OR choice
  title: string;
  marksForBlock: number;
  passage?: string; // full passage / extract text, shown once per block
  note?: string; // the attempt-instruction line
  subs: SqpSub[];
}

export interface SqpSection {
  id: string;
  label: string; // "Section A - Reading Skills (20 marks)"
  blocks: SqpBlock[];
}
