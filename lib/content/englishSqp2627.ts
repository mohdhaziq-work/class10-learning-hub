import type { Block, KeyRow } from "./englishSqp2627Types";
import { SQP2627_READING } from "./englishSqp2627Reading";
import { SQP2627_GRAMMAR_WRITING } from "./englishSqp2627GrammarWriting";
import { SQP2627_LITERATURE, SQP2627_KEY } from "./englishSqp2627Literature";

export const ENGLISH_SQP_2627_BLOCKS: Block[] = [
  ...SQP2627_READING,
  ...SQP2627_GRAMMAR_WRITING,
  ...SQP2627_LITERATURE,
];

export const ENGLISH_SQP_2627_KEY: KeyRow[] = SQP2627_KEY;

export const ENGLISH_SQP_2627_META = {
  title: "CBSE Class 10 English (184) - Sample Question Paper 2026-27, Fully Solved",
  subtitle: "Section A: Reading (20) · Section B: Writing & Grammar (20) · Section C: Literature (40) - combined, simple-words answers first, detailed where needed",
  totalMarks: 80,
  time: "3 hours",
};
