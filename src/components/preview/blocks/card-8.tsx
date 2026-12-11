import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export default function Card8() {
  return (
    <div className="px-6 py-10">
      <Card className="mx-auto max-w-xs">
        <CardHeader>
          <CardTitle>Invite teammate</CardTitle>
        </CardHeader>
        <CardContent>
          <Field>
            <FieldLabel htmlFor="card8-email">Email</FieldLabel>
            <Input id="card8-email" type="email" placeholder="teammate@acme.com" />
          </Field>
        </CardContent>
        <CardFooter className="justify-end">
          <Button size="sm">Send invite</Button>
        </CardFooter>
      </Card>
    </div>
  );
}
