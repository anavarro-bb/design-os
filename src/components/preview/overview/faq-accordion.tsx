import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const QUESTIONS = [
  {
    value: "security",
    question: "How secure is my financial data with Ledger?",
    answer:
      "We use bank-level AES-256 encryption, SOC 2 Type II certified infrastructure, and never store your credentials. All connections use read-only access tokens. We are a SEC registered investment advisor.",
  },
  { value: "connect", question: "How do I connect my bank or investment accounts?" },
  { value: "export", question: "Can I export my data for tax purposes?" },
] as const;

/** Tabs over an accordion: the support surface, one question open by default. */
export function FaqAccordion() {
  return (
    <Card>
      <CardContent className="space-y-4">
        <Tabs defaultValue="general">
          <TabsList className="w-full">
            <TabsTrigger value="general">General</TabsTrigger>
            <TabsTrigger value="billing">Billing</TabsTrigger>
            <TabsTrigger value="goals">Goals</TabsTrigger>
          </TabsList>
          <TabsContent value="general">
            <Accordion multiple={false} defaultValue={["security"]} className="w-full">
              {QUESTIONS.map((item) => (
                <AccordionItem key={item.value} value={item.value}>
                  <AccordionTrigger>{item.question}</AccordionTrigger>
                  {"answer" in item ? <AccordionContent>{item.answer}</AccordionContent> : null}
                </AccordionItem>
              ))}
            </Accordion>
          </TabsContent>
          <TabsContent value="billing" className="text-muted-foreground text-sm">
            Invoices, payment methods and receipts.
          </TabsContent>
          <TabsContent value="goals" className="text-muted-foreground text-sm">
            Targets, pacing and milestone alerts.
          </TabsContent>
        </Tabs>
        <Button variant="outline" className="w-full">
          Contact Support
        </Button>
      </CardContent>
    </Card>
  );
}
