import { CircleAlert, ChevronRight, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Item, ItemActions, ItemContent, ItemDescription, ItemMedia, ItemTitle } from "@/components/ui/item";
import { Separator } from "@/components/ui/separator";

/** Credentials form paired with a destructive-action row below the separator. */
export function AccountAccess() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Account Access</CardTitle>
        <CardDescription>Update your credentials or re-authenticate.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        <Field>
          <FieldLabel htmlFor="access-email">Email Address</FieldLabel>
          <Input id="access-email" type="email" defaultValue="artist@studio.inc" />
        </Field>

        <Field>
          <div className="flex items-center justify-between gap-2">
            <FieldLabel htmlFor="access-password">Current Password</FieldLabel>
            <span className="text-muted-foreground text-xs">FORGOT?</span>
          </div>
          <Input id="access-password" type="password" defaultValue="••••••••" />
        </Field>

        <Button className="w-full">
          <Lock size={16} strokeWidth={1.75} />
          Update Security
        </Button>

        <Separator />

        <Item className="px-0">
          <ItemMedia variant="icon">
            <CircleAlert strokeWidth={1.75} />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Danger Zone</ItemTitle>
            <ItemDescription>Archive account and remove catalog</ItemDescription>
          </ItemContent>
          <ItemActions>
            <ChevronRight size={16} strokeWidth={1.75} className="text-muted-foreground" />
          </ItemActions>
        </Item>
      </CardContent>
    </Card>
  );
}
