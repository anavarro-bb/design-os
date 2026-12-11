import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";

export default function Settings5() {
  return (
    <div className="px-6 py-10">
      <Card className="mx-auto max-w-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            Pro plan
            <Badge variant="secondary">Active</Badge>
          </CardTitle>
          <CardDescription>Renews on the 1st. $49/month for up to 3 editors.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Component installs</span>
              <span className="font-medium">640 / 1,000</span>
            </div>
            <Progress value={64} className="mt-2" />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div className="text-sm">
              <p className="font-medium">Payment method</p>
              <p className="text-muted-foreground">Visa ending in 4242</p>
            </div>
            <Button variant="outline" size="sm">Update</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
