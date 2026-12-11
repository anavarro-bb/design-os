import { Button } from "@/components/ui/button";
import { Alert, AlertAction, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { FieldSeparator, FieldTitle } from "@/components/ui/field";
import { TriangleAlert } from "lucide-react";

export default function Settings4() {
  return (
    <div className="px-6 py-10">
      <div className="mx-auto max-w-lg">
        <FieldTitle className="text-base">Danger zone</FieldTitle>
        <p className="text-muted-foreground mt-1 text-sm">These actions are permanent and cannot be undone.</p>
        <FieldSeparator className="mt-5" />
        <div className="mt-5 space-y-3">
          <Alert variant="destructive">
            <TriangleAlert />
            <AlertTitle>Transfer ownership</AlertTitle>
            <AlertDescription>Hand this workspace off to another admin.</AlertDescription>
            <AlertAction>
              <Button variant="outline" size="sm">Transfer</Button>
            </AlertAction>
          </Alert>
          <Alert variant="destructive">
            <TriangleAlert />
            <AlertTitle>Delete this workspace</AlertTitle>
            <AlertDescription>All tokens, components and blocks will be permanently removed.</AlertDescription>
            <AlertAction>
              <Button variant="destructive" size="sm">Delete</Button>
            </AlertAction>
          </Alert>
        </div>
      </div>
    </div>
  );
}
