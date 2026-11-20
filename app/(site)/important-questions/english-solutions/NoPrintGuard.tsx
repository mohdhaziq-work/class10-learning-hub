"use client";

import { useEffect } from "react";

/* This page is deliberately view-only. There is no print or download button, and
   this guard also blocks the browser's own Ctrl+P / File > Print on this page: it
   marks <body> so the print CSS in globals.css (.no-print-page) replaces the whole
   page with a short message instead of printing the solutions. */
export function NoPrintGuard() {
  useEffect(() => {
    document.body.classList.add("no-print-page");
    return () => document.body.classList.remove("no-print-page");
  }, []);
  return null;
}
