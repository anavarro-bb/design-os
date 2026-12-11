import { Button } from "@/components/ui/button";

const VARIANTS = ["default", "outline", "secondary", "ghost", "destructive", "link"] as const;

export default function Button1() {
  return (
    <div className="flex flex-wrap items-center gap-3 px-6 py-10">
      {VARIANTS.map((v) => (
        <Button key={v} variant={v}>
          {v[0].toUpperCase() + v.slice(1)}
        </Button>
      ))}
    </div>
  );
}
