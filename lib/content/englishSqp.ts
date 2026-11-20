import { ENGLISH_SQP_READING } from "./englishSqpReading";
import { ENGLISH_SQP_GRAMMAR } from "./englishSqpGrammarWriting";
import { ENGLISH_SQP_LITERATURE } from "./englishSqpLiterature";
import type { SqpBlock, SqpSection } from "./englishSqpTypes";

export const ENGLISH_SQP_META = {
  code: "184",
  title: "English Language and Literature",
  exam: "CBSE Class 10 Sample Question Paper 2025-26",
  source: "Official SQP + Marking Scheme, cbseacademic.nic.in",
  time: "3 Hours",
  marks: 80,
  internal: 20,
};

export const ENGLISH_SQP_SECTIONS: SqpSection[] = [
  { id: "a", label: "Section A - Reading Skills (20 marks)", blocks: ENGLISH_SQP_READING },
  { id: "b", label: "Section B - Writing Skills and Grammar (20 marks)", blocks: ENGLISH_SQP_GRAMMAR },
  { id: "c", label: "Section C - Literature Textbook (40 marks)", blocks: ENGLISH_SQP_LITERATURE },
];

export const ENGLISH_SQP_ALL_BLOCKS: SqpBlock[] = ENGLISH_SQP_SECTIONS.flatMap((s) => s.blocks);

export const ENGLISH_SQP_TOTAL_MARKS = ENGLISH_SQP_ALL_BLOCKS.reduce((sum, b) => {
  // when a question has an A/B choice, count the marks only once (6-6B share marks)
  return b.alt === "B" ? sum : sum + b.marksForBlock;
}, 0);

export { type SqpBlock, type SqpSection, type SqpSub } from "./englishSqpTypes";
