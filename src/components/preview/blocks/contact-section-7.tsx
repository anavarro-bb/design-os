import { ArrowRight } from "lucide-react";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/components/ui/input-group";

export default function ContactSection7() {
  return (
    <div className="bg-background px-6 py-14">
      <div className="mx-auto max-w-md text-center">
        <h2 className="text-2xl font-semibold tracking-tight">Ask us anything</h2>
        <p className="text-muted-foreground mt-2 text-sm">Leave your email and we&apos;ll follow up personally.</p>
        <InputGroup className="mt-6">
          <InputGroupInput placeholder="you@example.com" type="email" />
          <InputGroupAddon align="inline-end">
            <InputGroupButton size="icon-sm" aria-label="Send">
              <ArrowRight size={14} strokeWidth={1.75} />
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      </div>
    </div>
  );
}
