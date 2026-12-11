import { Badge } from "@/components/ui/badge";

const RELEASES = [
  { version: "v2.4.0", date: "Nov 20, 2025", notes: ["Added streaming chart primitives", "Fixed focus ring on nested dialogs"] },
  { version: "v2.3.0", date: "Oct 2, 2025", notes: ["New Item and Empty components", "Dark mode contrast pass"] },
  { version: "v2.2.0", date: "Aug 14, 2025", notes: ["Registry CLI supports monorepos"] },
];

export default function TimelineSection5() {
  return (
    <div className="px-6 py-14">
      <h2 className="text-center text-3xl font-semibold tracking-tight">Changelog</h2>
      <div className="mx-auto mt-10 flex max-w-xl flex-col gap-8">
        {RELEASES.map((release) => (
          <div key={release.version} className="border-l-2 pl-5">
            <div className="flex items-center gap-2">
              <Badge>{release.version}</Badge>
              <span className="text-muted-foreground text-xs">{release.date}</span>
            </div>
            <ul className="mt-3 flex flex-col gap-1.5">
              {release.notes.map((note) => (
                <li key={note} className="text-muted-foreground text-sm">{note}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
