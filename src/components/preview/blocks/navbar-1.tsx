import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

const TABS = ["Overview", "Style", "Color", "Typography", "ProBlocks"];

export default function Navbar1() {
  return (
    <div className="bg-background flex items-center gap-4 border-b px-6 py-3">
      <div className="bg-primary text-primary-foreground grid size-6 place-items-center rounded-md text-xs font-semibold">
        A
      </div>
      <Tabs defaultValue="Style">
        <TabsList variant="line">
          {TABS.map((t) => (
            <TabsTrigger key={t} value={t}>
              {t}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>
      <Button size="sm" className="ml-auto">Upgrade</Button>
    </div>
  );
}
