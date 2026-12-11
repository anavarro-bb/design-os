import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const LEAD = { name: "Iris Novak", role: "Founder & design systems lead" };
const TEAM = [
  { name: "Marcus Webb", role: "Frontend engineer" },
  { name: "Soo-ah Lim", role: "Product designer" },
  { name: "Tariq Osei", role: "Design engineer" },
];

export default function TeamSection4() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto max-w-3xl">
        <div className="flex items-center gap-4 rounded-xl border bg-card p-6 ring-1 ring-foreground/10">
          <Avatar size="lg">
            <AvatarFallback>IN</AvatarFallback>
          </Avatar>
          <div>
            <h3 className="text-lg font-semibold tracking-tight">{LEAD.name}</h3>
            <p className="text-muted-foreground text-sm">{LEAD.role}</p>
          </div>
        </div>
        <div className="mt-5 grid gap-5 sm:grid-cols-3">
          {TEAM.map((p) => (
            <div key={p.name} className="text-center">
              <Avatar className="mx-auto">
                <AvatarFallback>{p.name.split(" ").map((n) => n[0]).join("")}</AvatarFallback>
              </Avatar>
              <h4 className="mt-2 text-sm font-medium">{p.name}</h4>
              <p className="text-muted-foreground text-xs">{p.role}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
