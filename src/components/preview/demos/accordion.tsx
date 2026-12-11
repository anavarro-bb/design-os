import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { VariantGrid, VariantRow } from "../variant-grid";

export default function AccordionDemo() {
  return (
    <VariantGrid>
      <VariantRow title="One at a time">
        <Accordion multiple={false} className="w-full max-w-lg">
          <AccordionItem value="tokens">
            <AccordionTrigger>What is a token override?</AccordionTrigger>
            <AccordionContent>
              A value you change on top of the base style. Overrides are counted separately for
              light and dark, and travel with the exported registry.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="registry">
            <AccordionTrigger>Where does the registry go?</AccordionTrigger>
            <AccordionContent>
              Into your project, as a registry JSON the shadcn CLI can install from.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </VariantRow>
      <VariantRow title="Multiple open (default)">
        <Accordion className="w-full max-w-lg">
          <AccordionItem value="a">
            <AccordionTrigger>Light tokens</AccordionTrigger>
            <AccordionContent>Applied when the canvas renders in light.</AccordionContent>
          </AccordionItem>
          <AccordionItem value="b">
            <AccordionTrigger>Dark tokens</AccordionTrigger>
            <AccordionContent>Applied when the canvas renders in dark.</AccordionContent>
          </AccordionItem>
        </Accordion>
      </VariantRow>
      <VariantRow title="Disabled item">
        <Accordion multiple={false} className="w-full max-w-lg">
          <AccordionItem value="active">
            <AccordionTrigger>Published systems</AccordionTrigger>
            <AccordionContent>Systems live in production, with an installable registry.</AccordionContent>
          </AccordionItem>
          <AccordionItem value="locked" disabled>
            <AccordionTrigger>Archived systems</AccordionTrigger>
            <AccordionContent>Read-only until a maintainer restores them.</AccordionContent>
          </AccordionItem>
        </Accordion>
      </VariantRow>
      <VariantRow title="In context">
        <div className="w-full max-w-lg rounded-lg border p-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-sm font-medium">Component settings</span>
            <Badge variant="outline">3 overrides</Badge>
          </div>
          <Accordion multiple={false}>
            <AccordionItem value="colors">
              <AccordionTrigger>Colors</AccordionTrigger>
              <AccordionContent>
                Primary, secondary and destructive tokens, each with a light and dark value.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="radius">
              <AccordionTrigger>Radius</AccordionTrigger>
              <AccordionContent>Controls the corner rounding across every component.</AccordionContent>
            </AccordionItem>
            <AccordionItem value="typography">
              <AccordionTrigger>Typography</AccordionTrigger>
              <AccordionContent>Font family, scale and tracking for headings and body text.</AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </VariantRow>
    </VariantGrid>
  );
}
