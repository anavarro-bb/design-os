import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const LINKS = ["Product", "Pricing", "Docs"];

export default function HeaderSection19() {
  return (
    <div className="bg-background flex items-center gap-6 border-b px-6 py-4">
      <span className="text-lg font-semibold tracking-tight">Palette</span>
      <nav className="hidden items-center gap-5 text-sm sm:flex">
        {LINKS.map((link) => (
          <span key={link} className="text-muted-foreground hover:text-foreground">
            {link}
          </span>
        ))}
      </nav>
      <div className="ml-auto flex items-center gap-2.5">
        <Button variant="outline" size="sm">Sign in</Button>
        <Separator orientation="vertical" className="h-5" />
        <Button size="sm">Start free</Button>
      </div>
    </div>
  );
}
