import { Avatar, AvatarFallback, AvatarGroup, AvatarGroupCount } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

const INITIALS = ["ML", "TB", "PS", "RK"];

export default function ComingSoonSection5() {
  return (
    <div className="px-6 py-24 text-center">
      <p className="text-primary text-sm font-medium tracking-wide uppercase">Early access</p>
      <h1 className="mx-auto mt-3 max-w-2xl text-4xl font-semibold tracking-tight text-balance">
        Join the teams already waiting
      </h1>
      <div className="mt-6 flex items-center justify-center gap-3">
        <AvatarGroup>
          {INITIALS.map((initials) => (
            <Avatar key={initials} size="sm">
              <AvatarFallback>{initials}</AvatarFallback>
            </Avatar>
          ))}
          <AvatarGroupCount className="size-6 text-xs">+312</AvatarGroupCount>
        </AvatarGroup>
        <span className="text-muted-foreground text-sm">316 teams on the waitlist</span>
      </div>
      <div className="mt-8 flex justify-center">
        <Button size="lg">Request early access</Button>
      </div>
    </div>
  );
}
