export default function HeaderSection6() {
  return (
    <div className="bg-background grid grid-cols-3 items-center border-b px-6 py-4">
      <nav className="hidden items-center gap-5 text-sm sm:flex">
        <span className="text-muted-foreground hover:text-foreground">Product</span>
        <span className="text-muted-foreground hover:text-foreground">Pricing</span>
      </nav>
      <span className="justify-self-center text-lg font-semibold tracking-tight">Palette</span>
      <nav className="hidden items-center justify-end gap-5 text-sm sm:flex">
        <span className="text-muted-foreground hover:text-foreground">Docs</span>
        <span className="text-foreground font-medium">Sign in</span>
      </nav>
    </div>
  );
}
