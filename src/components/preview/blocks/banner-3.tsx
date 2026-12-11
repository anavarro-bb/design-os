import { Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function Banner3() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 border-b px-4 py-2.5 text-sm">
      <Clock size={14} strokeWidth={2} className="text-muted-foreground" />
      <span>Early-access pricing ends soon</span>
      <Badge variant="outline">12 seats left</Badge>
    </div>
  );
}
