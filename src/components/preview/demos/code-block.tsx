import { Button } from "@/components/ui/button";
import {
  CodeBlock, CodeBlockActions, CodeBlockContent, CodeBlockCopyButton, CodeBlockFooter,
  CodeBlockHeader, CodeBlockLine, CodeBlockTitle,
} from "@/components/ui/code-block";
import { FileCode2, RefreshCw } from "lucide-react";
import { VariantGrid, VariantRow } from "../variant-grid";

const INSTALL_SNIPPET = `pnpm dlx shadcn@latest add \\
  https://manager.example.com/r/acme.json`;

export default function CodeBlockDemo() {
  return (
    <VariantGrid>
      <VariantRow title="With header">
        <CodeBlock className="w-full max-w-lg">
          <CodeBlockHeader>
            <CodeBlockTitle>
              <FileCode2 /> Install this registry
            </CodeBlockTitle>
            <CodeBlockActions>
              <CodeBlockCopyButton value={INSTALL_SNIPPET} />
            </CodeBlockActions>
          </CodeBlockHeader>
          <CodeBlockContent lineNumbers>{INSTALL_SNIPPET}</CodeBlockContent>
        </CodeBlock>
      </VariantRow>
      <VariantRow title="Default variant & size">
        <CodeBlock variant="default" size="default" className="w-64">
          <CodeBlockContent>{`pnpm add @acme/registry`}</CodeBlockContent>
        </CodeBlock>
      </VariantRow>
      <VariantRow title="Sizes">
        <CodeBlock size="sm" className="w-64">
          <CodeBlockContent>{`npm i @acme/tokens`}</CodeBlockContent>
        </CodeBlock>
        <CodeBlock className="w-64">
          <CodeBlockContent>{`npm i @acme/tokens`}</CodeBlockContent>
        </CodeBlock>
      </VariantRow>
      <VariantRow title="Line annotations">
        <CodeBlock className="w-full max-w-lg">
          <CodeBlockContent>
            <CodeBlockLine>{`  "radius": {`}</CodeBlockLine>
            <CodeBlockLine variant="removed">{`    "md": "0.375rem",`}</CodeBlockLine>
            <CodeBlockLine variant="added">{`    "md": "0.5rem",`}</CodeBlockLine>
            <CodeBlockLine variant="highlighted">{`    "lg": "0.75rem",`}</CodeBlockLine>
            <CodeBlockLine>{`  }`}</CodeBlockLine>
          </CodeBlockContent>
        </CodeBlock>
      </VariantRow>
      <VariantRow title="In context">
        <div className="flex w-full max-w-lg flex-col gap-2">
          <p className="text-sm font-medium">1 build warning</p>
          <CodeBlock variant="destructive">
            <CodeBlockContent>{`Error: token --primary resolves to the same value in light and dark`}</CodeBlockContent>
            <CodeBlockFooter className="justify-end">
              <Button size="sm" variant="outline">
                <RefreshCw /> Re-run token audit
              </Button>
            </CodeBlockFooter>
          </CodeBlock>
        </div>
      </VariantRow>
    </VariantGrid>
  );
}
