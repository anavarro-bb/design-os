import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function ComingSoonSection1() {
  return (
    <div className="px-6 py-24 text-center">
      <p className="text-primary text-sm font-medium tracking-wide uppercase">Coming soon</p>
      <h1 className="mx-auto mt-3 max-w-2xl text-4xl font-semibold tracking-tight text-balance">
        Motion presets are almost ready
      </h1>
      <p className="text-muted-foreground mx-auto mt-4 max-w-md text-pretty">
        Join the waitlist and we&apos;ll email you the moment the first motion primitives ship.
      </p>
      <form className="mx-auto mt-8 flex max-w-sm gap-2">
        <Input type="email" placeholder="you@company.com" />
        <Button type="submit">Notify me</Button>
      </form>
    </div>
  );
}
