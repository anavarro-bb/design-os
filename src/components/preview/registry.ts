import dynamic from "next/dynamic";
import { createElement, type ComponentType, type ReactNode } from "react";
import {
  Bell,
  Blocks,
  Bold,
  CheckCircle2,
  CircleAlert,
  FileText,
  Info,
  LayoutDashboard,
  Search,
} from "lucide-react";
import { Alert, AlertTitle } from "@/components/ui/alert";
import { Attachment, AttachmentContent, AttachmentMedia, AttachmentTitle } from "@/components/ui/attachment";
import { Badge } from "@/components/ui/badge";
import { Bubble, BubbleContent } from "@/components/ui/bubble";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import { CodeBlock, CodeBlockContent } from "@/components/ui/code-block";
import { Empty, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupTextarea } from "@/components/ui/input-group";
import { Item, ItemContent, ItemTitle } from "@/components/ui/item";
import { Marker, MarkerContent, MarkerIcon } from "@/components/ui/marker";
import { SidebarMenuButton, SidebarProvider } from "@/components/ui/sidebar";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Toggle } from "@/components/ui/toggle";

/** Slug -> (variant, size) -> one matrix cell. Each renderer composes the
 *  component the way it is really used (its required children), with the
 *  slug's own named component as the outermost element — so the Matrix
 *  view's "first data-slot inside the cell" selection lands on the right
 *  node even when that root wraps further slotted children (AlertTitle,
 *  ItemContent, MarkerContent, …). `sidebar` is the one exception: its axis
 *  lives on SidebarMenuButton, which needs a SidebarProvider ancestor for
 *  context only — that provider's own wrapper div is stripped of its
 *  `data-slot` at the call site so selection still lands on the button.
 *  Slugs not listed here fall back to the Matrix view's own "No matrix yet"
 *  message, the same way DEMOS does for components with no demo. */
export const MATRIX_RENDERERS: Partial<Record<string, (variant: string, size: string) => ReactNode>> = {
  button: (variant, size) => {
    const icon = size.startsWith("icon");
    return createElement(
      Button,
      // shortcut: manifest marker values are plain strings, not buttonVariants's
      // literal union — every value passed here is one of this component's own
      // markers, so the cast is safe.
      { variant, size, ...(icon ? { "aria-label": "Deploy" } : {}) } as Record<string, unknown>,
      icon ? createElement(Bell) : "Deploy",
    );
  },
  badge: (variant) =>
    createElement(Badge, { variant } as Record<string, unknown>, "Deploy"),
  alert: (variant) =>
    createElement(
      Alert,
      { variant, className: "w-full gap-0.5 px-1.5 py-1" } as Record<string, unknown>,
      createElement(variant === "destructive" ? CircleAlert : Info, { size: 14 }),
      createElement(AlertTitle, { className: "text-xs" }, variant === "destructive" ? "Conflict" : "Heads up"),
    ),
  attachment: (size, orientation) =>
    createElement(
      Attachment,
      { size, orientation, className: "max-w-full" } as Record<string, unknown>,
      createElement(AttachmentMedia, { variant: "icon" } as Record<string, unknown>, createElement(FileText, { size: 14 })),
      createElement(AttachmentContent, {}, createElement(AttachmentTitle, {}, "file.ts")),
    ),
  bubble: (variant) =>
    createElement(
      Bubble,
      { variant } as Record<string, unknown>,
      createElement(BubbleContent, { className: "px-2 py-1 text-xs" }, "Got it"),
    ),
  "button-group": (orientation) =>
    createElement(
      ButtonGroup,
      { orientation } as Record<string, unknown>,
      createElement(Button, { variant: "outline", size: "xs" }, "A"),
      createElement(Button, { variant: "outline", size: "xs" }, "B"),
    ),
  "code-block": (variant) =>
    createElement(
      CodeBlock,
      { variant, size: "sm", className: "w-full" } as Record<string, unknown>,
      createElement(CodeBlockContent, {}, "npm i"),
    ),
  empty: (variant) =>
    createElement(
      Empty,
      { className: "w-full gap-1 p-1" } as Record<string, unknown>,
      createElement(
        EmptyHeader,
        { className: "gap-1" } as Record<string, unknown>,
        createElement(EmptyMedia, { variant } as Record<string, unknown>, createElement(Blocks, { className: "size-3.5" })),
        createElement(EmptyTitle, { className: "text-xs" }, "Empty"),
      ),
    ),
  field: (orientation) =>
    createElement(
      Field,
      { orientation, className: "gap-1" } as Record<string, unknown>,
      createElement(FieldLabel, { htmlFor: `field-${orientation}`, className: "text-xs" }, "Name"),
      createElement(Input, { id: `field-${orientation}`, className: "h-6 text-xs", placeholder: "Ada", readOnly: true }),
    ),
  "input-group": (align) => {
    const block = align.startsWith("block");
    return createElement(
      InputGroup,
      { className: "h-auto w-full" } as Record<string, unknown>,
      createElement(InputGroupAddon, { align } as Record<string, unknown>, createElement(Search, { className: "size-3.5" })),
      block
        ? createElement(InputGroupTextarea, { className: "h-6 min-h-0 text-xs", rows: 1, readOnly: true, placeholder: "…" })
        : createElement(InputGroupInput, { className: "h-6 text-xs", readOnly: true, placeholder: "…" }),
    );
  },
  item: (variant, size) =>
    createElement(
      Item,
      { variant, size, className: "w-full" } as Record<string, unknown>,
      createElement(ItemContent, {}, createElement(ItemTitle, { className: "text-xs" }, "Row")),
    ),
  marker: (variant) =>
    createElement(
      Marker,
      { variant, className: "text-xs" } as Record<string, unknown>,
      variant === "default" ? createElement(MarkerIcon, {}, createElement(CheckCircle2, { className: "size-3.5" })) : null,
      createElement(MarkerContent, {}, "Done"),
    ),
  sidebar: (variant, size) =>
    createElement(
      SidebarProvider,
      // shortcut: SidebarProvider's own wrapper div carries data-slot="sidebar-wrapper"
      // and min-h-svh, neither of which belongs in a 90px tile — strip the slot (so
      // selection still lands on the button below) and the height via the trailing
      // className, which cn() merges over the component's own classes.
      { className: "min-h-0 w-full items-center bg-transparent", "data-slot": undefined } as Record<string, unknown>,
      createElement(
        SidebarMenuButton,
        { variant, size, className: "w-auto" } as Record<string, unknown>,
        createElement(LayoutDashboard, { size: 14 }),
        "Nav",
      ),
    ),
  tabs: (variant) =>
    createElement(
      Tabs,
      { defaultValue: "a", className: "w-full gap-1" } as Record<string, unknown>,
      createElement(
        TabsList,
        { variant } as Record<string, unknown>,
        createElement(TabsTrigger, { value: "a", className: "px-1.5 text-[10px]" }, "A"),
        createElement(TabsTrigger, { value: "b", className: "px-1.5 text-[10px]" }, "B"),
      ),
    ),
  toggle: (variant, size) =>
    createElement(Toggle, { variant, size, "aria-label": "Bold" } as Record<string, unknown>, createElement(Bold, { size: 14 })),
};

/** Slug -> live demo. Components without a demo yet fall back to an empty state. */
export const DEMOS: Partial<Record<string, ComponentType>> = {
  "context-menu": dynamic(() => import("./demos/context-menu")),
  "dropdown-menu": dynamic(() => import("./demos/dropdown-menu")),
  "hover-card": dynamic(() => import("./demos/hover-card")),
  "input-group": dynamic(() => import("./demos/input-group")),
  "input-otp": dynamic(() => import("./demos/input-otp")),
  "message-scroller": dynamic(() => import("./demos/message-scroller")),
  "native-select": dynamic(() => import("./demos/native-select")),
  "navigation-menu": dynamic(() => import("./demos/navigation-menu")),
  "radio-group": dynamic(() => import("./demos/radio-group")),
  "scroll-area": dynamic(() => import("./demos/scroll-area")),
  "toggle-group": dynamic(() => import("./demos/toggle-group")),
  alert: dynamic(() => import("./demos/alert")),
  attachment: dynamic(() => import("./demos/attachment")),
  avatar: dynamic(() => import("./demos/avatar")),
  badge: dynamic(() => import("./demos/badge")),
  breadcrumb: dynamic(() => import("./demos/breadcrumb")),
  bubble: dynamic(() => import("./demos/bubble")),
  button: dynamic(() => import("./demos/button")),
  calendar: dynamic(() => import("./demos/calendar")),
  card: dynamic(() => import("./demos/card")),
  carousel: dynamic(() => import("./demos/carousel")),
  chart: dynamic(() => import("./demos/chart")),
  checkbox: dynamic(() => import("./demos/checkbox")),
  collapsible: dynamic(() => import("./demos/collapsible")),
  combobox: dynamic(() => import("./demos/combobox")),
  command: dynamic(() => import("./demos/command")),
  dialog: dynamic(() => import("./demos/dialog")),
  drawer: dynamic(() => import("./demos/drawer")),
  empty: dynamic(() => import("./demos/empty")),
  field: dynamic(() => import("./demos/field")),
  input: dynamic(() => import("./demos/input")),
  item: dynamic(() => import("./demos/item")),
  kbd: dynamic(() => import("./demos/kbd")),
  label: dynamic(() => import("./demos/label")),
  marker: dynamic(() => import("./demos/marker")),
  menubar: dynamic(() => import("./demos/menubar")),
  message: dynamic(() => import("./demos/message")),
  pagination: dynamic(() => import("./demos/pagination")),
  popover: dynamic(() => import("./demos/popover")),
  progress: dynamic(() => import("./demos/progress")),
  questionnaire: dynamic(() => import("./demos/questionnaire")),
  resizable: dynamic(() => import("./demos/resizable")),
  select: dynamic(() => import("./demos/select")),
  separator: dynamic(() => import("./demos/separator")),
  sheet: dynamic(() => import("./demos/sheet")),
  sidebar: dynamic(() => import("./demos/sidebar")),
  skeleton: dynamic(() => import("./demos/skeleton")),
  slider: dynamic(() => import("./demos/slider")),
  spinner: dynamic(() => import("./demos/spinner")),
  switch: dynamic(() => import("./demos/switch")),
  table: dynamic(() => import("./demos/table")),
  tabs: dynamic(() => import("./demos/tabs")),
  textarea: dynamic(() => import("./demos/textarea")),
  toast: dynamic(() => import("./demos/toast")),
  toggle: dynamic(() => import("./demos/toggle")),
  tooltip: dynamic(() => import("./demos/tooltip")),
  trace: dynamic(() => import("./demos/trace")),
"alert-dialog": dynamic(() => import("./demos/alert-dialog")),
"aspect-ratio": dynamic(() => import("./demos/aspect-ratio")),
"button-group": dynamic(() => import("./demos/button-group")),
"code-block": dynamic(() => import("./demos/code-block")),
accordion: dynamic(() => import("./demos/accordion")),
};
