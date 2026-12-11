import { Button } from "@/components/ui/button";

export default function HeroSection17() {
  return (
    <div className="bg-muted/50 px-6 py-24 text-center">
      <h1 className="mx-auto max-w-2xl text-4xl font-semibold tracking-tight text-balance">
        One source of truth for every token, in every surface
      </h1>
      <p className="text-muted-foreground mx-auto mt-4 max-w-lg text-pretty">
        Define color, radius and spacing once. Web, docs and marketing all read from the same
        registry.
      </p>
      <div className="mt-7 flex justify-center gap-3">
        <Button>Create a system</Button>
        <Button variant="outline">View the docs</Button>
      </div>
    </div>
  );
}
