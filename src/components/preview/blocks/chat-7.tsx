import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Message, MessageAvatar, MessageContent, MessageHeader } from "@/components/ui/message";

export default function Chat7() {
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
          <span>
            Applying the new accent color across Button, Badge and Switch
            <span className="ml-1 inline-flex gap-0.5 align-middle">
              <span className="bg-muted-foreground/60 size-1 animate-bounce rounded-full [animation-delay:-0.3s]" />
              <span className="bg-muted-foreground/60 size-1 animate-bounce rounded-full [animation-delay:-0.15s]" />
              <span className="bg-muted-foreground/60 size-1 animate-bounce rounded-full" />
            </span>
          </span>
        </MessageContent>
      </Message>
    </div>
  );
}
