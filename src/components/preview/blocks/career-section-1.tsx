"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

const DEPARTMENTS = ["All", "Engineering", "Design", "Support"] as const;
const ROLES = [
  { title: "Senior Design Systems Engineer", department: "Engineering", location: "Remote" },
  { title: "Product Designer, Primitives", department: "Design", location: "Remote" },
  { title: "Developer Support Lead", department: "Support", location: "Hybrid" },
  { title: "Frontend Engineer, Registry CLI", department: "Engineering", location: "Remote" },
];

export default function CareerSection1() {
  const [dept, setDept] = useState<(typeof DEPARTMENTS)[number]>("All");
  const roles = dept === "All" ? ROLES : ROLES.filter((r) => r.department === dept);

  return (
    <div className="px-6 py-14">
      <div className="mx-auto max-w-3xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-3xl font-semibold tracking-tight">Open roles</h2>
          <Tabs value={dept} onValueChange={(v) => setDept(v as typeof dept)}>
            <TabsList>
              {DEPARTMENTS.map((d) => (
                <TabsTrigger key={d} value={d}>{d}</TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>
        <div className="mt-8 flex flex-col">
          {roles.map((role) => (
            <a key={role.title} href="#" className="group flex items-center justify-between gap-4 border-b py-4 first:pt-0 last:border-0">
              <div>
                <p className="font-medium group-hover:underline">{role.title}</p>
                <p className="text-muted-foreground mt-1 text-xs">{role.location}</p>
              </div>
              <div className="flex items-center gap-3">
                <Badge variant="outline">{role.department}</Badge>
                <ArrowRight size={16} strokeWidth={1.75} className="text-muted-foreground shrink-0" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
