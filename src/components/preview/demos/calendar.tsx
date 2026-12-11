import { Calendar } from "@/components/ui/calendar";
import { VariantGrid, VariantRow } from "../variant-grid";

/** Fixed so the page prerenders deterministically; an unpinned `new Date()`
 *  is rejected as an unstable value in a prerendered client component. */
const MONTH = new Date("2026-05-01T00:00:00Z");

export default function CalendarDemo() {
  return (
    <VariantGrid>
      <VariantRow title="Single month">
        <Calendar
          mode="single"
          defaultMonth={MONTH}
          today={MONTH}
          selected={new Date("2026-05-14T00:00:00Z")}
          className="rounded-lg border"
        />
      </VariantRow>
      <VariantRow title="Range">
        <Calendar
          mode="range"
          defaultMonth={MONTH}
          today={MONTH}
          selected={{
            from: new Date("2026-05-11T00:00:00Z"),
            to: new Date("2026-05-15T00:00:00Z"),
          }}
          className="rounded-lg border"
        />
      </VariantRow>
      <VariantRow title="Multiple">
        <Calendar
          mode="multiple"
          defaultMonth={MONTH}
          today={MONTH}
          selected={[
            new Date("2026-05-04T00:00:00Z"),
            new Date("2026-05-12T00:00:00Z"),
            new Date("2026-05-21T00:00:00Z"),
          ]}
          className="rounded-lg border"
        />
      </VariantRow>
      <VariantRow title="With disabled dates">
        <Calendar
          mode="single"
          defaultMonth={MONTH}
          today={MONTH}
          selected={new Date("2026-05-20T00:00:00Z")}
          disabled={{ before: MONTH, dayOfWeek: [0, 6] }}
          className="rounded-lg border"
        />
      </VariantRow>
      <VariantRow title="In context">
        <div className="w-fit rounded-lg border p-4 shadow-sm">
          <p className="mb-3 text-sm font-medium">Schedule release</p>
          <Calendar
            mode="single"
            defaultMonth={MONTH}
            today={MONTH}
            selected={new Date("2026-05-18T00:00:00Z")}
            buttonVariant="outline"
          />
        </div>
      </VariantRow>
    </VariantGrid>
  );
}
