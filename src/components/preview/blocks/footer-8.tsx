export default function Footer8() {
  return (
    <div className="bg-background px-6 py-6">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3">
        <div className="bg-primary text-primary-foreground grid size-6 place-items-center rounded-md text-xs font-semibold">
          A
        </div>
        <nav className="flex gap-5 text-sm text-muted-foreground">
          <span className="hover:text-foreground">Docs</span>
          <span className="hover:text-foreground">Changelog</span>
          <span className="hover:text-foreground">Privacy</span>
        </nav>
        <p className="text-muted-foreground text-xs">© 2026 Acme Systems.</p>
      </div>
    </div>
  );
}
