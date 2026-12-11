import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const LOGOS = ["Nordic Finch", "Vantage Labs", "Oakwell", "Pulsegrid"];

export default function LogoSection6() {
  return (
    <div className="px-6 py-14">
      <blockquote className="mx-auto max-w-2xl text-center text-xl font-medium tracking-tight text-balance">
        “We replaced four different component libraries with one registry. Every team now ships from the same tokens.”
      </blockquote>
      <div className="mt-5 flex items-center justify-center gap-3">
        <Avatar size="sm">
          <AvatarFallback>IM</AvatarFallback>
        </Avatar>
        <div className="text-left">
          <p className="text-sm font-medium">Ines Moreau</p>
          <p className="text-muted-foreground text-xs">Head of Design, Vantage Labs</p>
        </div>
      </div>
      <div className="mx-auto mt-10 flex max-w-3xl flex-wrap items-center justify-center gap-3">
        {LOGOS.map((name) => (
          <div key={name} className="bg-muted text-muted-foreground flex h-10 items-center rounded-lg border px-5 text-sm font-medium">
            {name}
          </div>
        ))}
      </div>
    </div>
  );
}
