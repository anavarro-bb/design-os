import { Globe, Users } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const TEAM = [
  { name: "Iris Novak", role: "Design systems lead" },
  { name: "Marcus Webb", role: "Frontend engineer" },
  { name: "Soo-ah Lim", role: "Product designer" },
  { name: "Tariq Osei", role: "Design engineer" },
];

export default function Team1() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-muted-foreground text-sm font-medium">Team</p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight">The people behind the system</h2>
      </div>
      <div className="mx-auto mt-10 grid max-w-4xl gap-6 sm:grid-cols-4">
        {TEAM.map((p) => (
          <div key={p.name} className="text-center">
            <Avatar size="lg" className="mx-auto">
              <AvatarFallback>{p.name.split(" ").map((n) => n[0]).join("")}</AvatarFallback>
            </Avatar>
            <h3 className="mt-3 text-sm font-medium">{p.name}</h3>
            <p className="text-muted-foreground text-xs">{p.role}</p>
            <div className="mt-2 flex justify-center gap-2 text-muted-foreground">
              <Globe size={14} strokeWidth={1.75} />
              <Users size={14} strokeWidth={1.75} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
