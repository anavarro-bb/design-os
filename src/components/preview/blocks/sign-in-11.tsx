import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function SignIn11() {
  return (
    <div className="grid place-items-center px-6 py-16">
      <div className="w-full max-w-xs space-y-4">
        <h1 className="text-xl font-semibold tracking-tight">Sign in</h1>
        <Input type="email" placeholder="you@example.com" aria-label="Email" />
        <Button className="w-full">Continue</Button>
      </div>
    </div>
  );
}
