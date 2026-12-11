"use client";

import { useState } from "react";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { DEMOS } from "@/components/preview/registry";
import { consumeLastAction, useCustomComponent } from "@/lib/custom-components";
import { COMPONENTS, titleize } from "@/lib/nav";
import { CustomComponentPanel } from "@/components/shell/panels/custom-component-panel";

type SelectedElement = { tag: string; classes: string[] };

/** Renders inside the preview frame, so the component being edited is drawn in
 *  the system's own scope and its menus and dialogs open there too. */
export function CustomComponentView({ id }: { id: string }) {
  const cc = useCustomComponent(id);
  const { component, ready } = cc;

  const [status, setStatus] = useState<string | null>(() => consumeLastAction(id));
  const [name, setName] = useState(component?.name ?? "");
  const [selected, setSelected] = useState<SelectedElement | null>(null);
  const [pendingBase, setPendingBase] = useState<string | null>(null);

  if (!ready) return null;

  if (!component) {
    return (
      <p className="text-muted-foreground text-sm">
        This custom component is not in this browser&apos;s storage.
      </p>
    );
  }

  const Base = DEMOS[component.base];

  const commitRename = () => {
    const result = cc.rename(name);
    if (result.kind === "invalid") setStatus(result.message);
    else if (result.kind === "unchanged") setStatus("Component not changed");
    else setStatus("Renamed a component");
    setName(component.name);
  };

  const confirmRebuild = (nextBase: string) => {
    const result = cc.setBase(nextBase);
    setStatus(result.kind === "unchanged" ? "Component not changed" : "Rebuilt a component");
  };

  const confirmDelete = () => {
    setStatus("Deleted a component");
    cc.remove();
    // The chrome owns the address bar, not this frame.
    (window.top ?? window).location.assign("/components");
  };

  const onPreviewClick = (event: React.MouseEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement;
    setSelected({ tag: target.tagName.toLowerCase(), classes: Array.from(target.classList) });
  };

  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            onBlur={commitRename}
            onKeyDown={(event) => {
              if (event.key === "Enter") commitRename();
            }}
            aria-label="Component name"
            className="h-8 rounded-[var(--app-radius-md)] bg-app-surface-sunken px-2 text-lg font-medium text-app-fg outline-none"
          />
          <NativeSelect
            aria-label="Base component"
            value={component.base}
            onChange={(event) => setPendingBase(event.target.value)}
          >
            {COMPONENTS.map((slug) => (
              <NativeSelectOption key={slug} value={slug}>
                {titleize(slug)}
              </NativeSelectOption>
            ))}
          </NativeSelect>
          <AlertDialog open={pendingBase !== null} onOpenChange={(open) => !open && setPendingBase(null)}>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Rebuild on {pendingBase ? titleize(pendingBase) : ""}?</AlertDialogTitle>
                <AlertDialogDescription>
                  Its variants and size axis were built for {titleize(component.base)} and reset with the
                  new base. Files, states, layers and rules stay as they are.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel onClick={() => setPendingBase(null)}>Cancel</AlertDialogCancel>
                <AlertDialogAction
                  onClick={() => {
                    if (pendingBase) confirmRebuild(pendingBase);
                    setPendingBase(null);
                  }}
                >
                  Rebuild
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>

        <AlertDialog>
          <AlertDialogTrigger
            render={
              <button type="button" className="text-destructive text-sm hover:underline">
                Delete
              </button>
            }
          />
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete {component.name}?</AlertDialogTitle>
              <AlertDialogDescription>
                This removes it from this browser&apos;s storage. It cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={confirmDelete}>Delete</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>

      {status && <p className="mb-4 text-app-fg-muted">{status}</p>}

      <div onClick={onPreviewClick}>
        {Base ? (
          <Base />
        ) : (
          <p className="text-muted-foreground py-10 text-center text-sm">
            Custom components are not available in this editor.
          </p>
        )}
      </div>

      <div className="mt-8 border-t border-app-line-subtle">
        <CustomComponentPanel component={component} actions={cc} selectedElement={selected} />
      </div>
    </>
  );
}
