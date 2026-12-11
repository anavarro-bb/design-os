import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const POINTS = [
  "No credit card for the free tier",
  "Export a registry anytime",
  "Cancel from the billing page",
];

export default function CtaSection8() {
  return (
    <div className="px-6 py-16 text-center">
      <h2 className="mx-auto max-w-lg text-3xl font-semibold tracking-tight text-balance">
        Start free, upgrade when you need custom components
      </h2>
      <ul className="mx-auto mt-5 flex max-w-md flex-col items-start gap-2 text-sm">
        {POINTS.map((point) => (
          <li key={point} className="flex items-center gap-2">
            <Check size={16} strokeWidth={2} className="text-primary shrink-0" />
            {point}
          </li>
        ))}
      </ul>
      <Button className="mt-6">
        Create your system
        <ArrowRight size={16} strokeWidth={2} />
      </Button>
    </div>
  );
}
