import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

const FEATURES = ["Unlimited design systems", "ProBlocks library", "Custom components", "Registry export", "Lint rules"];

export default function Pricing2() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
        <h2 className="text-3xl font-semibold tracking-tight">Simple pricing</h2>
        <Tabs defaultValue="yearly">
          <TabsList>
            <TabsTrigger value="monthly">Monthly</TabsTrigger>
            <TabsTrigger value="yearly">Yearly · save 20%</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>
      <div className="bg-card mx-auto mt-10 grid max-w-3xl gap-8 rounded-xl border p-8 md:grid-cols-[1.2fr_1fr]">
        <div>
          <h3 className="text-lg font-medium">Pro</h3>
          <p className="text-muted-foreground mt-1 text-sm">
            For designers and engineers shipping a real system.
          </p>
          <Separator className="my-5" />
          <ul className="grid gap-2 text-sm sm:grid-cols-2">
            {FEATURES.map((f) => (
              <li key={f} className="flex items-center gap-2">
                <Check size={16} strokeWidth={2} className="text-primary" />
                {f}
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-muted/40 flex flex-col items-center justify-center rounded-lg p-6 text-center">
          <p className="text-4xl font-semibold">$23</p>
          <p className="text-muted-foreground text-sm">per month, billed yearly</p>
          <Button className="mt-4 w-full">Upgrade</Button>
          <p className="text-muted-foreground mt-3 text-xs">Cancel any time.</p>
        </div>
      </div>
    </div>
  );
}
