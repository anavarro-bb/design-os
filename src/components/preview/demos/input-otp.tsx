"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "@/components/ui/input-otp";
import { VariantGrid, VariantRow } from "../variant-grid";

export default function InputOTPDemo() {
  const [code, setCode] = useState("42");

  return (
    <VariantGrid>
      <VariantRow title="Six digits, grouped">
        <InputOTP maxLength={6}>
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
            <InputOTPSlot index={2} />
          </InputOTPGroup>
          <InputOTPSeparator />
          <InputOTPGroup>
            <InputOTPSlot index={3} />
            <InputOTPSlot index={4} />
            <InputOTPSlot index={5} />
          </InputOTPGroup>
        </InputOTP>
      </VariantRow>
      <VariantRow title="Four digits">
        <InputOTP maxLength={4} defaultValue="7">
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
            <InputOTPSlot index={2} />
            <InputOTPSlot index={3} />
          </InputOTPGroup>
        </InputOTP>
      </VariantRow>
      <VariantRow title="States">
        <InputOTP maxLength={4} disabled defaultValue="12">
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
            <InputOTPSlot index={2} />
            <InputOTPSlot index={3} />
          </InputOTPGroup>
        </InputOTP>
        <InputOTP maxLength={4} defaultValue="99">
          <InputOTPGroup aria-invalid>
            <InputOTPSlot index={0} aria-invalid />
            <InputOTPSlot index={1} aria-invalid />
            <InputOTPSlot index={2} aria-invalid />
            <InputOTPSlot index={3} aria-invalid />
          </InputOTPGroup>
        </InputOTP>
      </VariantRow>
      <VariantRow title="In context">
        <div className="flex w-full max-w-sm flex-col items-start gap-3 rounded-xl border p-4">
          <div>
            <p className="text-sm font-medium">Verify this device</p>
            <p className="text-sm text-muted-foreground">Enter the code sent to jane@example.com.</p>
          </div>
          <InputOTP maxLength={6} value={code} onChange={setCode}>
            <InputOTPGroup>
              <InputOTPSlot index={0} />
              <InputOTPSlot index={1} />
              <InputOTPSlot index={2} />
              <InputOTPSlot index={3} />
              <InputOTPSlot index={4} />
              <InputOTPSlot index={5} />
            </InputOTPGroup>
          </InputOTP>
          <Button size="sm" disabled={code.length < 6}>
            Confirm
          </Button>
        </div>
      </VariantRow>
    </VariantGrid>
  );
}
