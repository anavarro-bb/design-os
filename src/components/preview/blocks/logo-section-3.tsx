const LOGOS = ["Nordic Finch", "Vantage Labs", "Oakwell", "Pulsegrid", "Harbor & Co", "Stratonix"];

export default function LogoSection3() {
  return (
    <div className="px-6 py-14">
      <p className="text-muted-foreground text-center text-sm font-medium">Trusted by teams at</p>
      <div className="mx-auto mt-8 flex max-w-4xl flex-wrap items-center justify-center gap-3">
        {LOGOS.map((name) => (
          <div key={name} className="bg-muted text-muted-foreground flex h-10 items-center rounded-lg border px-5 text-sm font-medium">
            {name}
          </div>
        ))}
      </div>
    </div>
  );
}
