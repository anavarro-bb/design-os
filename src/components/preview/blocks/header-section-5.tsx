import { Button } from "@/components/ui/button";

const LINKS = ["Overview", "Tokens", "Docs"];

export default function HeaderSection5() {
  return (
    <div className="bg-background/80 flex items-center gap-5 border-b px-6 py-2.5 backdrop-blur">
      <div className="bg-primary text-primary-foreground grid size-6 place-items-center rounded-md text-[11px] font-semibold">
        P
      </div>
      <nav className="hidden items-center gap-4 text-sm sm:flex">
        {LINKS.map((link) => (
          <span key={link} className="text-muted-foreground hover:text-foreground">
            {link}
          </span>
        ))}
      </nav>
      <Button size="xs" className="ml-auto">
        Sign in
      </Button>
    </div>
  );
}
