import { Layers, Quote, Rocket } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function BentoGrid4() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-3">
        <Card className="sm:col-span-2">
          <CardContent>
            <Quote size={20} strokeWidth={1.75} className="text-muted-foreground" />
            <p className="mt-2 text-lg font-medium text-pretty">
              &ldquo;We replaced three disconnected component libraries with one registry.&rdquo;
            </p>
            <p className="text-muted-foreground mt-2 text-sm">Head of Design, Overlook Labs</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex h-full flex-col justify-center gap-2">
            <Layers size={18} strokeWidth={1.75} className="text-primary" />
            <p className="text-sm font-medium">62 components, shared tokens</p>
          </CardContent>
        </Card>
        <Card className="sm:col-span-3">
          <CardContent className="flex items-center gap-3">
            <Rocket size={18} strokeWidth={1.75} className="text-primary" />
            <p className="text-sm">Export a registry the moment your tokens are ready.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
