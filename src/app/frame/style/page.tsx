import { DashboardDemo } from "@/components/preview/overview/dashboard-demo";

/**
 * The reference's /style canvas is not a grid of style cards — it is the
 * same create-page demo Overview renders, drawn in the selected style with
 * every token the system has set.
 */
export default function StyleFrame() {
  return (
    <>
      <h1 className="sr-only">Design system preview, drawn in the selected style</h1>
      <DashboardDemo />
    </>
  );
}
