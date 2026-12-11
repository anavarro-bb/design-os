import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";

export default function SignIn4() {
  return (
    <div className="grid place-items-center px-6 py-14">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>Verify it&apos;s you</CardTitle>
          <CardDescription>Enter the 6-digit code sent to you@company.com.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <InputOTP maxLength={6} containerClassName="justify-center">
            <InputOTPGroup>
              <InputOTPSlot index={0} />
              <InputOTPSlot index={1} />
              <InputOTPSlot index={2} />
              <InputOTPSlot index={3} />
              <InputOTPSlot index={4} />
              <InputOTPSlot index={5} />
            </InputOTPGroup>
          </InputOTP>
          <Button className="w-full">Verify code</Button>
          <p className="text-muted-foreground text-center text-sm">Didn&apos;t get it? Resend code.</p>
        </CardContent>
      </Card>
    </div>
  );
}
