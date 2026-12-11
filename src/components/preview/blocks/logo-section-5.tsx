const LOGOS = ["Nordic Finch", "Vantage Labs", "Oakwell", "Pulsegrid", "Harbor & Co"];

export default function LogoSection5() {
  return (
    <div className="px-6 py-14">
      <h2 className="text-center text-3xl font-semibold tracking-tight">Built into design systems you already use</h2>
      <p className="text-muted-foreground mx-auto mt-3 max-w-md text-center text-sm">
        From five-person studios to teams shipping a dozen products a year.
      </p>
      <div className="mx-auto mt-10 flex max-w-4xl flex-wrap items-center justify-center gap-3">
        {LOGOS.map((name) => (
          <div key={name} className="bg-muted text-muted-foreground flex h-10 items-center rounded-lg border px-5 text-sm font-medium">
            {name}
          </div>
        ))}
      </div>
    </div>
  );
}
