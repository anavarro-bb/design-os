import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Message, MessageAvatar, MessageContent, MessageFooter, MessageGroup, MessageHeader,
} from "@/components/ui/message";
import { VariantGrid, VariantRow } from "../variant-grid";

export default function MessageDemo() {
  return (
    <VariantGrid>
      <VariantRow title="Conversation">
        <MessageGroup className="w-full max-w-md">
          <Message>
            <MessageAvatar>
              <Avatar>
                <AvatarFallback>AG</AvatarFallback>
              </Avatar>
            </MessageAvatar>
            <MessageContent>
              <MessageHeader>Agent</MessageHeader>
              Your radius is 0.625rem across every size step.
              <MessageFooter>Just now</MessageFooter>
            </MessageContent>
          </Message>
          <Message align="end">
            <MessageContent>Make the pill radius fully round.</MessageContent>
          </Message>
        </MessageGroup>
      </VariantRow>
      <VariantRow title="Ghost (no bubble)">
        <MessageGroup className="w-full max-w-md">
          <Message data-variant="ghost">
            <MessageAvatar>
              <Avatar size="sm">
                <AvatarFallback>AG</AvatarFallback>
              </Avatar>
            </MessageAvatar>
            <MessageContent>
              Switched the base color to Zinc across both themes.
            </MessageContent>
          </Message>
        </MessageGroup>
      </VariantRow>
      <VariantRow title="In context">
        <MessageGroup className="w-full max-w-md rounded-lg border p-3">
          <Message>
            <MessageAvatar>
              <Avatar size="sm">
                <AvatarFallback>AG</AvatarFallback>
              </Avatar>
            </MessageAvatar>
            <MessageContent>
              <MessageHeader>Agent · registry.json</MessageHeader>
              Exported 32 light tokens and 32 dark tokens.
              <MessageFooter>09:41</MessageFooter>
            </MessageContent>
          </Message>
          <Message align="end">
            <MessageContent>
              Looks good, ship it.
              <MessageFooter>09:42</MessageFooter>
            </MessageContent>
          </Message>
        </MessageGroup>
      </VariantRow>
    </VariantGrid>
  );
}
