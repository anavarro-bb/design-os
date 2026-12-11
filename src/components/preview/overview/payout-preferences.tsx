"use client";

import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldDescription, FieldLabel, FieldTitle } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

const METHODS = [
  { value: "bank", title: "Bank Transfer", description: "SWIFT / IBAN" },
  { value: "paypal", title: "PayPal", description: "Instant Payout" },
];

/** Payout settings with radio cards for the receiving method and a disabled submit. */
export function PayoutPreferences() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Payout Preferences</CardTitle>
        <CardAction>
          <Button variant="ghost" size="icon" aria-label="Dismiss">
            <X size={16} strokeWidth={1.75} />
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent className="space-y-5">
        <p className="font-medium">Receiving Method</p>

        <Field>
          <FieldLabel htmlFor="holder-name">Account Holder Name</FieldLabel>
          <Input id="holder-name" defaultValue="Synthetic Horizons Music LLC" />
        </Field>

        <Field>
          <FieldTitle>Receiving Method</FieldTitle>
          <RadioGroup defaultValue="bank" className="grid-cols-2">
            {METHODS.map((m) => (
              <FieldLabel key={m.value} htmlFor={`method-${m.value}`}>
                <Field>
                  <div>
                    <RadioGroupItem value={m.value} id={`method-${m.value}`} />
                  </div>
                  <FieldTitle className="text-xs">{m.title}</FieldTitle>
                  <FieldDescription>{m.description}</FieldDescription>
                </Field>
              </FieldLabel>
            ))}
          </RadioGroup>
        </Field>

        <Field>
          <FieldLabel htmlFor="payout-iban">IBAN / Account Number</FieldLabel>
          <Input id="payout-iban" defaultValue="DE89 3704 0044 ...." />
        </Field>

        <Button className="w-full" disabled>
          Save Payout Settings
        </Button>
      </CardContent>
    </Card>
  );
}
