import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

const LOGOS = ["Orbital", "Driftwork", "Fathom", "Rivergate"];

export default function Logo2() {
  return (
    <div className="px-6 py-12">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-5">
        <Badge variant="outline">Case studies</Badge>
        <div className="flex flex-wrap items-center justify-center gap-6">
          {LOGOS.map((name, i) => (
            <div key={name} className="flex items-center gap-6">
              <span className="text-lg font-semibold tracking-tight">{name}</span>
              {i < LOGOS.length - 1 && <Separator orientation="vertical" className="h-5" />}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
