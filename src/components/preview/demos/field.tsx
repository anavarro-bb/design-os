import { Checkbox } from "@/components/ui/checkbox";
import {
  Field, FieldDescription, FieldError, FieldGroup, FieldLabel, FieldLegend,
  FieldSeparator, FieldSet, FieldTitle,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { VariantGrid, VariantRow } from "../variant-grid";

export default function FieldDemo() {
  return (
    <VariantGrid>
      <VariantRow title="Orientation">
        <Field orientation="vertical" className="max-w-xs">
          <FieldLabel htmlFor="field-token">Token name</FieldLabel>
          <Input id="field-token" defaultValue="color-primary" />
        </Field>
        <Field orientation="horizontal" className="max-w-xs">
          <FieldLabel htmlFor="field-token-h">Hex value</FieldLabel>
          <Input id="field-token-h" defaultValue="#4f46e5" />
        </Field>
      </VariantRow>
      <VariantRow title="Responsive orientation">
        <FieldGroup className="w-full max-w-xs">
          <Field orientation="responsive">
            <FieldLabel htmlFor="field-responsive-name">Component name</FieldLabel>
            <Input id="field-responsive-name" defaultValue="PricingCard" />
          </Field>
          <Field orientation="responsive">
            <FieldLabel htmlFor="field-responsive-slug">Slug</FieldLabel>
            <Input id="field-responsive-slug" defaultValue="pricing-card" />
          </Field>
        </FieldGroup>
      </VariantRow>
      <VariantRow title="Checkbox card">
        <FieldLabel htmlFor="field-ship-check" className="max-w-xs">
          <Field orientation="horizontal">
            <Checkbox id="field-ship-check" defaultChecked />
            <FieldTitle>Auto-publish on save</FieldTitle>
          </Field>
        </FieldLabel>
        <FieldLabel htmlFor="field-lock-check" className="max-w-xs">
          <Field orientation="horizontal">
            <Checkbox id="field-lock-check" />
            <FieldTitle>Lock tokens for this release</FieldTitle>
          </Field>
        </FieldLabel>
      </VariantRow>
      <VariantRow title="Validation scope">
        <Field orientation="horizontal" className="max-w-xs">
          <FieldLabel htmlFor="field-scope">Required applies to</FieldLabel>
          <Select defaultValue="field">
            <SelectTrigger id="field-scope" size="sm" className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="field">This field</SelectItem>
              <SelectItem value="list">This list</SelectItem>
            </SelectContent>
          </Select>
        </Field>
        <Field className="max-w-xs">
          <FieldLabel htmlFor="field-width">Column width</FieldLabel>
          <Input id="field-width" placeholder="e.g. 240px" />
          <FieldDescription>Leave it to the component.</FieldDescription>
        </Field>
      </VariantRow>
      <VariantRow title="Validation">
        <Field className="max-w-xs">
          <FieldLabel htmlFor="field-ok">Component name</FieldLabel>
          <Input id="field-ok" defaultValue="PricingCard" />
          <FieldDescription>Used as the export name in the registry.</FieldDescription>
        </Field>
        <Field data-invalid className="max-w-xs">
          <FieldLabel htmlFor="field-invalid">Slug</FieldLabel>
          <Input id="field-invalid" defaultValue="Acme" aria-invalid />
          <FieldError>Slugs cannot contain spaces.</FieldError>
        </Field>
      </VariantRow>
      <VariantRow title="In context">
        <FieldSet className="w-full max-w-md">
          <FieldLegend>Project settings</FieldLegend>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="field-project">Project name</FieldLabel>
              <Input id="field-project" defaultValue="Acme Design System" />
              <FieldDescription>Shown in the system switcher.</FieldDescription>
            </Field>
            <FieldSeparator>Access</FieldSeparator>
            <FieldLabel htmlFor="field-public-toggle">
              <Field orientation="horizontal">
                <Checkbox id="field-public-toggle" defaultChecked />
                <FieldTitle>Make registry public</FieldTitle>
              </Field>
            </FieldLabel>
          </FieldGroup>
        </FieldSet>
      </VariantRow>
    </VariantGrid>
  );
}
