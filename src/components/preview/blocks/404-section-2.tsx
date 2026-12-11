import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function NotFoundSection2() {
  return (
    <div className="px-6 py-20">
      <div className="mx-auto max-w-md text-center">
        <h1 className="text-3xl font-semibold tracking-tight">We couldn&apos;t find that page</h1>
        <p className="text-muted-foreground mt-2 text-sm">Try searching for what you need instead.</p>
        <div className="mt-5 flex gap-2">
          <div className="relative flex-1">
            <Search size={14} strokeWidth={1.75} className="text-muted-foreground absolute top-1/2 left-2.5 -translate-y-1/2" />
            <Input placeholder="Search products, docs..." className="pl-8" />
          </div>
          <Button>Search</Button>
        </div>
      </div>
    </div>
  );
}
