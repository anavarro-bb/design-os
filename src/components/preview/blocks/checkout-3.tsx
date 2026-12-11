import { Landmark, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

const METHODS = [
  { value: "card", label: "Credit or debit card", desc: "Visa, Mastercard, Amex", icon: Wallet },
  { value: "bank", label: "Bank transfer", desc: "2-3 business days", icon: Landmark },
];

export default function Checkout3() {
  return (
    <div className="px-6 py-10">
      <Card className="mx-auto max-w-md">
        <CardHeader>
          <CardTitle>Payment method</CardTitle>
        </CardHeader>
        <CardContent>
          <RadioGroup defaultValue="card">
            <FieldGroup>
              {METHODS.map((m) => (
                <FieldLabel key={m.value} htmlFor={`checkout3-${m.value}`}>
                  <Field orientation="horizontal">
                    <RadioGroupItem value={m.value} id={`checkout3-${m.value}`} />
                    <m.icon size={16} className="text-muted-foreground" />
                    <div>
                      <p className="text-sm font-medium">{m.label}</p>
                      <FieldDescription>{m.desc}</FieldDescription>
                    </div>
                  </Field>
                </FieldLabel>
              ))}
            </FieldGroup>
          </RadioGroup>
          <FieldGroup className="mt-4">
            <div className="grid grid-cols-2 gap-4">
              <Field>
                <FieldLabel htmlFor="checkout3-card">Card number</FieldLabel>
                <Input id="checkout3-card" placeholder="4242 4242 4242 4242" />
              </Field>
              <Field>
                <FieldLabel htmlFor="checkout3-cvc">CVC</FieldLabel>
                <Input id="checkout3-cvc" placeholder="123" />
              </Field>
            </div>
          </FieldGroup>
        </CardContent>
        <CardFooter className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Order total</span>
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium">$142.50</span>
            <Button>Pay now</Button>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
