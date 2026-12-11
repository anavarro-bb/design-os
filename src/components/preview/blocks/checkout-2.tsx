import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const STEPS = ["Shipping", "Payment", "Review"];

export default function Checkout2() {
  return (
    <div className="px-6 py-10">
      <Card className="mx-auto max-w-md">
        <CardHeader>
          <CardTitle>Checkout</CardTitle>
          <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
            {STEPS.map((step, i) => (
              <span key={step} className="flex items-center gap-1.5">
                <span
                  className={
                    i === 0
                      ? "grid size-5 place-items-center rounded-full bg-primary text-primary-foreground"
                      : "grid size-5 place-items-center rounded-full border border-border"
                  }
                >
                  {i === 0 ? <Check size={12} /> : i + 1}
                </span>
                {step}
                {i < STEPS.length - 1 && <span className="mx-1">—</span>}
              </span>
            ))}
          </div>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="shipping">
            <TabsList className="w-full">
              <TabsTrigger value="shipping">Shipping</TabsTrigger>
              <TabsTrigger value="payment">Payment</TabsTrigger>
              <TabsTrigger value="review">Review</TabsTrigger>
            </TabsList>
            <TabsContent value="shipping" className="pt-4">
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="checkout2-name">Full name</FieldLabel>
                  <Input id="checkout2-name" defaultValue="Priya Raman" />
                </Field>
                <Field>
                  <FieldLabel htmlFor="checkout2-address">Shipping address</FieldLabel>
                  <Input id="checkout2-address" defaultValue="88 Fenwick Road, Austin, TX" />
                </Field>
              </FieldGroup>
            </TabsContent>
            <TabsContent value="payment" className="pt-4">
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="checkout2-card">Card number</FieldLabel>
                  <Input id="checkout2-card" placeholder="4242 4242 4242 4242" />
                </Field>
              </FieldGroup>
            </TabsContent>
            <TabsContent value="review" className="pt-4 text-sm text-muted-foreground">
              Ridgeline Hiking Boots (×1), Merino Hiking Socks (×2) — ships to Austin, TX.
            </TabsContent>
          </Tabs>
        </CardContent>
        <CardFooter className="justify-end gap-2">
          <Button variant="outline">Back</Button>
          <Button>Continue to payment</Button>
        </CardFooter>
      </Card>
    </div>
  );
}
