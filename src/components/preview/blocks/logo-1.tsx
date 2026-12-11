const LOGOS = ["Orbital", "Driftwork", "Fathom", "Rivergate", "Hemlock", "Candor"];

export default function Logo1() {
  return (
    <div className="px-6 py-12">
      <p className="text-muted-foreground text-center text-sm">Trusted by design teams at</p>
      <div className="mx-auto mt-6 grid max-w-4xl grid-cols-3 gap-6 sm:grid-cols-6">
        {LOGOS.map((name) => (
          <div
            key={name}
            className="text-muted-foreground flex h-10 items-center justify-center text-sm font-semibold tracking-tight opacity-70"
          >
            {name}
          </div>
        ))}
      </div>
    </div>
  );
}
