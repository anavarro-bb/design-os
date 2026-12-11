import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle,
} from "@/components/ui/card";
import { VariantGrid, VariantRow } from "../variant-grid";

export default function CardDemo() {
  return (
    <VariantGrid>
      <VariantRow title="Default">
        <Card className="w-[360px]">
          <CardHeader>
            <CardTitle>Payout threshold</CardTitle>
            <CardDescription>Set the minimum balance before a payout triggers.</CardDescription>
            <CardAction>
              <Button variant="ghost" size="sm">Edit</Button>
            </CardAction>
          </CardHeader>
          <CardContent>Current threshold is $2,500.00.</CardContent>
          <CardFooter>
            <Button>Save threshold</Button>
          </CardFooter>
        </Card>
      </VariantRow>
      <VariantRow title="Compact">
        <Card size="sm" className="w-[280px]">
          <CardHeader>
            <CardTitle>Registry sync</CardTitle>
            <CardAction>
              <Badge variant="secondary">Live</Badge>
            </CardAction>
          </CardHeader>
          <CardContent className="text-muted-foreground">Last synced 4 minutes ago.</CardContent>
        </Card>
      </VariantRow>
      <VariantRow title="Content only">
        <Card className="w-[280px]">
          <CardContent>
            32 components published across 3 themes.
          </CardContent>
        </Card>
      </VariantRow>
      <VariantRow title="In context">
        <div className="grid w-full max-w-lg grid-cols-2 gap-3">
          <Card size="sm">
            <CardHeader>
              <CardDescription>Active tokens</CardDescription>
              <CardTitle>128</CardTitle>
            </CardHeader>
          </Card>
          <Card size="sm">
            <CardHeader>
              <CardDescription>Published styles</CardDescription>
              <CardTitle>6</CardTitle>
            </CardHeader>
          </Card>
        </div>
      </VariantRow>
    </VariantGrid>
  );
}
