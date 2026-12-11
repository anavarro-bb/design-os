import { BarChart3, Palette, Workflow } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const TEASERS = [
  { icon: Palette, title: "New token editor" },
  { icon: Workflow, title: "Visual flow builder" },
  { icon: BarChart3, title: "Live chart primitives" },
];

export default function ComingSoonSection6() {
  return (
    <div className="px-6 py-20 text-center">
      <p className="text-primary text-sm font-medium tracking-wide uppercase">What&apos;s next</p>
      <h1 className="mx-auto mt-3 max-w-2xl text-4xl font-semibold tracking-tight text-balance">
        Three things we&apos;re shipping next quarter
      </h1>
      <div className="mx-auto mt-10 grid max-w-2xl gap-4 sm:grid-cols-3">
        {TEASERS.map((teaser) => (
          <div key={teaser.title} className="flex flex-col items-center gap-2 rounded-xl border p-5">
            <div className="bg-primary/10 text-primary grid size-9 place-items-center rounded-lg">
              <teaser.icon size={18} strokeWidth={1.75} />
            </div>
            <p className="text-sm font-medium">{teaser.title}</p>
          </div>
        ))}
      </div>
      <form className="mx-auto mt-8 flex max-w-sm gap-2">
        <Input type="email" placeholder="you@company.com" />
        <Button type="submit">Get updates</Button>
      </form>
    </div>
  );
}
