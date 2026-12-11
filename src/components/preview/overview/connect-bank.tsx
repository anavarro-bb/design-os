import { CreditCard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";

/** The empty state shown before a payout method exists. */
export function ConnectBank() {
  return (
    <Card>
      <CardContent className="px-0">
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <CreditCard strokeWidth={1.75} />
            </EmptyMedia>
            <EmptyTitle>Connect Bank</EmptyTitle>
            <EmptyDescription>
              Link your payout method to receive monthly royalty distributions automatically.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button className="w-full">Set Up Payouts</Button>
          </EmptyContent>
        </Empty>
      </CardContent>
    </Card>
  );
}
