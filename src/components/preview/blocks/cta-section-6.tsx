import { ArrowRight } from "lucide-react";
import { Avatar, AvatarFallback, AvatarGroup } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

const INITIALS = ["AN", "MR", "JD", "SK"];

export default function CtaSection6() {
  return (
    <div className="px-6 py-16 text-center">
      <AvatarGroup className="mx-auto justify-center">
        {INITIALS.map((initials) => (
          <Avatar key={initials} size="sm">
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
        ))}
      </AvatarGroup>
      <p className="text-muted-foreground mt-3 text-sm">
        Trusted by 500+ product teams running on a shared registry
      </p>
      <h2 className="mx-auto mt-3 max-w-lg text-3xl font-semibold tracking-tight text-balance">
        Join the teams shipping consistent UI by default
      </h2>
      <Button className="mt-6">
        Start your system
        <ArrowRight size={16} strokeWidth={2} />
      </Button>
    </div>
  );
}
