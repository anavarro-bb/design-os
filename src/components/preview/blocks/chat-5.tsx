import { ExternalLink, FileText } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Message, MessageAvatar, MessageContent, MessageHeader } from "@/components/ui/message";

const SOURCES = ["tokens/color.md", "tokens/radius.md", "registry-spec.md"];

export default function Chat5() {
  return (
    <div className="px-6 py-10">
      <Message className="mx-auto max-w-md">
        <MessageAvatar>
          <Avatar size="sm">
            <AvatarFallback>DS</AvatarFallback>
          </Avatar>
        </MessageAvatar>
        <MessageContent>
          <MessageHeader>Design agent</MessageHeader>
          Radius tokens follow a 4-step scale (sm, md, lg, xl), each derived from the base
          `--radius` variable, per the registry spec.
          <div className="mt-2 flex flex-wrap gap-1.5">
            {SOURCES.map((source) => (
              <Badge key={source} variant="outline" className="gap-1 font-mono text-[0.7rem]">
                <FileText size={11} />
                {source}
                <ExternalLink size={10} className="text-muted-foreground" />
              </Badge>
            ))}
          </div>
        </MessageContent>
      </Message>
    </div>
  );
}
