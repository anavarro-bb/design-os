import { Badge } from "@/components/ui/badge";

export default function SectionHeader5() {
  return (
    <div className="flex items-center gap-2 px-6 pt-6">
      <h2 className="text-lg font-semibold tracking-tight">Open issues</h2>
      <Badge variant="secondary">7</Badge>
      <Badge variant="outline" className="ml-auto">Last synced 2m ago</Badge>
    </div>
  );
}
