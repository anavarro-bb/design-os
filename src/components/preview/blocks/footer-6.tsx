import { AtSign, Globe, MessageCircle } from "lucide-react";
import { Separator } from "@/components/ui/separator";

const COLUMNS = [
  { title: "Product", links: ["Style", "Color", "Typography", "ProBlocks"] },
  { title: "Resources", links: ["Docs", "Changelog", "Registry"] },
  { title: "Company", links: ["About", "Careers", "Contact"] },
  { title: "Legal", links: ["Privacy", "Terms", "Security"] },
];

export default function Footer6() {
  return (
    <div className="bg-background px-6 py-10">
      <div className="mx-auto max-w-5xl">
        <div className="grid gap-8 sm:grid-cols-4">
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
          <p className="text-muted-foreground text-xs">© 2026 Acme Systems. All rights reserved.</p>
          <div className="flex gap-3 text-muted-foreground">
            <Globe size={16} strokeWidth={1.75} />
            <MessageCircle size={16} strokeWidth={1.75} />
            <AtSign size={16} strokeWidth={1.75} />
          </div>
        </div>
      </div>
    </div>
  );
}
