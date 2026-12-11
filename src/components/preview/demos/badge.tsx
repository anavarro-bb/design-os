import { Check, ExternalLink } from "lucide-react";
import { Badge, type badgeVariants } from "@/components/ui/badge";
import { MatrixRow, VariantGrid, VariantSection } from "../variant-grid";
import type { VariantProps } from "class-variance-authority";

type Variant = NonNullable<VariantProps<typeof badgeVariants>["variant"]>;

const VARIANTS: { value: Variant; label: string }[] = [
  { value: "default", label: "Default" },
  { value: "secondary", label: "Secondary" },
  { value: "outline", label: "Outline" },
  { value: "ghost", label: "Ghost" },
  { value: "destructive", label: "Destructive" },
  { value: "link", label: "Link" },
];

export default function BadgeDemo() {
  return (
    <VariantGrid>
      {/* Badge has one axis (variant) in this design system — no size prop,
          so this is a single row rather than a size × variant matrix. */}
      <VariantSection title="Variants">
        <MatrixRow>
          {VARIANTS.map(({ value, label }) => (
            <Badge key={value} variant={value}>
              {label}
            </Badge>
          ))}
        </MatrixRow>
      </VariantSection>

      <VariantSection title="Icon Left">
        <MatrixRow>
          {VARIANTS.map(({ value, label }) => (
            <Badge key={value} variant={value}>
              <Check data-icon="inline-start" />
              {label}
            </Badge>
          ))}
        </MatrixRow>
      </VariantSection>

      <VariantSection title="Icon Right">
        <MatrixRow>
          {VARIANTS.map(({ value, label }) => (
            <Badge key={value} variant={value} render={value === "outline" ? <a href="#" /> : undefined}>
              {label}
              <ExternalLink data-icon="inline-end" />
            </Badge>
          ))}
        </MatrixRow>
      </VariantSection>

      <VariantSection title="In Context">
        <div className="flex w-full max-w-sm flex-col gap-2 rounded-lg border p-3">
          <div className="flex items-center justify-between text-sm">
            <span>Button</span>
            <Badge variant="secondary">Stable</Badge>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span>Attachment</span>
            <Badge variant="outline">Beta</Badge>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span>Legacy card</span>
            <Badge variant="destructive">Deprecated</Badge>
          </div>
        </div>
      </VariantSection>
    </VariantGrid>
  );
}
