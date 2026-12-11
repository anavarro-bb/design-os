import { DashboardDemo } from "@/components/preview/overview/dashboard-demo";

/** The board: one column per group, the way the reference lays the canvas out. */
export default function OverviewFrame() {
  return (
    <>
      <h1 className="sr-only">Design system overview preview</h1>
      <p className="sr-only">Every block can be edited.</p>
      <DashboardDemo />
    </>
  );
}
