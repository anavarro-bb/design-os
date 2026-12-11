import { Bell, CreditCard, Lock, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

const NAV = [
  { label: "Profile", icon: User, active: true },
  { label: "Notifications", icon: Bell },
  { label: "Security", icon: Lock },
  { label: "Billing", icon: CreditCard },
];

export default function View7() {
  return (
    <div className="grid min-h-[20rem] grid-cols-[12rem_1fr]">
      <nav className="space-y-0.5 border-r p-3">
        {NAV.map((n) => (
          <div
            key={n.label}
            className={`flex items-center gap-2 rounded-md px-2 py-1.5 text-sm ${n.active ? "bg-muted font-medium" : "text-muted-foreground"}`}
          >
            <n.icon size={14} strokeWidth={1.75} />
            {n.label}
          </div>
        ))}
      </nav>
      <div className="p-6">
        <h2 className="text-lg font-semibold tracking-tight">Profile</h2>
        <Separator className="my-4" />
        <FieldGroup className="max-w-sm">
          <Field>
            <FieldLabel htmlFor="view7-name">Full name</FieldLabel>
            <Input id="view7-name" defaultValue="Iris Novak" />
          </Field>
          <Field>
            <FieldLabel htmlFor="view7-email">Email</FieldLabel>
            <Input id="view7-email" type="email" defaultValue="iris@nova.systems" />
          </Field>
        </FieldGroup>
        <Button size="sm" className="mt-4">Save changes</Button>
      </div>
    </div>
  );
}
