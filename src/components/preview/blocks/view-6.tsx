import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Item, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from "@/components/ui/item";
import { Separator } from "@/components/ui/separator";

const THREADS = [
  { from: "Marcus Webb", subject: "Contrast failing on dark badges", unread: true },
  { from: "Soo-ah Lim", subject: "Combobox keyboard nav review", unread: false },
  { from: "Iris Novak", subject: "Token rename: --brand → --primary", unread: false },
];

export default function View6() {
  return (
    <div className="grid min-h-[20rem] grid-cols-[16rem_1fr]">
      <div className="border-r p-3">
        <ItemGroup className="gap-1">
          {THREADS.map((t, i) => (
            <Item key={t.from} variant={i === 0 ? "muted" : "default"} size="sm">
              <ItemMedia variant="image">
                <Avatar size="sm">
                  <AvatarFallback>{t.from[0]}</AvatarFallback>
                </Avatar>
              </ItemMedia>
              <ItemContent>
                <ItemTitle>
                  {t.from}
                  {t.unread && <Badge variant="default" className="size-1.5 rounded-full p-0" />}
                </ItemTitle>
                <ItemDescription>{t.subject}</ItemDescription>
              </ItemContent>
            </Item>
          ))}
        </ItemGroup>
      </div>
      <div className="p-6">
        <h2 className="text-lg font-semibold tracking-tight">Contrast failing on dark badges</h2>
        <p className="text-muted-foreground mt-1 text-sm">Marcus Webb</p>
        <Separator className="my-4" />
        <p className="text-sm">
          The destructive badge drops below 4.5:1 in dark mode once the opacity tint is applied. Flagging before the
          next release.
        </p>
        <Button size="sm" className="mt-4">Reply</Button>
      </div>
    </div>
  );
}
