import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export default function SignUp3() {
  return (
    <div className="grid min-h-[22rem] md:grid-cols-2">
      <div className="grid place-items-center p-8">
        <Card className="w-full max-w-sm border-0 shadow-none ring-0">
          <CardContent className="space-y-4 px-0">
            <div>
              <h1 className="text-xl font-semibold tracking-tight">Create your account</h1>
              <p className="text-muted-foreground mt-1 text-sm">No credit card required.</p>
            </div>
            <Field>
              <FieldLabel htmlFor="signup3-name">Full name</FieldLabel>
              <Input id="signup3-name" placeholder="Jordan Ellis" />
            </Field>
            <Field>
              <FieldLabel htmlFor="signup3-email">Work email</FieldLabel>
              <Input id="signup3-email" type="email" placeholder="jordan@company.com" />
            </Field>
            <Button className="w-full">Create account</Button>
          </CardContent>
        </Card>
      </div>
      <div className="bg-muted hidden flex-col justify-between p-8 md:flex">
        <div className="bg-primary text-primary-foreground grid size-7 place-items-center rounded-md text-sm font-semibold">
          A
        </div>
        <div className="grid grid-cols-3 gap-2">
          {["--primary", "--secondary", "--muted", "--accent", "--border", "--ring"].map((t) => (
            <div key={t} className="bg-background h-10 rounded-md border" />
          ))}
        </div>
      </div>
    </div>
  );
}
