import { Avatar, AvatarFallback, AvatarGroup, AvatarGroupCount } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

const INITIALS = ["MR", "KT", "JD", "SV"];

export default function HeroSection14() {
  return (
    <div className="px-6 py-20 text-center">
      <h1 className="mx-auto max-w-2xl text-4xl font-semibold tracking-tight text-balance">
        Join the teams building on a shared registry
      </h1>
      <p className="text-muted-foreground mx-auto mt-4 max-w-lg text-pretty">
        Four hundred product teams already sync their tokens and components through one source of
        truth.
      </p>
      <div className="mt-6 flex items-center justify-center gap-3">
        <AvatarGroup>
          {INITIALS.map((initials) => (
            <Avatar key={initials} size="sm">
              <AvatarFallback>{initials}</AvatarFallback>
            </Avatar>
          ))}
          <AvatarGroupCount className="size-6 text-xs">+396</AvatarGroupCount>
        </AvatarGroup>
        <p className="text-muted-foreground text-sm">Trusted by 400+ product teams</p>
      </div>
      <Button className="mt-7">See how it works</Button>
    </div>
  );
}
