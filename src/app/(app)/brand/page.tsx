"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { EditorCanvas } from "@/components/editor/editor-canvas";
import { DocsPage, DocsSection, SpecCard } from "@/components/editor/docs-section";
import {
  ASSET_LABEL,
  useBrand,
  validateAsset,
  validateRegistryName,
  type AssetKind,
} from "@/lib/brand-assets";
import { useSystem } from "@/lib/system-store";

function Lockup({ name, mono }: { name: string; mono?: boolean }) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="bg-primary text-primary-foreground grid size-8 place-items-center rounded-md text-sm font-semibold">
        {name.slice(0, 2).toUpperCase()}
      </span>
      <span className={`text-lg font-semibold ${mono ? "font-mono" : ""}`}>{name}</span>
    </div>
  );
}

/** The brand files and what the registry publishes under, both editable. */
function BrandFiles() {
  const { brand, setAsset, setRegistryName, setKeywords } = useBrand();
  const [problem, setProblem] = useState<string | null>(null);

  const field =
    "bg-muted h-8 w-full rounded-md px-2 text-sm outline-none placeholder:text-muted-foreground";

  return (
    <div className="preview grid gap-4 p-6">
      <div className="grid gap-1.5">
        <label className="text-sm font-medium" htmlFor="registry-name">
          Registry name
        </label>
        <input
          id="registry-name"
          defaultValue={brand.registryName}
          key={brand.registryName}
          placeholder="Acme brand"
          onBlur={(event) => {
            const next = event.target.value;
            const message = validateRegistryName(next);
            setProblem(message);
            if (!message) setRegistryName(next.trim());
          }}
          className={field}
        />
        <p className="text-muted-foreground text-sm">
          What the exported registry publishes under.
        </p>
      </div>

      <div className="grid gap-1.5">
        <label className="text-sm font-medium" htmlFor="registry-keywords">
          Keywords
        </label>
        <input
          id="registry-keywords"
          defaultValue={brand.keywords.join(", ")}
          key={brand.keywords.join(",")}
          onBlur={(event) =>
            setKeywords(
              event.target.value
                .split(",")
                .map((keyword) => keyword.trim())
                .filter(Boolean),
            )
          }
          className={field}
        />
      </div>

      {brand.assets.map((asset) => (
        <div key={asset.kind} className="grid gap-1.5 border-t pt-4">
          <span className="text-sm font-medium">{ASSET_LABEL[asset.kind as AssetKind]}</span>
          <input
            aria-label={`${ASSET_LABEL[asset.kind]} file`}
            defaultValue={asset.file}
            key={`${asset.kind}-file-${asset.file}`}
            onBlur={(event) => setAsset(asset.kind, { file: event.target.value.trim() })}
            className={field}
          />
          <input
            aria-label={`${ASSET_LABEL[asset.kind]} dark file`}
            defaultValue={asset.darkFile}
            key={`${asset.kind}-dark-${asset.darkFile}`}
            placeholder="logo-dark.svg"
            onBlur={(event) => {
              const next = { ...asset, darkFile: event.target.value.trim() };
              const message = validateAsset(next, "darkFile");
              setProblem(message);
              if (!message) setAsset(asset.kind, { darkFile: next.darkFile });
            }}
            className={field}
          />
          <input
            aria-label={`${ASSET_LABEL[asset.kind]} height`}
            defaultValue={asset.height ?? ""}
            key={`${asset.kind}-height-${asset.height}`}
            onBlur={(event) => {
              const raw = event.target.value.trim();
              const height = raw ? Number.parseInt(raw, 10) : null;
              const next = { ...asset, height };
              const message = validateAsset(next, "height");
              setProblem(message);
              if (!message) setAsset(asset.kind, { height });
            }}
            className={field}
          />
        </div>
      ))}

      {problem && <p className="text-destructive text-sm">{problem}</p>}
    </div>
  );
}

export default function BrandPage() {
  const { system } = useSystem();

  return (
    <EditorCanvas>
  <DocsPage>
        <DocsSection
          title="Lockup"
          description="The full brand lockup, installed to public/logo.svg."
        >
          <SpecCard caption="logo.svg · lockup">
            <div className="preview grid w-full place-items-center p-10">
              <Lockup name={system.name} />
            </div>
          </SpecCard>
        </DocsSection>

        <DocsSection
          title="Mark"
          description="The square brand glyph, installed to public/logo-mark.svg."
        >
          <div className="grid gap-4 md:grid-cols-2">
            <SpecCard caption="logo-mark.svg · 32px">
              <div className="preview grid w-full place-items-center p-10">
                <span className="bg-primary text-primary-foreground grid size-8 place-items-center rounded-md text-sm font-semibold">
                  {system.name.slice(0, 2).toUpperCase()}
                </span>
              </div>
            </SpecCard>
            <SpecCard caption="logo-mark.svg · 64px">
              <div className="preview grid w-full place-items-center p-10">
                <span className="bg-primary text-primary-foreground grid size-16 place-items-center rounded-xl text-xl font-semibold">
                  {system.name.slice(0, 2).toUpperCase()}
                </span>
              </div>
            </SpecCard>
          </div>
        </DocsSection>

        <DocsSection
          title="Files"
          description="The files this system installs, and what the registry publishes under."
        >
          <SpecCard caption="public/ · brand files">
            <BrandFiles />
          </SpecCard>
        </DocsSection>

        <DocsSection
          title="In context"
          description="Where the lockup lands in the surfaces that carry it."
        >
          <SpecCard caption="App header · lockup">
            <div className="preview w-full p-6">
              <header className="bg-card flex items-center justify-between rounded-xl border px-4 py-3">
                <Lockup name={system.name} />
                <Button size="sm">Get code</Button>
              </header>
            </div>
          </SpecCard>
        </DocsSection>
      </DocsPage>
    </EditorCanvas>
  );
}
