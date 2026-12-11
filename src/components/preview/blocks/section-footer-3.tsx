import { Button } from "@/components/ui/button";

export default function SectionFooter3() {
  return (
    <div className="flex items-center justify-between border-t px-6 py-3">
      <p className="text-muted-foreground text-sm">Unsaved changes to the color palette</p>
      <div className="flex gap-2">
        <Button variant="ghost" size="sm">Discard</Button>
        <Button size="sm">Save changes</Button>
      </div>
    </div>
  );
}
