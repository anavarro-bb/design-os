import { Avatar, AvatarFallback, AvatarGroup, AvatarGroupCount } from "@/components/ui/avatar";

const TEAM = ["IN", "MW", "RK", "SB"];

export default function FeatureSection25() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-muted-foreground text-sm font-medium">Maintained in the open</p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight">Built by the people who use it</h2>
        <p className="text-muted-foreground mt-3 text-sm text-pretty">
          The core registry is maintained by a rotating group of design engineers who dogfood
          every token change in their own products before it ships.
        </p>
        <div className="mt-6 flex justify-center">
          <AvatarGroup>
            {TEAM.map((initials) => (
              <Avatar key={initials}>
                <AvatarFallback>{initials}</AvatarFallback>
              </Avatar>
            ))}
            <AvatarGroupCount>+12</AvatarGroupCount>
          </AvatarGroup>
        </div>
      </div>
    </div>
  );
}
