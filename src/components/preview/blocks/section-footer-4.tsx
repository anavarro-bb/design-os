import { Button } from "@/components/ui/button";

export default function SectionFooter4() {
  return (
    <div className="flex items-center justify-between border-t px-6 py-3">
      <p className="text-muted-foreground text-sm">12 of 48 blocks loaded</p>
      <Button variant="outline" size="sm">Load more</Button>
    </div>
  );
}
