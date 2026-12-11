import { Globe, Mail, MessageCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

const COLUMNS = [
  { title: "Product", links: ["Style", "Color", "Typography", "ProBlocks"] },
  { title: "Resources", links: ["Docs", "Changelog", "Registry"] },
  { title: "Company", links: ["About", "Careers", "Contact"] },
  { title: "Legal", links: ["Privacy", "Terms", "Security"] },
];

export default function Footer4() {
  return (
    <div className="bg-background px-6 py-12">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-wrap items-start justify-between gap-8">
          <div className="max-w-xs">
            <div className="flex items-center gap-2">
              <div className="bg-primary text-primary-foreground grid size-6 place-items-center rounded-md text-xs font-semibold">
                A
              </div>
              <span className="font-medium">Acme Systems</span>
              <Badge variant="secondary">Nova</Badge>
            </div>
            <p className="text-muted-foreground mt-3 text-sm">
              One design system, every surface, exported as a living registry.
            </p>
            <div className="text-muted-foreground mt-4 flex gap-3">
              <MessageCircle size={16} strokeWidth={1.75} />
              <Globe size={16} strokeWidth={1.75} />
              <Mail size={16} strokeWidth={1.75} />
            </div>
          </div>
          <div className="flex flex-wrap gap-8">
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
        </div>
        <Separator className="my-8" />
        <p className="text-muted-foreground text-xs">© 2026 Acme Systems. All rights reserved.</p>
      </div>
    </div>
  );
}
