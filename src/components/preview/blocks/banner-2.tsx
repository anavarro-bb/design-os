"use client";

import { useState } from "react";
import { X } from "lucide-react";

export default function Banner2() {
  const [open, setOpen] = useState(true);
  if (!open) return null;
  return (
    <div className="bg-primary text-primary-foreground flex items-center justify-between gap-3 px-4 py-2.5 text-sm">
      <span>Your trial ends in 3 days. Add a plan to keep your registry live.</span>
      <button
        type="button"
        onClick={() => setOpen(false)}
        className="rounded-md p-1 opacity-80 hover:opacity-100"
        aria-label="Dismiss"
      >
        <X size={14} strokeWidth={2} />
      </button>
    </div>
  );
}
