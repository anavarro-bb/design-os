import { FileJson, Minus, Plus } from "lucide-react";
import { Attachment, AttachmentContent, AttachmentDescription, AttachmentMedia, AttachmentTitle } from "@/components/ui/attachment";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

export default function Agent7() {
  return (
    <div className="px-6 py-10">
      <Card className="mx-auto max-w-lg">
        <CardHeader className="flex-row items-center justify-between space-y-0">
          <p className="text-sm font-medium">Result · token diff</p>
          <Badge variant="secondary">Completed</Badge>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="space-y-1 rounded-lg border bg-card font-mono text-xs">
            <div className="text-destructive flex items-center gap-2 px-3 py-1.5">
              <Minus size={12} />
              {'"--radius": "0.5rem"'}
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 text-primary">
              <Plus size={12} />
              {'"--radius": "0.625rem"'}
            </div>
          </div>
          <Attachment size="sm">
            <AttachmentMedia variant="icon">
              <FileJson />
            </AttachmentMedia>
            <AttachmentContent>
              <AttachmentTitle>registry.json</AttachmentTitle>
              <AttachmentDescription>1 token changed · 28 KB</AttachmentDescription>
            </AttachmentContent>
          </Attachment>
        </CardContent>
      </Card>
    </div>
  );
}
