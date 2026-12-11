import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

/** A create form: one free-text field, two paired fields, then the actions. */
export function SetMilestone() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Set a new milestone</CardTitle>
        <CardDescription>
          Define your financial target and we&apos;ll help you pace your savings.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="milestone-name">Goal Name</Label>
          <Input id="milestone-name" placeholder="e.g. New Car, Home Downpayment" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-2">
            <Label htmlFor="milestone-amount">Target Amount</Label>
            <Input id="milestone-amount" defaultValue="$15,000" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="milestone-date">Target Date</Label>
            <Input id="milestone-date" defaultValue="Dec 2025" />
          </div>
        </div>
        <div className="space-y-2">
          <Button className="w-full">Create Goal</Button>
          <Button variant="outline" className="w-full">
            Cancel
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
