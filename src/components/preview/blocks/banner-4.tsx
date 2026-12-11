import { AlertTriangle } from "lucide-react";

export default function Banner4() {
  return (
    <div className="flex items-center justify-center gap-2 bg-destructive/10 px-4 py-2.5 text-sm text-destructive">
      <AlertTriangle size={14} strokeWidth={2} />
      <span>3 tokens in this style have no dark-mode value. Review before exporting.</span>
    </div>
  );
}
