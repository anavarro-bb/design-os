import { FileText, ImageIcon, Loader2, TriangleAlert, X } from "lucide-react";
import {
  Attachment, AttachmentAction, AttachmentActions, AttachmentContent,
  AttachmentDescription, AttachmentGroup, AttachmentMedia, AttachmentTitle,
} from "@/components/ui/attachment";
import { VariantGrid, VariantRow } from "../variant-grid";

export default function AttachmentDemo() {
  return (
    <VariantGrid>
      <VariantRow title="Horizontal">
        <AttachmentGroup>
          <Attachment>
            <AttachmentMedia variant="icon">
              <FileText />
            </AttachmentMedia>
            <AttachmentContent>
              <AttachmentTitle>registry.json</AttachmentTitle>
              <AttachmentDescription>28 KB</AttachmentDescription>
            </AttachmentContent>
            <AttachmentActions>
              <AttachmentAction aria-label="Remove">
                <X />
              </AttachmentAction>
            </AttachmentActions>
          </Attachment>
        </AttachmentGroup>
      </VariantRow>
      <VariantRow title="Sizes">
        <Attachment size="sm">
          <AttachmentMedia variant="icon">
            <FileText />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>tokens.css</AttachmentTitle>
          </AttachmentContent>
        </Attachment>
        <Attachment size="xs">
          <AttachmentMedia variant="icon">
            <FileText />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>theme.ts</AttachmentTitle>
          </AttachmentContent>
        </Attachment>
      </VariantRow>
      <VariantRow title="Default size">
        <Attachment size="default">
          <AttachmentMedia variant="icon">
            <FileText />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>design-tokens.json</AttachmentTitle>
            <AttachmentDescription>4 KB</AttachmentDescription>
          </AttachmentContent>
        </Attachment>
      </VariantRow>
      <VariantRow title="States">
        <Attachment state="uploading">
          <AttachmentMedia variant="icon">
            <Loader2 className="animate-spin" />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>components.zip</AttachmentTitle>
            <AttachmentDescription>Uploading…</AttachmentDescription>
          </AttachmentContent>
        </Attachment>
        <Attachment state="error">
          <AttachmentMedia variant="icon">
            <TriangleAlert />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>legacy-theme.css</AttachmentTitle>
            <AttachmentDescription>Upload failed</AttachmentDescription>
          </AttachmentContent>
          <AttachmentActions>
            <AttachmentAction aria-label="Remove">
              <X />
            </AttachmentAction>
          </AttachmentActions>
        </Attachment>
      </VariantRow>
      <VariantRow title="Vertical">
        <Attachment orientation="vertical">
          <AttachmentMedia variant="icon">
            <ImageIcon />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>cover.png</AttachmentTitle>
            <AttachmentDescription>1.2 MB</AttachmentDescription>
          </AttachmentContent>
          <AttachmentActions>
            <AttachmentAction aria-label="Remove">
              <X />
            </AttachmentAction>
          </AttachmentActions>
        </Attachment>
      </VariantRow>
      <VariantRow title="In context">
        <div className="flex w-full max-w-md flex-col gap-2 rounded-lg border p-4">
          <span className="text-sm font-medium">Import registry files</span>
          <AttachmentGroup>
            <Attachment size="sm">
              <AttachmentMedia variant="icon">
                <FileText />
              </AttachmentMedia>
              <AttachmentContent>
                <AttachmentTitle>registry.json</AttachmentTitle>
                <AttachmentDescription>28 KB · done</AttachmentDescription>
              </AttachmentContent>
              <AttachmentActions>
                <AttachmentAction aria-label="Remove">
                  <X />
                </AttachmentAction>
              </AttachmentActions>
            </Attachment>
            <Attachment size="sm" state="uploading">
              <AttachmentMedia variant="icon">
                <Loader2 className="animate-spin" />
              </AttachmentMedia>
              <AttachmentContent>
                <AttachmentTitle>theme.ts</AttachmentTitle>
                <AttachmentDescription>Uploading…</AttachmentDescription>
              </AttachmentContent>
            </Attachment>
          </AttachmentGroup>
        </div>
      </VariantRow>
    </VariantGrid>
  );
}
