import { Blocks, Download, Layers, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const STATS = [
  { icon: Users, label: "Teams on Pro", value: "1,204" },
  { icon: Layers, label: "Components shipped", value: "62,980" },
  { icon: Download, label: "Registry installs", value: "9,340" },
  { icon: Blocks, label: "ProBlocks used", value: "4,112" },
];

export default function Stats3() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-4">
        {STATS.map(({ icon: Icon, label, value }) => (
          <Card key={label}>
            <CardContent className="space-y-2">
              <div className="bg-muted text-foreground grid size-9 place-items-center rounded-lg">
                <Icon size={16} strokeWidth={1.75} />
              </div>
              <p className="text-2xl font-semibold tracking-tight">{value}</p>
              <p className="text-muted-foreground text-sm">{label}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
