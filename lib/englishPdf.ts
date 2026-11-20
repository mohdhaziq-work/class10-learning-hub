/* PDF builder for the Class 10 English (184) Sample Paper - questions ONLY, no
   answers, so it is the clean printable exam paper. The solutions are kept only on
   the website (view-only, no download) by design - see app/.../english-solutions.
   pdfkit + DejaVu fonts, same footer-without-blank-page fix as lib/aiPdf.ts. */
import PDFDocument from "pdfkit";
import path from "node:path";
import { ENGLISH_SQP_META, ENGLISH_SQP_SECTIONS, ENGLISH_SQP_TOTAL_MARKS } from "@/lib/content/englishSqp";

const FONTS = path.join(process.cwd(), "fonts");
type Doc = PDFKit.PDFDocument;

function newDoc(): Doc {
  const d = new PDFDocument({ size: "A4", margins: { top: 56, bottom: 56, left: 50, right: 50 }, bufferPages: true });
  d.registerFont("reg", path.join(FONTS, "DejaVuSans.ttf"));
  d.registerFont("bold", path.join(FONTS, "DejaVuSans-Bold.ttf"));
  d.font("reg");
  return d;
}

function head(d: Doc) {
  d.rect(0, 0, d.page.width, 9).fill("#9334e6");
  d.moveDown(1.2);
  d.font("bold").fontSize(9).fillColor("#9334e6").text(ENGLISH_SQP_META.exam.toUpperCase(), { characterSpacing: 1.1 });
  d.moveDown(0.35);
  d.font("bold").fontSize(19).fillColor("#111827").text(`${ENGLISH_SQP_META.title} (Code ${ENGLISH_SQP_META.code})`, { lineGap: 3 });
  d.moveDown(0.2);
  d.font("reg").fontSize(10).fillColor("#5f6368").text(
    `Class 10  ·  Time: ${ENGLISH_SQP_META.time}  ·  Maximum Marks: ${ENGLISH_SQP_META.marks} (+ ${ENGLISH_SQP_META.internal} internal assessment)  ·  Source: ${ENGLISH_SQP_META.source}`,
    { lineGap: 2 }
  );
  d.moveDown(0.5);
  d.font("reg").fontSize(9).fillColor("#9aa0a6").text(
    "General instructions: this paper comprises 11 questions, all compulsory, in three sections - A: Reading Skills, B: Grammar and Creative Writing Skills, C: Literature Textbook. Attempt questions as directed for each part.",
    { lineGap: 2 }
  );
  d.moveDown(0.6);
  d.moveTo(d.page.margins.left, d.y).lineTo(d.page.width - d.page.margins.right, d.y).strokeColor("#e5e7eb").stroke();
  d.moveDown(0.7);
}

function h2(d: Doc, text: string) {
  if (d.y > d.page.height - 150) d.addPage();
  d.moveDown(0.5);
  d.font("bold").fontSize(13).fillColor("#111827").text(text, { lineGap: 2 });
  d.moveDown(0.3);
}

function note(d: Doc, text: string, color = "#5f6368") {
  d.font("reg").fontSize(9.5).fillColor(color).text(text, { lineGap: 2 });
}

function gap(d: Doc, h = 0.5) {
  d.moveDown(h);
}

function footer(d: Doc) {
  const range = d.bufferedPageRange();
  const total = range.count;
  for (let i = range.start; i < range.start + range.count; i++) {
    d.switchToPage(i);
    const bottom = d.page.margins.bottom;
    d.page.margins.bottom = 0;
    d.font("reg").fontSize(8).fillColor("#9aa0a6").text(
      `Class 10 Learning Hub  ·  English Sample Paper (184)  ·  page ${i + 1} of ${total}`,
      d.page.margins.left,
      d.page.height - 34,
      { width: d.page.width - d.page.margins.left - d.page.margins.right, align: "center", lineBreak: false }
    );
    d.page.margins.bottom = bottom;
  }
}

/* This builder prints QUESTIONS ONLY (no official answers) - it is the exam paper
   students sit and write on, exactly like the real board paper. */
function buildPaper(d: Doc) {
  head(d);
  ENGLISH_SQP_SECTIONS.forEach((sec) => {
    h2(d, sec.label);
    const seen = new Set<number>();
    sec.blocks.forEach((b) => {
      if (b.alt === "B") {
        gap(d, 0.15);
        d.font("bold").fontSize(10.5).fillColor("#9334e6").text("OR", { align: "center" });
        gap(d, 0.15);
      }
      if (!seen.has(b.q)) {
        seen.add(b.q);
        d.font("bold").fontSize(12).fillColor("#111827").text(
          `Q${b.q}${b.alt ? b.alt : ""}. ${b.title}`,
          { lineGap: 2 }
        );
      } else {
        d.font("bold").fontSize(12).fillColor("#111827").text(`Q${b.q}${b.alt}. ${b.title}`, { lineGap: 2 });
      }
      note(d, `${b.marksForBlock} marks${b.note ? "  ·  " + b.note : ""}`);
      gap(d, 0.2);
      if (b.passage) {
        d.font("reg").fontSize(9.5).fillColor("#3c4043").text(b.passage, { lineGap: 3 });
        gap(d, 0.35);
      }
      b.subs.forEach((s) => {
        d.font("reg").fontSize(10.5).fillColor("#111827").text(`${s.no ? s.no + ". " : ""}${s.q}`, { lineGap: 2.5 });
        note(d, `[${s.marks} mark${s.marks > 1 ? "s" : ""}]`);
        gap(d, 0.35);
      });
      gap(d, 0.3);
    });
  });
  gap(d, 0.4);
  note(d, `Total: ${ENGLISH_SQP_TOTAL_MARKS} marks (theory). Solutions are available on the website for self-checking only.`, "#9aa0a6");
}

export const ENGLISH_PDF_DOCS = ["paper"] as const;

export function buildEnglishPdf(): Promise<Buffer> {
  const d = newDoc();
  const chunks: Buffer[] = [];
  d.on("data", (c: Buffer) => chunks.push(c));
  const done = new Promise<Buffer>((res) => d.on("end", () => res(Buffer.concat(chunks))));
  buildPaper(d);
  footer(d);
  d.end();
  return done;
}
