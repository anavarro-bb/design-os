const ROWS = [
  { label: "Name", value: "Button" },
  { label: "Category", value: "Actions" },
  { label: "Status", value: "Stable" },
  { label: "Last updated", value: "3 days ago" },
];

export default function DescriptionList1() {
  return (
    <div className="px-6 py-10">
      <dl className="mx-auto grid max-w-md grid-cols-2 gap-y-3 text-sm">
        {ROWS.map((r) => (
          <div key={r.label} className="contents">
            <dt className="text-muted-foreground">{r.label}</dt>
            <dd className="font-medium">{r.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
