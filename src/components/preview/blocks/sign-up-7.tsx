import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";

const PLANS = [
  { value: "free", label: "Free", desc: "1 editor, community support" },
  { value: "pro", label: "Pro — $49/mo", desc: "Up to 10 editors, priority support" },
];

export default function SignUp7() {
  return (
    <div className="grid place-items-center px-6 py-14">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>Choose your plan</CardTitle>
          <CardDescription>You can change this any time in billing.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <RadioGroup defaultValue="pro">
            <FieldGroup>
              {PLANS.map((p) => (
                <Field key={p.value} orientation="horizontal">
                  <RadioGroupItem value={p.value} id={`signup7-${p.value}`} />
                  <FieldLabel htmlFor={`signup7-${p.value}`} className="flex-col items-start gap-0.5">
                    {p.label}
                    <span className="text-muted-foreground text-xs font-normal">{p.desc}</span>
                  </FieldLabel>
                </Field>
              ))}
            </FieldGroup>
          </RadioGroup>
          <Button className="w-full">
            <Check size={14} strokeWidth={1.75} />
            Create workspace
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
