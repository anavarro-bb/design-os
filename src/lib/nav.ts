/** Navigation model mirrored from the reference app's sidebar. */

import { PROBLOCK_CATEGORY_META, PROBLOCK_GROUPS } from "./problocks-manifest";

export type NavItem = { label: string; href: string; icon: string };

/** Icon keys map to @tabler/icons-react components; the reference chrome uses
 *  Tabler (fingerprinted from its bundle), while previewed systems use lucide. */
export const SYSTEM_PAGES: NavItem[] = [
  { label: "Overview", href: "/overview", icon: "LayoutDashboard" },
  { label: "Style", href: "/style", icon: "Stack2" },
  { label: "Color", href: "/color", icon: "Droplet" },
  { label: "Typography", href: "/typography", icon: "Typography" },
  { label: "Radius", href: "/radius", icon: "RadiusTopLeft" },
  { label: "Shadow", href: "/shadow", icon: "Shadow" },
  { label: "Spacing", href: "/spacing", icon: "SpacingHorizontal" },
  { label: "Controls", href: "/controls", icon: "AdjustmentsHorizontal" },
  { label: "Icons", href: "/icons", icon: "Icons" },
  { label: "Brand", href: "/brand", icon: "Star" },
  { label: "ProBlocks", href: "/brand/problocks", icon: "LayoutBoardSplit" },
  { label: "Lint", href: "/brand/lint", icon: "Checklist" },
  { label: "Updates", href: "/updates", icon: "Refresh" },
  { label: "Connect", href: "/connect", icon: "PlugConnected" },
];

/** Default component registry, in the reference app's alphabetical order. */
export const COMPONENTS = [
  "accordion", "alert", "alert-dialog", "aspect-ratio", "attachment", "avatar",
  "badge", "breadcrumb", "bubble", "button", "button-group", "calendar", "card",
  "carousel", "chart", "checkbox", "code-block", "collapsible", "combobox",
  "command", "context-menu", "dialog", "drawer", "dropdown-menu", "empty",
  "field", "hover-card", "input", "input-group", "input-otp", "item", "kbd",
  "label", "marker", "menubar", "message", "message-scroller", "native-select",
  "navigation-menu", "pagination", "popover", "progress", "questionnaire",
  "radio-group", "resizable", "scroll-area", "select", "separator", "sheet",
  "sidebar", "skeleton", "slider", "spinner", "switch", "table", "tabs",
  "textarea", "toast", "toggle", "toggle-group", "tooltip", "trace",
] as const;

export type ComponentSlug = (typeof COMPONENTS)[number];

/** ProBlock groups and their categories, from the reference's own manifest. */
export const PROBLOCKS: { group: string; items: string[] }[] = PROBLOCK_GROUPS.map((group) => ({
  group: group.label,
  items: PROBLOCK_CATEGORY_META.filter((category) => category.group === group.id).map(
    (category) => category.label,
  ),
}));

/** "alert-dialog" -> "Alert Dialog" */
export const titleize = (slug: string) =>
  slug.split("-").map((w) => w[0].toUpperCase() + w.slice(1)).join(" ");

export const slugify = (label: string) =>
  label.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export const INSPECTOR_TABS = ["Style", "Agent", "Utilities", "Lint"] as const;
