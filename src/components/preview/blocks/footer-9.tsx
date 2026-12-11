import { CheckCircle2 } from "lucide-react";
import { Separator } from "@/components/ui/separator";

const COLUMNS = [
  { title: "Product", links: ["Style", "Color", "Typography"] },
  { title: "Company", links: ["About", "Careers"] },
];

export default function Footer9() {
  return (
    <div className="bg-background px-6 py-10">
      <div className="mx-auto max-w-5xl">
        <div className="grid gap-8 sm:grid-cols-3">
          <div>
            <div className="bg-primary text-primary-foreground grid size-6 place-items-center rounded-md text-xs font-semibold">
              A
            </div>
            <p className="text-muted-foreground mt-3 max-w-xs text-sm">
              One design system, every surface.
            </p>
          </div>
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-medium">{col.title}</h3>
              <ul className="mt-3 space-y-2 text-sm">
                {col.links.map((link) => (
                  <li key={link} className="text-muted-foreground hover:text-foreground">
                    {link}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <Separator className="my-6" />
        <div className="flex items-center justify-between">
          <p className="text-muted-foreground text-xs">© 2026 Acme Systems.</p>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <CheckCircle2 size={14} strokeWidth={1.75} className="text-primary" />
            All systems operational
          </div>
        </div>
      </div>
    </div>
  );
}
