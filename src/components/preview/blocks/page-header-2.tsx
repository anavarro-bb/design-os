import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function PageHeader2() {
  return (
    <div className="bg-background px-6 pt-6">
      <div className="flex items-center gap-3">
        <h1 className="text-2xl font-semibold tracking-tight">Acme</h1>
        <Badge variant="secondary">Nova</Badge>
        <Button size="sm" className="ml-auto">Get code</Button>
      </div>
      <Tabs defaultValue="tokens" className="mt-5">
        <TabsList variant="line">
          <TabsTrigger value="tokens">Tokens</TabsTrigger>
          <TabsTrigger value="components">Components</TabsTrigger>
          <TabsTrigger value="blocks">Blocks</TabsTrigger>
        </TabsList>
      </Tabs>
    </div>
  );
}
