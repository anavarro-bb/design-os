import { Button } from "@/components/ui/button";

export default function SaleSection1() {
  return (
    <div className="px-6 py-12">
      <div className="mx-auto max-w-4xl rounded-xl bg-primary px-8 py-10 text-center text-primary-foreground">
        <p className="text-sm font-medium opacity-90">Winter sale</p>
        <h2 className="mt-2 text-4xl font-semibold tracking-tight">Up to 40% off</h2>
        <p className="mt-2 text-sm opacity-90">Lighting, audio and furniture. Ends December 15.</p>
        <Button variant="secondary" className="mt-5">
          Shop the sale
        </Button>
      </div>
    </div>
  );
}
