"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { CUSTOM_COMPONENT_LIMIT, useCustomComponents } from "@/lib/custom-components";
import { COMPONENTS, titleize } from "@/lib/nav";

/** Creates a custom component on top of a registry component as its base. */
/** The mounted dialog's own setter, so the command palette can open it. One is
 *  mounted at a time, in the shell layout. */
let openDialog: ((open: boolean) => void) | null = null;

export function openCustomComponentDialog() {
  openDialog?.(true);
}

export function CustomComponentDialog() {
  const { items, add } = useCustomComponents();
  const router = useRouter();
  const [name, setName] = useState("");
  const [base, setBase] = useState<string>("button");
  const [open, setOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    openDialog = setOpen;
    return () => {
      if (openDialog === setOpen) openDialog = null;
    };
  }, []);

  const atLimit = items.length >= CUSTOM_COMPONENT_LIMIT;

  const create = () => {
    const result = add(name, base);
    if (!result.ok) {
      setError(result.reason === "limit" ? "Component limit reached" : `${result.message} Component not added`);
      return;
    }
    setError(null);
    setName("");
    setOpen(false);
    router.push(`/components/custom/${result.id}`);
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (!next) setError(null);
      }}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>New custom component</DialogTitle>
          <DialogDescription>
            It inherits this system&apos;s tokens, so it stays styled like the rest.
          </DialogDescription>
        </DialogHeader>
        {items.length === 0 && (
          <div className="rounded-[var(--app-radius-md)] bg-app-surface-sunken p-3 text-app-fg-muted">
            <p className="font-[var(--app-weight-strong)] text-app-fg">
              This system has no custom components yet.
            </p>
            <p>
              You can create a custom component with our AI Agent. Click the button and describe
              your component in the Agent tab.
            </p>
          </div>
        )}
        <div className="grid gap-4">
          <Field>
            <FieldLabel htmlFor="custom-name">Name</FieldLabel>
            <Input
              id="custom-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Colour picker"
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="custom-base">Base component</FieldLabel>
            <NativeSelect
              id="custom-base"
              value={base}
              onChange={(e) => setBase(e.target.value)}
            >
              {COMPONENTS.map((slug) => (
                <NativeSelectOption key={slug} value={slug}>
                  {titleize(slug)}
                </NativeSelectOption>
              ))}
            </NativeSelect>
            <FieldDescription>The preview starts from this component.</FieldDescription>
          </Field>
          {atLimit && <p className="text-app-danger-text">Component limit reached</p>}
          {error && (
            <p role="alert" className="text-app-danger-text">
              {error}
            </p>
          )}
        </div>
        <DialogFooter>
          <DialogClose render={<Button variant="outline">Cancel</Button>} />
          <Button onClick={create} disabled={atLimit}>
            Add new component
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
