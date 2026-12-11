import { Button } from "@/components/ui/button";

export default function Button8() {
  return (
    <div className="flex items-center gap-3 px-6 py-10">
      <p className="text-sm text-muted-foreground">Delete this project? This cannot be undone.</p>
      <div className="ml-auto flex gap-2">
        <Button variant="outline">Cancel</Button>
        <Button variant="destructive">Delete project</Button>
      </div>
    </div>
  );
}
