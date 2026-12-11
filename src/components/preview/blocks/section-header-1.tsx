import { Button } from "@/components/ui/button";

export default function SectionHeader1() {
  return (
    <div className="flex items-end justify-between gap-4 px-6 pt-6">
      <div>
        <h2 className="text-lg font-semibold tracking-tight">Color tokens</h2>
        <p className="text-muted-foreground mt-1 text-sm">The palette every component reads from.</p>
      </div>
      <Button variant="outline" size="sm">Add token</Button>
    </div>
  );
}
