import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";

const METHODS = [
  { value: "standard", label: "Standard", desc: "5-7 business days", price: "$4.50" },
  { value: "express", label: "Express", desc: "2-3 business days", price: "$12.00" },
  { value: "overnight", label: "Overnight", desc: "Next business day", price: "$28.00" },
];

export default function OrderSummarySection6() {
  return (
    <div className="px-6 py-10">
      <Card className="mx-auto max-w-sm">
        <CardHeader>
          <CardTitle>Shipping method</CardTitle>
        </CardHeader>
        <CardContent>
          <RadioGroup defaultValue="express">
            <FieldGroup>
              {METHODS.map((m) => (
                <FieldLabel key={m.value} htmlFor={`os6-${m.value}`}>
                  <Field orientation="horizontal">
                    <RadioGroupItem value={m.value} id={`os6-${m.value}`} />
                    <div className="flex-1">
                      <p className="text-sm font-medium">{m.label}</p>
                      <FieldDescription>{m.desc}</FieldDescription>
                    </div>
                    <span className="text-sm">{m.price}</span>
                  </Field>
                </FieldLabel>
              ))}
            </FieldGroup>
          </RadioGroup>
          <Separator className="my-4" />
          <div className="flex items-center justify-between text-base font-semibold">
            <span>Total</span>
            <span>$124.00</span>
          </div>
        </CardContent>
        <CardFooter>
          <Button className="w-full">Continue</Button>
        </CardFooter>
      </Card>
    </div>
  );
}
