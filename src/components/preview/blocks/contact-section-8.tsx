import { Clock, Mail, MessageSquare, Phone } from "lucide-react";
import { Item, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from "@/components/ui/item";

const CHANNELS = [
  { icon: Clock, title: "Hours", desc: "Mon–Fri, 9:00–18:00 CET" },
  { icon: Mail, title: "Email", desc: "support@northwind.io" },
  { icon: Phone, title: "Phone", desc: "+34 963 00 11 22" },
  { icon: MessageSquare, title: "Live chat", desc: "Available on all paid plans" },
];

export default function ContactSection8() {
  return (
    <div className="bg-background px-6 py-14">
      <div className="mx-auto max-w-2xl">
        <h2 className="text-2xl font-semibold tracking-tight">Reach the support team</h2>
        <ItemGroup className="mt-6">
          {CHANNELS.map(({ icon: Icon, title, desc }) => (
            <Item key={title}>
              <ItemMedia variant="icon">
                <Icon size={16} strokeWidth={1.75} />
              </ItemMedia>
              <ItemContent>
                <ItemTitle>{title}</ItemTitle>
                <ItemDescription>{desc}</ItemDescription>
              </ItemContent>
            </Item>
          ))}
        </ItemGroup>
      </div>
    </div>
  );
}
