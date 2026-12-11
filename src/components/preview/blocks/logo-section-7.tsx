const LOGOS = ["Nordic Finch", "Vantage Labs", "Oakwell", "Pulsegrid", "Harbor & Co", "Stratonix", "Meridian"];

export default function LogoSection7() {
  return (
    <div className="px-6 py-14">
      <p className="text-muted-foreground text-center text-sm font-medium">As seen in production at</p>
      <div className="relative mx-auto mt-8 max-w-4xl overflow-hidden">
        <div className="flex items-center justify-start gap-3 overflow-x-auto">
          {LOGOS.map((name) => (
            <div key={name} className="bg-muted text-muted-foreground flex h-10 shrink-0 items-center rounded-lg border px-5 text-sm font-medium">
              {name}
            </div>
          ))}
        </div>
        <div className="from-background pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r to-transparent" />
        <div className="from-background pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l to-transparent" />
      </div>
    </div>
  );
}
