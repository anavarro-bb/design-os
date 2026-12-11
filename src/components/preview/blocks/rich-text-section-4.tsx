export default function RichTextSection4() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-3xl font-semibold tracking-tight">Two ways to think about ownership</h1>
        <div className="mt-8 grid gap-8 text-sm leading-relaxed sm:grid-cols-2">
          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-medium">The library model</h2>
            <p>
              You install a package and consume it as-is. Upgrades are easy, but edits mean forking the whole
              dependency or fighting its API with overrides.
            </p>
            <p>
              This works well for utilities you never want to touch — date math, form validation, animation
              easing curves.
            </p>
          </div>
          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-medium">The registry model</h2>
            <p>
              You copy the component source into your own project. There&apos;s no dependency to fight — the code
              is yours the moment it lands.
            </p>
            <p>
              Upgrades become a deliberate re-pull, not an automatic version bump that might change behavior
              underneath you.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
