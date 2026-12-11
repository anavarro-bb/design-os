import { Circle } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Message, MessageAvatar, MessageContent, MessageFooter, MessageGroup, MessageHeader,
} from "@/components/ui/message";

export default function Chat1() {
  return (
    <div className="px-6 py-10">
      <div className="mx-auto max-w-md overflow-hidden rounded-xl border">
        <div className="flex items-center gap-2 border-b px-4 py-3">
          <Avatar size="sm">
            <AvatarFallback>DS</AvatarFallback>
          </Avatar>
          <div>
            <p className="text-sm font-medium">Design agent</p>
            <p className="text-muted-foreground flex items-center gap-1 text-xs">
              <Circle size={6} className="fill-primary text-primary" />
              Online
            </p>
          </div>
        </div>
        <MessageGroup className="p-4">
          <Message>
            <MessageAvatar>
              <Avatar size="sm">
                <AvatarFallback>DS</AvatarFallback>
              </Avatar>
            </MessageAvatar>
            <MessageContent>
              <MessageHeader>Design agent</MessageHeader>
              Your base color is Neutral and the radius is 0.625rem. Want me to generate the dark theme next?
              <MessageFooter>09:41</MessageFooter>
            </MessageContent>
          </Message>
          <Message align="end">
            <MessageContent>
              Yes, and keep the same accent hue.
              <MessageFooter>09:42</MessageFooter>
            </MessageContent>
          </Message>
        </MessageGroup>
      </div>
    </div>
  );
}
