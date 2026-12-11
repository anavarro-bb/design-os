import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

export default function Footer2() {
  return (
    <div className="bg-background px-6 py-10">
      <div className="mx-auto max-w-4xl">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h3 className="font-medium">Get release notes</h3>
            <p className="text-muted-foreground mt-1 text-sm">New components and tokens, twice a month.</p>
          </div>
          <div className="flex w-full gap-2 sm:w-auto">
            <Input placeholder="you@example.com" className="sm:w-56" />
            <Button>Subscribe</Button>
          </div>
        </div>
        <Separator className="my-6" />
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
          <p className="text-muted-foreground">© 2026 Acme Systems.</p>
          <div className="text-muted-foreground flex gap-4">
            <span>Privacy</span>
            <span>Terms</span>
            <span>Status</span>
          </div>
        </div>
      </div>
    </div>
  );
}
