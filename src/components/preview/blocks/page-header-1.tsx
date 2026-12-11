import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export default function PageHeader1() {
  return (
    <div className="bg-background px-6 py-6">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Typography</h1>
          <p className="text-muted-foreground mt-1 text-sm">
            Body font, display font and the type scale for this system.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">Reset</Button>
          <Button size="sm">Save</Button>
        </div>
      </div>
      <Separator className="mt-6" />
    </div>
  );
}
