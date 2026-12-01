"use client";

import { Icon } from "@/components/ui/Icon";

export function PrintBtn() {
  return (
    <button onClick={() => window.print()} className="btn-g btn-g-dark text-[15px] print:hidden">
      <Icon name="printer" size={18} /> Print this page
    </button>
  );
}
