import { ArrowRight, BookOpen, LifeBuoy, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const OPTIONS = [
  { icon: MessageCircle, title: "Chat with sales", desc: "Get a walkthrough and pricing for your team." },
  { icon: LifeBuoy, title: "Technical support", desc: "Already a customer? We'll get you unblocked fast." },
  { icon: BookOpen, title: "Documentation", desc: "Guides, API reference and integration recipes." },
];

export default function ContactSection4() {
  return (
    <div className="bg-background px-6 py-14">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-2xl font-semibold tracking-tight">How can we help?</h2>
        <p className="text-muted-foreground mt-2 text-sm">Pick the channel that fits your question.</p>
      </div>
      <div className="mx-auto mt-8 grid max-w-4xl gap-4 md:grid-cols-3">
        {OPTIONS.map(({ icon: Icon, title, desc }) => (
          <Card key={title}>
            <CardHeader>
              <Icon size={18} strokeWidth={1.75} className="text-primary" />
              <CardTitle className="mt-2">{title}</CardTitle>
              <CardDescription>{desc}</CardDescription>
              <CardAction>
                <Button variant="ghost" size="icon-sm" aria-label={title}>
                  <ArrowRight size={14} strokeWidth={1.75} />
                </Button>
              </CardAction>
            </CardHeader>
          </Card>
        ))}
      </div>
    </div>
  );
}
