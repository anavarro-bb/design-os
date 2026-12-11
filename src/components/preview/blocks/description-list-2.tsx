const ROWS = [
  { label: "Component", value: "Combobox" },
  { label: "Owner", value: "Soo-ah Lim" },
  { label: "Installs", value: "1,204" },
  { label: "Dependencies", value: "Popover, Command" },
];

export default function DescriptionList2() {
  return (
    <div className="px-6 py-10">
      <dl className="mx-auto max-w-md divide-y rounded-xl border text-sm">
        {ROWS.map((r, i) => (
          <div key={r.label} className={`flex justify-between px-4 py-2.5 ${i % 2 === 1 ? "bg-muted/40" : ""}`}>
            <dt className="text-muted-foreground">{r.label}</dt>
            <dd className="font-medium">{r.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
