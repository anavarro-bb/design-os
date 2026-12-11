import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

const COLUMNS = [
  { title: "Product", links: ["Style", "Color", "Typography"] },
  { title: "Company", links: ["About", "Careers", "Contact"] },
];

export default function Footer7() {
  return (
    <div className="bg-background px-6 py-10">
      <div className="mx-auto max-w-5xl">
        <div className="grid gap-8 sm:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <h3 className="text-sm font-medium">Stay in the loop</h3>
            <p className="text-muted-foreground mt-2 max-w-xs text-sm">
              Release notes and new ProBlocks, once or twice a month.
            </p>
            <div className="mt-3 flex max-w-xs gap-2">
              <Input placeholder="you@email.com" />
              <Button>Join</Button>
            </div>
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
        <p className="text-muted-foreground text-xs">© 2026 Acme Systems. All rights reserved.</p>
      </div>
    </div>
  );
}
