"use client";

import { Button } from "@/components/ui/button";
import { Toaster, toast } from "@/components/ui/toast";
import { VariantGrid, VariantRow } from "../variant-grid";

export default function ToastDemo() {
  return (
    <VariantGrid>
      <VariantRow title="Default">
        <Button
          variant="outline"
          onClick={() =>
            toast.add({
              title: "Registry exported",
              description: "acme.json copied to clipboard.",
            })
          }
        >
          Show toast
        </Button>
        <Toaster />
      </VariantRow>
      <VariantRow title="Types">
        <Button
          variant="outline"
          onClick={() => toast.add({ title: "Export complete", type: "success" })}
        >
          Success
        </Button>
        <Button
          variant="outline"
          onClick={() => toast.add({ title: "New base color applied", type: "info" })}
        >
          Info
        </Button>
        <Button
          variant="outline"
          onClick={() => toast.add({ title: "Unsaved changes", type: "warning" })}
        >
          Warning
        </Button>
        <Button
          variant="outline"
          onClick={() => toast.add({ title: "Token conflict", type: "error" })}
        >
          Error
        </Button>
        <Toaster />
      </VariantRow>
      <VariantRow title="With action">
        <Button
          variant="outline"
          onClick={() =>
            toast.add({
              title: "Component removed",
              description: "Button was removed from the registry.",
              actionProps: { children: "Undo" },
            })
          }
        >
          Show with action
        </Button>
        <Toaster />
      </VariantRow>
    </VariantGrid>
  );
}
