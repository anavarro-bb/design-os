const LOGOS = ["Nordic Finch", "Vantage Labs", "Oakwell", "Pulsegrid", "Harbor & Co", "Stratonix", "Meridian", "Loop Studio"];

export default function LogoSection4() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-muted-foreground text-sm font-medium">Customers</p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight">Teams shipping on the registry</h2>
      </div>
      <div className="mx-auto mt-10 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4">
        {LOGOS.map((name) => (
          <div key={name} className="bg-muted text-muted-foreground flex h-16 items-center justify-center rounded-lg border px-3 text-center text-sm font-medium">
            {name}
          </div>
        ))}
      </div>
    </div>
  );
}
