"use client";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { EditorCanvas } from "@/components/editor/editor-canvas";
import { DocsPage, DocsSection, SpecCard } from "@/components/editor/docs-section";
import { RADIUS_STEPS, radiusPx, useSystem } from "@/lib/system-store";

/** The corner specimen: one rounded box tucked into the card, as the reference shows. */
function Corner({ radius }: { radius: string }) {
  return (
    <div className="flex h-24 w-full items-end justify-end pt-6 pl-6">
      <div
        className="h-full w-[62%] border-t border-l border-app-fg bg-app-surface"
        style={{ borderTopLeftRadius: radius }}
      />
    </div>
  );
}

export default function RadiusPage() {
  const { system } = useSystem();

  return (
    <EditorCanvas>
  <DocsPage>
        <DocsSection
          title="Base value"
          description="Base radius. Every --radius-* step derives from this."
        >
          <SpecCard caption={`radius · ${radiusPx(system.radius)}px`}>
            <Corner radius={`${system.radius}rem`} />
          </SpecCard>
        </DocsSection>

        <DocsSection
          title="Radius scale"
          description="Every step the base value derives, from the tightest corner to the roundest."
        >
          <div className="grid gap-4 md:grid-cols-2">
            {RADIUS_STEPS.map(({ token, factor }) => {
              const rem = +(system.radius * factor).toFixed(3);
              return (
                <SpecCard key={token} caption={`${token.replace("--", "")} · ${radiusPx(rem)}px`}>
                  <Corner radius={`${rem}rem`} />
                </SpecCard>
              );
            })}
          </div>
        </DocsSection>

        <DocsSection
          title="In context"
          description="The components the scale rounds, each footer naming the step its style reaches for."
        >
          <div className="grid gap-4 md:grid-cols-2">
            <SpecCard caption="Button · rounded-md">
              <div className="preview flex gap-2 p-6">
                <Button>Save changes</Button>
                <Button variant="outline">Cancel</Button>
              </div>
            </SpecCard>
            <SpecCard caption="Input · rounded-md">
              <div className="preview w-full p-6">
                <Input placeholder="Search projects" />
              </div>
            </SpecCard>
            <SpecCard caption="Badge · rounded-md">
              <div className="preview flex gap-2 p-6">
                <Badge>New</Badge>
                <Badge variant="secondary">Beta</Badge>
                <Badge variant="outline">Archived</Badge>
              </div>
            </SpecCard>
            <SpecCard caption="Checkbox · rounded-sm">
              <div className="preview flex items-center gap-2 p-6">
                <Checkbox id="radius-notify" defaultChecked />
                <Label htmlFor="radius-notify">Notify me</Label>
              </div>
            </SpecCard>
            <SpecCard caption="Switch · rounded-full">
              <div className="preview flex items-center gap-2 p-6">
                <Switch id="radius-deploy" defaultChecked />
                <Label htmlFor="radius-deploy">Auto-deploy</Label>
              </div>
            </SpecCard>
            <SpecCard caption="Avatar · rounded-full">
              <div className="preview flex items-center gap-2 p-6">
                <Avatar>
                  <AvatarFallback>SC</AvatarFallback>
                </Avatar>
                <Avatar>
                  <AvatarFallback>MW</AvatarFallback>
                </Avatar>
              </div>
            </SpecCard>
          </div>
        </DocsSection>
      </DocsPage>
    </EditorCanvas>
  );
}
