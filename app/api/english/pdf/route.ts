import { NextRequest, NextResponse } from "next/server";
import { PDFDocument } from "pdf-lib";
import { buildEnglishPdf } from "@/lib/englishPdf";

/* Generates the English Sample Paper PDF (questions only - no answers).
   ?pages=all (default) | odd | even  -> for manual double-sided ("duplex") printing
   on a printer that cannot print both sides automatically: print the "odd" file
   first, flip the stack over, then print the "even" file on the back of the same
   sheets. See the Advanced Print guide on the sample-paper page for the full steps.
   ?dl=1 forces a download instead of an inline view. */
export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET(req: NextRequest) {
  const mode = req.nextUrl.searchParams.get("pages") || "all";
  if (!["all", "odd", "even"].includes(mode)) {
    return new NextResponse("Unknown pages mode - use all, odd or even", { status: 400 });
  }
  const dl = req.nextUrl.searchParams.get("dl") === "1";
  const fullBuf = await buildEnglishPdf();

  let outBytes: Uint8Array;
  if (mode === "all") {
    outBytes = new Uint8Array(fullBuf);
  } else {
    const src = await PDFDocument.load(fullBuf);
    const total = src.getPageCount();
    const indices: number[] = [];
    for (let i = 0; i < total; i++) {
      const pageNo = i + 1; // 1-based
      const isOdd = pageNo % 2 === 1;
      if ((mode === "odd" && isOdd) || (mode === "even" && !isOdd)) indices.push(i);
    }
    const out = await PDFDocument.create();
    const copied = await out.copyPages(src, indices);
    copied.forEach((p) => out.addPage(p));
    outBytes = await out.save();
  }

  const suffix = mode === "all" ? "" : `-${mode === "odd" ? "Odd-Pages" : "Even-Pages"}`;
  const filename = `English-184-Sample-Paper${suffix}.pdf`;
  return new NextResponse(Buffer.from(outBytes), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `${dl ? "attachment" : "inline"}; filename="${filename}"`,
      "Cache-Control": "public, max-age=3600",
    },
  });
}
