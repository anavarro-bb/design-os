import { ArrowRight, Info } from "lucide-react";

export default function Banner1() {
  return (
    <div className="bg-muted flex items-center justify-center gap-2 px-4 py-2.5 text-sm">
      <Info size={14} strokeWidth={2} className="text-muted-foreground" />
      <span>Registry format v2 is now stable.</span>
      <a href="#" className="inline-flex items-center gap-1 font-medium underline underline-offset-4">
        Read the migration guide
        <ArrowRight size={12} strokeWidth={2} />
      </a>
    </div>
  );
}
