import { Fragment } from "react";
import { CalendarClock, ChevronRight, Repeat, Scale, Landmark } from "lucide-react";
import {
  Breadcrumb, BreadcrumbEllipsis, BreadcrumbItem, BreadcrumbLink, BreadcrumbList,
  BreadcrumbPage, BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemSeparator, ItemTitle,
} from "@/components/ui/item";

const ENTRIES = [
  {
    title: "Change transfer limit",
    description: "Adjust how much you can send from your balance.",
    Icon: Scale,
  },
  {
    title: "Scheduled transfers",
    description: "Set up a transfer to send at a later date.",
    Icon: CalendarClock,
  },
  {
    title: "Direct Debits",
    description: "Set up and manage regular payments.",
    Icon: Landmark,
  },
  {
    title: "Recurring card payments",
    description: "Manage your repeated card transactions.",
    Icon: Repeat,
  },
];

/** A settings sub-menu: breadcrumb trail over hairline-separated navigation rows. */
export function PaymentsMenu() {
  return (
    <Card>
      <CardHeader>
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink>Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbEllipsis />
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Payments</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </CardHeader>
      <CardContent>
        <ItemGroup className="gap-0">
          {ENTRIES.map(({ title, description, Icon }, i) => (
            <Fragment key={title}>
              {i > 0 && <ItemSeparator />}
              <Item className="px-0">
                <ItemMedia variant="icon">
                  <Icon strokeWidth={1.75} />
                </ItemMedia>
                <ItemContent>
                  <ItemTitle>{title}</ItemTitle>
                  <ItemDescription className="line-clamp-none">{description}</ItemDescription>
                </ItemContent>
                <ItemActions>
                  <ChevronRight size={16} strokeWidth={1.75} className="text-muted-foreground" />
                </ItemActions>
              </Item>
            </Fragment>
          ))}
        </ItemGroup>
      </CardContent>
    </Card>
  );
}
