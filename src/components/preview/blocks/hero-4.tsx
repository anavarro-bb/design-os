import { Avatar, AvatarFallback, AvatarGroup } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Hero4() {
  return (
    <div className="px-6 py-20 text-center">
      <h1 className="mx-auto max-w-xl text-4xl font-semibold tracking-tight text-balance">
        Join the teams shipping one design system everywhere
      </h1>
      <p className="text-muted-foreground mx-auto mt-4 max-w-md text-pretty">
        Get early access to the registry export and the full ProBlocks library.
      </p>
      <div className="mx-auto mt-7 flex max-w-sm gap-2">
        <Input placeholder="you@company.com" />
        <Button>Join waitlist</Button>
      </div>
      <div className="mt-6 flex items-center justify-center gap-2">
        <AvatarGroup>
          <Avatar size="sm">
            <AvatarFallback>IN</AvatarFallback>
          </Avatar>
          <Avatar size="sm">
            <AvatarFallback>MW</AvatarFallback>
          </Avatar>
          <Avatar size="sm">
            <AvatarFallback>TO</AvatarFallback>
          </Avatar>
        </AvatarGroup>
        <p className="text-muted-foreground text-xs">Joined by 2,400 design engineers</p>
      </div>
    </div>
  );
}
