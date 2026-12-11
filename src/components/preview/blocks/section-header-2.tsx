import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function SectionHeader2() {
  return (
    <div className="px-6 pt-6">
      <h2 className="text-lg font-semibold tracking-tight">Components</h2>
      <Tabs defaultValue="all" className="mt-3">
        <TabsList variant="line">
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="stable">Stable</TabsTrigger>
          <TabsTrigger value="beta">Beta</TabsTrigger>
        </TabsList>
      </Tabs>
    </div>
  );
}
