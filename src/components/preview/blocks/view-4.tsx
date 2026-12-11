const WEEKS = [
  [null, null, 1, 2, 3, 4, 5],
  [6, 7, 8, 9, 10, 11, 12],
  [13, 14, 15, 16, 17, 18, 19],
  [20, 21, 22, 23, 24, 25, 26],
  [27, 28, 29, 30, null, null, null],
];
const MARKED = new Set([9, 16, 23]);

export default function View4() {
  return (
    <div className="px-6 py-10">
      <div className="mx-auto max-w-md">
        <p className="text-sm font-medium">Release calendar</p>
        <div className="mt-3 grid grid-cols-7 overflow-hidden rounded-xl border text-center text-sm">
          {["M", "T", "W", "T", "F", "S", "S"].map((d) => (
            <div key={d} className="text-muted-foreground border-b bg-muted/30 py-1.5 text-xs font-medium">
              {d}
            </div>
          ))}
          {WEEKS.flatMap((week, wi) =>
            week.map((day, di) => (
              <div
                key={`${wi}-${di}`}
                className="relative border-r border-b py-2 last:border-r-0 [&:nth-child(7n)]:border-r-0"
              >
                {day && (
                  <span className={MARKED.has(day) ? "bg-primary text-primary-foreground rounded-full px-1.5 py-0.5" : ""}>
                    {day}
                  </span>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
