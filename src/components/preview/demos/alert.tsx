import { CircleAlert, Info, Rocket } from "lucide-react";
import { Alert, AlertAction, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { VariantGrid, VariantRow } from "../variant-grid";

export default function AlertDemo() {
  return (
    <VariantGrid>
      <VariantRow title="Default">
        <Alert>
          <Info />
          <AlertTitle>Heads up</AlertTitle>
          <AlertDescription>Your registry export is ready to download.</AlertDescription>
        </Alert>
      </VariantRow>
      <VariantRow title="Destructive">
        <Alert variant="destructive">
          <CircleAlert />
          <AlertTitle>Token conflict</AlertTitle>
          <AlertDescription>Two dark tokens resolve to the same value.</AlertDescription>
        </Alert>
      </VariantRow>
      <VariantRow title="With action">
        <Alert className="w-full max-w-md">
          <Rocket />
          <AlertTitle>New registry version</AlertTitle>
          <AlertDescription>v2.4.0 adds the Attachment and Item components.</AlertDescription>
          <AlertAction>
            <Button size="sm" variant="outline">
              Update
            </Button>
          </AlertAction>
        </Alert>
      </VariantRow>
      <VariantRow title="In context">
        <div className="flex w-full max-w-md flex-col gap-3 rounded-lg border p-4">
          <div className="text-sm font-medium">Publish &ldquo;Acme&rdquo; system</div>
          <Alert variant="destructive">
            <CircleAlert />
            <AlertTitle>Unresolved overrides</AlertTitle>
            <AlertDescription>Fix 2 conflicting dark-mode tokens before publishing.</AlertDescription>
          </Alert>
          <div className="flex justify-end gap-2">
            <Button size="sm" variant="ghost">
              Review
            </Button>
            <Button size="sm" disabled>
              Publish
            </Button>
          </div>
        </div>
      </VariantRow>
    </VariantGrid>
  );
}
