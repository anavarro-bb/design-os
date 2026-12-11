import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const LOGOS = ["Nordic Finch", "Vantage Labs", "Oakwell", "Pulsegrid", "Harbor & Co"];

export default function LogoSection10() {
  return (
    <div className="px-6 py-14">
      <div className="bg-muted mx-auto flex max-w-4xl flex-col items-center gap-6 rounded-xl border p-8 text-center">
        <p className="text-muted-foreground text-sm font-medium">Join 400+ teams already on the registry</p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          {LOGOS.map((name) => (
            <div key={name} className="bg-background text-muted-foreground flex h-10 items-center rounded-lg border px-5 text-sm font-medium">
              {name}
            </div>
          ))}
        </div>
        <Button>
          Start building
          <ArrowRight size={16} strokeWidth={2} />
        </Button>
      </div>
    </div>
  );
}
