import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Message, MessageAvatar, MessageContent, MessageFooter, MessageGroup, MessageHeader } from "@/components/ui/message";

const THREAD = [
  { initials: "MR", name: "Marta", text: "Should the destructive badge use 10% or 20% opacity background?", time: "10:02" },
  { initials: "DS", name: "Design agent", text: "10% in light mode, 20% in dark — matches the existing alert variant.", time: "10:03" },
  { initials: "JD", name: "Joaquín", text: "Agreed, let's keep it consistent with alerts.", time: "10:05" },
];

export default function Chat8() {
  return (
    <div className="px-6 py-10">
      <MessageGroup className="mx-auto max-w-md">
        {THREAD.map((turn) => (
          <Message key={turn.time}>
            <MessageAvatar>
              <Avatar size="sm">
                <AvatarFallback>{turn.initials}</AvatarFallback>
              </Avatar>
            </MessageAvatar>
            <MessageContent>
              <MessageHeader>{turn.name}</MessageHeader>
              {turn.text}
              <MessageFooter>{turn.time}</MessageFooter>
            </MessageContent>
          </Message>
        ))}
      </MessageGroup>
    </div>
  );
}
