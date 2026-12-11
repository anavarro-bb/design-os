import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";

/** The system in use: one surface that exercises the tokens a page edits. */
export function SystemPreview() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            Payout settings
            <Badge variant="secondary">Draft</Badge>
          </CardTitle>
          <CardDescription>Everything this system styles, on one surface.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          <Field>
            <FieldLabel htmlFor="sp-name">Account name</FieldLabel>
            <Input id="sp-name" defaultValue="Acme Inc" />
          </Field>
          <Field>
            <FieldLabel htmlFor="sp-notes">Notes</FieldLabel>
            <Textarea id="sp-notes" placeholder="Anything the reviewer should know" />
          </Field>
          <div className="space-y-2">
            <Label>Threshold</Label>
            <Slider defaultValue={[42]} max={100} />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <Label className="flex items-center gap-2">
              <Checkbox defaultChecked />
              Email receipts
            </Label>
            <Switch defaultChecked />
          </div>
        </CardContent>
        <CardFooter className="gap-2">
          <Button>Save changes</Button>
          <Button variant="outline">Cancel</Button>
        </CardFooter>
      </Card>

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Progress</CardTitle>
            <CardDescription>Elevation, radius and spacing in one card.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Progress value={38} />
            <Progress value={76} />
            <div className="flex flex-wrap gap-2">
              <Badge>Default</Badge>
              <Badge variant="secondary">Secondary</Badge>
              <Badge variant="destructive">Destructive</Badge>
              <Badge variant="outline">Outline</Badge>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="tokens">
          <TabsList>
            <TabsTrigger value="tokens">Tokens</TabsTrigger>
            <TabsTrigger value="components">Components</TabsTrigger>
          </TabsList>
          <TabsContent value="tokens" className="text-muted-foreground pt-3 text-sm">
            Every value on this surface comes from the system you are editing.
          </TabsContent>
          <TabsContent value="components" className="text-muted-foreground pt-3 text-sm">
            The registry components, unmodified.
          </TabsContent>
        </Tabs>

        <div className="flex flex-wrap gap-2">
          <Button size="sm">Small</Button>
          <Button>Default</Button>
          <Button size="lg">Large</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="link">Link</Button>
        </div>
      </div>
    </div>
  );
}
