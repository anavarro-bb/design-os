import { Heart, Plus, Settings, Share2, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const ICONS = [Plus, Settings, Share2, Heart, Trash2];

export default function Button4() {
  return (
    <div className="grid w-fit grid-cols-5 gap-3 px-6 py-10">
      {ICONS.map((Icon, i) => (
        <Button key={i} variant="outline" size="icon" aria-label="Action">
          <Icon size={16} strokeWidth={1.75} />
        </Button>
      ))}
    </div>
  );
}
