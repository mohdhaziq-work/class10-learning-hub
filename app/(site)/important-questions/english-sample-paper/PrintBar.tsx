"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/Icon";

/* Advanced Print: lets a student configure the printout before sending it to the
   printer, and gives three separate downloads (all / odd pages / even pages) so a
   printer with NO automatic duplex can still print both sides of one page - print
   the odd-pages file, flip the stack, then print the even-pages file on the back. */
export function PrintBar() {
  const [open, setOpen] = useState(false);
  const [fontScale, setFontScale] = useState(100);
  const [compact, setCompact] = useState(false);

  function applyAndPrint() {
    const el = document.getElementById("paper-content");
    if (el) {
      el.style.fontSize = `${fontScale}%`;
      el.style.lineHeight = compact ? "1.35" : "1.6";
    }
    window.print();
  }

  return (
    <div className="mt-6 print:hidden">
      <div className="flex gap-3 flex-wrap">
        <a href="/api/english/pdf?dl=1" download className="btn-g btn-g-white text-[15px]">
          <Icon name="download" size={18} /> Download PDF
        </a>
        <button onClick={applyAndPrint} className="btn-g btn-g-dark text-[15px]">
          <Icon name="printer" size={18} /> Print now
        </button>
        <button onClick={() => setOpen((v) => !v)} className="btn-g btn-g-white text-[15px]">
          <Icon name="sliders" size={18} /> Advanced print {open ? "(hide)" : "(settings + both-sides guide)"}
        </button>
      </div>

      {open && (
        <div className="mt-4 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6">
          <h3 className="font-extrabold text-[16px] flex items-center gap-2">
            <Icon name="settings" size={17} /> Advanced print settings
          </h3>

          <div className="grid sm:grid-cols-2 gap-5 mt-4">
            <div>
              <label className="text-[12.5px] font-semibold text-ink-mute block mb-1.5">
                Text size for printing — {fontScale}%
              </label>
              <input
                type="range"
                min={85}
                max={120}
                step={5}
                value={fontScale}
                onChange={(e) => setFontScale(Number(e.target.value))}
                className="w-full accent-brand-600"
              />
              <p className="text-[11.5px] text-ink-mute mt-1">Smaller text fits more on each page; larger is easier to read.</p>
            </div>
            <div>
              <label className="text-[12.5px] font-semibold text-ink-mute block mb-1.5">Line spacing</label>
              <div className="flex gap-2">
                <button
                  onClick={() => setCompact(false)}
                  className={`px-3 py-1.5 rounded-lg text-[13px] font-semibold border ${!compact ? "bg-brand-50 border-brand-200 text-brand-600" : "border-slate-200 text-ink-soft"}`}
                >
                  Comfortable
                </button>
                <button
                  onClick={() => setCompact(true)}
                  className={`px-3 py-1.5 rounded-lg text-[13px] font-semibold border ${compact ? "bg-brand-50 border-brand-200 text-brand-600" : "border-slate-200 text-ink-soft"}`}
                >
                  Compact (fewer pages)
                </button>
              </div>
              <p className="text-[11.5px] text-ink-mute mt-1">Compact spacing uses less paper - good when printing double-sided.</p>
            </div>
          </div>

          <div className="mt-3">
            <button onClick={applyAndPrint} className="btn-g btn-g-dark text-[14px]">
              <Icon name="printer" size={17} /> Apply settings and print
            </button>
          </div>

          <hr className="my-6 border-slate-200" />

          <h3 className="font-extrabold text-[16px] flex items-center gap-2">
            <Icon name="galleryHorizontal" size={17} /> Print on both sides of one page (manual duplex)
          </h3>
          <p className="text-[13.5px] text-ink-soft mt-2 max-w-2xl">
            Most home/school printers cannot print both sides automatically. Use these two downloads
            to do it by hand - one pass for the front (odd pages), one pass for the back (even pages).
          </p>

          <div className="grid sm:grid-cols-2 gap-3 mt-4">
            <a href="/api/english/pdf?pages=odd&dl=1" download className="flex items-center justify-between gap-3 border border-slate-200 rounded-xl p-4 hover:shadow-lift transition">
              <span>
                <span className="font-bold text-[14px] block">Step 1 — Odd pages</span>
                <span className="text-[12px] text-ink-mute">Pages 1, 3, 5 ... (the fronts)</span>
              </span>
              <Icon name="download" size={17} />
            </a>
            <a href="/api/english/pdf?pages=even&dl=1" download className="flex items-center justify-between gap-3 border border-slate-200 rounded-xl p-4 hover:shadow-lift transition">
              <span>
                <span className="font-bold text-[14px] block">Step 2 — Even pages</span>
                <span className="text-[12px] text-ink-mute">Pages 2, 4, 6 ... (the backs)</span>
              </span>
              <Icon name="download" size={17} />
            </a>
          </div>

          <ol className="mt-5 space-y-2.5 text-[13.5px] text-ink-soft list-decimal list-inside">
            <li>Download and open the <b>Odd pages</b> file, print it normally (one-sided). This gives you the front of every sheet, in order.</li>
            <li>
              Take the printed stack exactly as it came out of the printer. Flip the whole stack over
              along its <b>long edge</b> (like turning the page of a book) and put it back into the
              paper tray without reordering the sheets.
            </li>
            <li>
              Download and open the <b>Even pages</b> file. Most printers print page 1 of a file
              first, so check your print preview — if the even file's page order would land on the
              wrong backs, choose &quot;Reverse order&quot; in the print dialog before printing.
            </li>
            <li>Print the even pages on top of the same stack — each sheet now has a front and a back.</li>
            <li>
              If your printer driver already offers &quot;Print on both sides&quot; / &quot;Duplex&quot;
              / &quot;Odd pages only&quot; and &quot;Even pages only&quot; in its own Print dialog, you
              can skip these two files and use that built-in option directly on the full PDF instead.
            </li>
          </ol>

          <div className="mt-4 bg-amber-50 border border-amber-200 rounded-xl p-3.5 flex gap-2.5">
            <Icon name="alertTriangle" size={16} />
            <p className="text-[12.5px] text-ink-soft leading-relaxed">
              Always print one test sheet first and check which way it feeds back into the tray on
              your specific printer - the flip direction (long-edge vs short-edge) differs by model.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
