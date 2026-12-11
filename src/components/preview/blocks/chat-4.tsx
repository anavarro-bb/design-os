import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Message, MessageAvatar, MessageContent, MessageGroup } from "@/components/ui/message";
import { Separator } from "@/components/ui/separator";

export default function Chat4() {
  return (
    <div className="px-6 py-10">
      <div className="mx-auto flex max-w-md flex-col gap-4">
        <div className="flex items-center gap-3">
          <Separator className="flex-1" />
          <span className="text-muted-foreground text-xs">Yesterday</span>
          <Separator className="flex-1" />
        </div>
        <MessageGroup>
          <Message data-variant="ghost">
            <MessageAvatar>
              <Avatar size="sm">
                <AvatarFallback>AG</AvatarFallback>
              </Avatar>
            </MessageAvatar>
            <MessageContent>Switched the registry export format to JSON Schema.</MessageContent>
          </Message>
          <Message align="end">
            <MessageContent>Good, that matches our other systems.</MessageContent>
          </Message>
        </MessageGroup>
        <div className="flex items-center gap-3">
          <Separator className="flex-1" />
          <span className="text-muted-foreground text-xs">Today</span>
          <Separator className="flex-1" />
        </div>
        <MessageGroup>
          <Message data-variant="ghost">
            <MessageAvatar>
              <Avatar size="sm">
                <AvatarFallback>AG</AvatarFallback>
              </Avatar>
            </MessageAvatar>
            <MessageContent>3 components regenerated after the radius change.</MessageContent>
          </Message>
        </MessageGroup>
      </div>
    </div>
  );
}
