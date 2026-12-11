import { ArrowUp, FileJson, ImageIcon, X } from "lucide-react";
import { Attachment, AttachmentActions, AttachmentAction, AttachmentContent, AttachmentDescription, AttachmentGroup, AttachmentMedia, AttachmentTitle } from "@/components/ui/attachment";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/components/ui/input-group";

export default function Composer2() {
  return (
    <div className="px-6 py-10">
      <div className="mx-auto flex max-w-lg flex-col gap-2 rounded-xl border p-3">
        <AttachmentGroup>
          <Attachment size="sm">
            <AttachmentMedia variant="icon">
              <FileJson />
            </AttachmentMedia>
            <AttachmentContent>
              <AttachmentTitle>tokens.json</AttachmentTitle>
              <AttachmentDescription>14 KB</AttachmentDescription>
            </AttachmentContent>
            <AttachmentActions>
              <AttachmentAction aria-label="Remove">
                <X />
              </AttachmentAction>
            </AttachmentActions>
          </Attachment>
          <Attachment size="sm">
            <AttachmentMedia variant="icon">
              <ImageIcon />
            </AttachmentMedia>
            <AttachmentContent>
              <AttachmentTitle>theme-preview.png</AttachmentTitle>
            </AttachmentContent>
            <AttachmentActions>
              <AttachmentAction aria-label="Remove">
                <X />
              </AttachmentAction>
            </AttachmentActions>
          </Attachment>
        </AttachmentGroup>
        <InputGroup>
          <InputGroupInput placeholder="Describe what should change..." />
          <InputGroupAddon align="inline-end">
            <InputGroupButton size="icon-xs" aria-label="Send">
              <ArrowUp />
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      </div>
    </div>
  );
}
