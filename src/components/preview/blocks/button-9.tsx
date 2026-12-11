import { Button } from "@/components/ui/button";

export default function Button9() {
  return (
    <div className="flex flex-wrap items-center gap-4 px-6 py-10 text-sm">
      <Button variant="link">View changelog</Button>
      <Button variant="link" className="text-muted-foreground">
        Terms of service
      </Button>
      <Button variant="link" className="text-destructive">
        Delete account
      </Button>
    </div>
  );
}
