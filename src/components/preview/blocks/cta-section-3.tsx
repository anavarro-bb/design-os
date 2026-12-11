import { ArrowRight, Mail } from "lucide-react";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";

export default function CtaSection3() {
  return (
    <div className="px-6 py-16 text-center">
      <h2 className="mx-auto max-w-lg text-3xl font-semibold tracking-tight text-balance">
        Get notified when the registry CLI ships
      </h2>
      <p className="text-muted-foreground mx-auto mt-3 max-w-md text-pretty">
        One email, a few weeks before launch. No spam, unsubscribe anytime.
      </p>
      <InputGroup className="mx-auto mt-6 h-10 max-w-sm">
        <InputGroupAddon>
          <Mail size={16} strokeWidth={2} />
        </InputGroupAddon>
        <InputGroupInput placeholder="you@company.com" type="email" />
        <InputGroupAddon align="inline-end">
          <InputGroupButton size="sm">
            Notify me
            <ArrowRight size={14} strokeWidth={2} />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </div>
  );
}
