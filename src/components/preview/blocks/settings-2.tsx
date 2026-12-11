import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

export default function Settings2() {
  return (
    <div className="px-6 py-10">
      <Card className="mx-auto max-w-md">
        <CardHeader>
          <CardTitle>Danger zone</CardTitle>
          <CardDescription>These actions are destructive and cannot be undone.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Field>
            <FieldLabel htmlFor="settings2-slug">Workspace slug</FieldLabel>
            <Input id="settings2-slug" defaultValue="acme-systems" />
          </Field>
          <Separator />
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">Delete this workspace</p>
              <p className="text-muted-foreground text-xs">Removes every system, token and registry export.</p>
            </div>
            <Button variant="destructive" size="sm">Delete</Button>
          </div>
        </CardContent>
        <CardFooter className="justify-end">
          <Button variant="outline" size="sm">Export data first</Button>
        </CardFooter>
      </Card>
    </div>
  );
}
