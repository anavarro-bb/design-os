import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";

export default function HeroSection8() {
  return (
    <div className="px-6 py-20 text-center">
      <h1 className="mx-auto max-w-xl text-4xl font-semibold tracking-tight text-balance">
        Get early access to the registry CLI
      </h1>
      <p className="text-muted-foreground mx-auto mt-4 max-w-md text-pretty">
        We&apos;re onboarding teams in waves. Drop your work email and we&apos;ll send an install
        token the same day.
      </p>
      <InputGroup className="mx-auto mt-7 h-10 max-w-sm">
        <InputGroupInput type="email" placeholder="you@company.com" />
        <InputGroupAddon align="inline-end">
          <InputGroupButton variant="default" size="sm">
            Request access
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      <p className="text-muted-foreground mt-3 text-xs">No spam. One email when your slot opens.</p>
    </div>
  );
}
