import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";

export default function ContactSection9() {
  return (
    <div className="grid place-items-center px-6 py-14">
      <div className="w-full max-w-lg">
        <h2 className="text-2xl font-semibold tracking-tight">Contact us</h2>
        <Tabs defaultValue="sales" className="mt-6">
          <TabsList>
            <TabsTrigger value="sales">Sales</TabsTrigger>
            <TabsTrigger value="support">Support</TabsTrigger>
          </TabsList>
          <TabsContent value="sales">
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="cs9-company">Company</FieldLabel>
                <Input id="cs9-company" placeholder="Acme Systems" />
              </Field>
              <Field>
                <FieldLabel htmlFor="cs9-message">What are you looking for?</FieldLabel>
                <Textarea id="cs9-message" rows={3} />
              </Field>
              <Button className="w-full">Talk to sales</Button>
            </FieldGroup>
          </TabsContent>
          <TabsContent value="support">
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="cs9-order">Order or account ID</FieldLabel>
                <Input id="cs9-order" placeholder="#A-10492" />
              </Field>
              <Field>
                <FieldLabel htmlFor="cs9-issue">Describe the issue</FieldLabel>
                <Textarea id="cs9-issue" rows={3} />
              </Field>
              <Button className="w-full" variant="outline">Open a ticket</Button>
            </FieldGroup>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
