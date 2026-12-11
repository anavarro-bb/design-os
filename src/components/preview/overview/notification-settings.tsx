import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldContent, FieldDescription, FieldGroup, FieldTitle } from "@/components/ui/field";
import { Switch } from "@/components/ui/switch";

const ROWS = [
  {
    id: "payout-alerts",
    title: "Payout Alerts",
    description: "Get notified the moment a scheduled payout lands.",
    defaultChecked: true,
  },
  {
    id: "weekly-digest",
    title: "Weekly Digest",
    description: "A Monday summary of balances, invoices and savings progress.",
    defaultChecked: true,
  },
  {
    id: "overdue-warnings",
    title: "Overdue Warnings",
    description: "Alert me when a client invoice passes its due date.",
    defaultChecked: false,
  },
];

export function NotificationSettings() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Notifications</CardTitle>
        <CardDescription>Choose what this account alerts you about.</CardDescription>
      </CardHeader>
      <CardContent>
        <FieldGroup>
          {ROWS.map((row) => (
            <Field key={row.id} orientation="horizontal">
              <FieldContent>
                <FieldTitle>{row.title}</FieldTitle>
                <FieldDescription>{row.description}</FieldDescription>
              </FieldContent>
              <Switch id={row.id} defaultChecked={row.defaultChecked} />
            </Field>
          ))}
        </FieldGroup>
      </CardContent>
    </Card>
  );
}
