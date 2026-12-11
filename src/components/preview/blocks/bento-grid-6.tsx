export default function BentoGrid6() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto grid max-w-4xl grid-cols-1 gap-px overflow-hidden rounded-2xl bg-border sm:grid-cols-3">
        <div className="bg-card sm:col-span-2 p-8">
          <p className="text-4xl font-semibold tracking-tight">1 system</p>
          <p className="text-muted-foreground mt-2 text-sm text-pretty">
            Drives every token, component and block across your product.
          </p>
        </div>
        <div className="bg-card p-8">
          <p className="text-4xl font-semibold tracking-tight">62</p>
          <p className="text-muted-foreground mt-2 text-sm">components included</p>
        </div>
        <div className="bg-card p-8">
          <p className="text-4xl font-semibold tracking-tight">6</p>
          <p className="text-muted-foreground mt-2 text-sm">base styles to start from</p>
        </div>
        <div className="bg-card sm:col-span-2 p-8">
          <p className="text-4xl font-semibold tracking-tight">0 lock-in</p>
          <p className="text-muted-foreground mt-2 text-sm text-pretty">
            Source files only. Eject the registry whenever you want.
          </p>
        </div>
      </div>
    </div>
  );
}
