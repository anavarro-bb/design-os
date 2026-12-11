import { ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function CoverArt() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-muted-foreground text-xs font-normal uppercase">
          Cover Art
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="bg-muted/50 flex aspect-square items-center justify-center rounded-lg border border-dashed">
          <ImageIcon className="text-muted-foreground" size={28} strokeWidth={1.5} />
        </div>
        <Button className="w-full">Upload Artwork</Button>
        <div className="text-muted-foreground text-xs">
          <p>Minimum 3000 × 3000px</p>
          <p>JPEG or PNG only</p>
        </div>
      </CardContent>
    </Card>
  );
}
