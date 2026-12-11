import { Card } from "@/components/ui/card";

const LOGOS = ["Nordic Finch", "Vantage Labs", "Oakwell", "Pulsegrid", "Harbor & Co", "Stratonix", "Meridian", "Loop Studio"];

export default function LogoSection9() {
  return (
    <div className="px-6 py-14">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-muted-foreground text-sm font-medium">Partners</p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight">A growing network of partner agencies</h2>
      </div>
      <div className="mx-auto mt-10 grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4">
        {LOGOS.map((name) => (
          <Card key={name} className="flex h-20 items-center justify-center p-3 text-center">
            <span className="text-muted-foreground text-sm font-medium">{name}</span>
          </Card>
        ))}
      </div>
    </div>
  );
}
