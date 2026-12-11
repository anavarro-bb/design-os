import { Button } from "@/components/ui/button";

const SIZES = ["xs", "sm", "default", "lg"] as const;

export default function Button2() {
  return (
    <div className="flex flex-wrap items-center gap-3 px-6 py-10">
      {SIZES.map((s) => (
        <Button key={s} size={s}>
          Size {s}
        </Button>
      ))}
    </div>
  );
}
