import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

const GROUPS = [
  { department: "Engineering", roles: ["Senior Design Systems Engineer", "Frontend Engineer, Registry CLI"] },
  { department: "Design", roles: ["Product Designer, Primitives"] },
  { department: "Support", roles: ["Developer Support Lead"] },
];

export default function CareerSection4() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto max-w-2xl">
        <h2 className="text-3xl font-semibold tracking-tight">Open roles by team</h2>
        <div className="mt-8 flex flex-col gap-8">
          {GROUPS.map((group) => (
            <div key={group.department}>
              <div className="flex items-center gap-2">
                <p className="font-medium">{group.department}</p>
                <Badge variant="secondary">{group.roles.length}</Badge>
              </div>
              <Separator className="my-3" />
              <ul className="flex flex-col gap-2.5">
                {group.roles.map((role) => (
                  <li key={role}>
                    <a href="#" className="text-sm hover:underline">{role}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
