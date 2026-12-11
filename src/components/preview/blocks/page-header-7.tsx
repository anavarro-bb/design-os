import { ArrowUp } from "lucide-react";

export default function PageHeader7() {
  return (
    <div className="bg-background px-6 py-6">
      <h1 className="text-2xl font-semibold tracking-tight">Usage</h1>
      <div className="mt-4 flex gap-6">
        <div>
          <p className="text-2xl font-semibold tracking-tight">4,820</p>
          <p className="text-muted-foreground flex items-center gap-1 text-xs">
            <ArrowUp size={12} className="text-primary" />
            Installs this month
          </p>
        </div>
        <div>
          <p className="text-2xl font-semibold tracking-tight">34</p>
          <p className="text-muted-foreground text-xs">Teams using Nova</p>
        </div>
      </div>
    </div>
  );
}
