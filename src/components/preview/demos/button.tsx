import { ArrowRight, CircleArrowRight } from "lucide-react";
import { Button, type buttonVariants } from "@/components/ui/button";
import { MatrixRow, VariantGrid, VariantSection } from "../variant-grid";
import type { VariantProps } from "class-variance-authority";

type Variant = NonNullable<VariantProps<typeof buttonVariants>["variant"]>;

const VARIANTS: { value: Variant; label: string }[] = [
  { value: "default", label: "Default" },
  { value: "secondary", label: "Secondary" },
  { value: "outline", label: "Outline" },
  { value: "ghost", label: "Ghost" },
  { value: "destructive", label: "Destructive" },
  { value: "link", label: "Link" },
];

const TEXT_SIZES = ["xs", "sm", "default", "lg"] as const;
const ICON_SIZES = ["icon-xs", "icon-sm", "icon", "icon-lg"] as const;

export default function ButtonDemo() {
  return (
    <VariantGrid>
      <VariantSection title="Variants & Sizes">
        {TEXT_SIZES.map((size) => (
          <MatrixRow key={size}>
            {VARIANTS.map(({ value, label }) => (
              <Button key={value} variant={value} size={size}>
                {label}
              </Button>
            ))}
          </MatrixRow>
        ))}
      </VariantSection>

      <VariantSection title="Icon Right">
        {TEXT_SIZES.map((size) => (
          <MatrixRow key={size}>
            {VARIANTS.map(({ value, label }) => (
              <Button key={value} variant={value} size={size}>
                {label}
                <ArrowRight data-icon="inline-end" />
              </Button>
            ))}
          </MatrixRow>
        ))}
      </VariantSection>

      <VariantSection title="Icon Left">
        {TEXT_SIZES.map((size) => (
          <MatrixRow key={size}>
            {VARIANTS.map(({ value, label }) => (
              <Button key={value} variant={value} size={size}>
                <CircleArrowRight data-icon="inline-start" />
                {label}
              </Button>
            ))}
          </MatrixRow>
        ))}
      </VariantSection>

      <VariantSection title="Icon Only">
        {ICON_SIZES.map((size) => (
          <MatrixRow key={size}>
            {VARIANTS.map(({ value, label }) => (
              <Button key={value} variant={value} size={size} aria-label={label}>
                <ArrowRight />
              </Button>
            ))}
          </MatrixRow>
        ))}
      </VariantSection>
    </VariantGrid>
  );
}
