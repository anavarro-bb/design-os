import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

const ITEMS = [
  { name: "Aether Desk Lamp", qty: 1, price: "$89.00" },
  { name: "Walnut Cable Tray", qty: 2, price: "$58.00" },
];

export default function Checkout1() {
  return (
    <div className="px-6 py-10">
      <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-[1.3fr_1fr]">
        <Card>
          <CardHeader>
            <CardTitle>Contact &amp; shipping</CardTitle>
          </CardHeader>
          <CardContent>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="checkout1-email">Email</FieldLabel>
                <Input id="checkout1-email" type="email" placeholder="jamie@studio.com" defaultValue="jamie@studio.com" />
              </Field>
              <div className="grid grid-cols-2 gap-4">
                <Field>
                  <FieldLabel htmlFor="checkout1-first">First name</FieldLabel>
                  <Input id="checkout1-first" defaultValue="Jamie" />
                </Field>
                <Field>
                  <FieldLabel htmlFor="checkout1-last">Last name</FieldLabel>
                  <Input id="checkout1-last" defaultValue="Ortiz" />
                </Field>
              </div>
              <Field>
                <FieldLabel htmlFor="checkout1-address">Address</FieldLabel>
                <Input id="checkout1-address" defaultValue="221 Birchwood Ave" />
              </Field>
              <div className="grid grid-cols-2 gap-4">
                <Field>
                  <FieldLabel htmlFor="checkout1-card">Card number</FieldLabel>
                  <Input id="checkout1-card" placeholder="4242 4242 4242 4242" />
                </Field>
                <Field>
                  <FieldLabel htmlFor="checkout1-exp">Expiry</FieldLabel>
                  <Input id="checkout1-exp" placeholder="MM / YY" />
                </Field>
              </div>
            </FieldGroup>
          </CardContent>
          <CardFooter>
            <Button className="w-full">Pay $205.00</Button>
          </CardFooter>
        </Card>

        <Card size="sm">
          <CardHeader>
            <CardTitle>Order summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {ITEMS.map((item) => (
              <div key={item.name} className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">
                  {item.qty}× {item.name}
                </span>
                <span>{item.price}</span>
              </div>
            ))}
            <Separator />
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Shipping</span>
              <span>$0.00</span>
            </div>
            <div className="flex items-center justify-between text-sm font-medium">
              <span>Total</span>
              <span>$205.00</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
