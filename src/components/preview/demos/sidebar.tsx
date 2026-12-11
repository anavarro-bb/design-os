"use client";

import { useState } from "react";
import { Database, Filter, LayoutDashboard, Palette, Plus, Type } from "lucide-react";
import {
  Sidebar, SidebarContent, SidebarGroup, SidebarGroupAction, SidebarGroupContent,
  SidebarGroupLabel, SidebarHeader, SidebarInset, SidebarMenu, SidebarMenuBadge,
  SidebarMenuButton, SidebarMenuItem, SidebarMenuSkeleton, SidebarMenuSub,
  SidebarMenuSubButton, SidebarMenuSubItem, SidebarProvider, SidebarTrigger,
} from "@/components/ui/sidebar";
import { ClientOnly } from "../client-only";
import { VariantGrid, VariantRow } from "../variant-grid";

const ITEMS = [
  { label: "Overview", Icon: LayoutDashboard },
  { label: "Color", Icon: Palette },
  { label: "Typography", Icon: Type },
];

export default function SidebarDemo() {
  const [active, setActive] = useState("Color");
  const [activeSub, setActiveSub] = useState("Select");

  return (
    <VariantGrid>
      <VariantRow title="Inset layout">
        <SidebarProvider className="min-h-56 w-full max-w-md overflow-hidden rounded-lg border bg-sidebar">
          <Sidebar collapsible="none" variant="inset" className="w-56">
            <SidebarHeader className="px-3 text-sm font-medium">Foundations</SidebarHeader>
            <SidebarContent>
              <SidebarGroup>
                <SidebarGroupContent>
                  <SidebarMenu>
                    {ITEMS.map(({ label, Icon }) => (
                      <SidebarMenuItem key={label}>
                        <SidebarMenuButton
                          isActive={label === active}
                          onClick={() => setActive(label)}
                        >
                          <Icon size={16} />
                          {label}
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    ))}
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
            </SidebarContent>
          </Sidebar>
          <SidebarInset className="flex items-center p-4 text-sm text-muted-foreground">
            Canvas
          </SidebarInset>
        </SidebarProvider>
      </VariantRow>
      <VariantRow title="Grouped menu with badges and sub-items">
        <SidebarProvider className="min-h-64 w-full max-w-md overflow-hidden rounded-lg border">
          <Sidebar collapsible="none" className="w-60">
            <SidebarContent>
              <SidebarGroup>
                <SidebarGroupLabel>Components</SidebarGroupLabel>
                <SidebarGroupAction aria-label="Filter sections" className="right-9">
                  <Filter />
                </SidebarGroupAction>
                <SidebarGroupAction aria-label="Add component">
                  <Plus />
                </SidebarGroupAction>
                <SidebarGroupContent>
                  <SidebarMenu>
                    <SidebarMenuItem>
                      <SidebarMenuButton>
                        <Database size={16} />
                        Registry
                      </SidebarMenuButton>
                      <SidebarMenuBadge>12</SidebarMenuBadge>
                      <SidebarMenuSub>
                        <SidebarMenuSubItem>
                          <SidebarMenuSubButton
                            href="#"
                            isActive={activeSub === "Button"}
                            onClick={(event) => {
                              event.preventDefault();
                              setActiveSub("Button");
                            }}
                          >
                            Button
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                        <SidebarMenuSubItem>
                          <SidebarMenuSubButton
                            href="#"
                            isActive={activeSub === "Select"}
                            onClick={(event) => {
                              event.preventDefault();
                              setActiveSub("Select");
                            }}
                          >
                            Select
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                      </SidebarMenuSub>
                    </SidebarMenuItem>
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
            </SidebarContent>
          </Sidebar>
          <main className="flex flex-1 items-center p-4 text-sm text-muted-foreground">
            Canvas
          </main>
        </SidebarProvider>
      </VariantRow>
      <VariantRow title="Skeleton loading state">
        {/* The skeleton randomises its widths, so it cannot be prerendered. */}
        <ClientOnly>
        <SidebarProvider className="min-h-56 w-full max-w-md overflow-hidden rounded-lg border">
          <Sidebar collapsible="none" className="w-56">
            <SidebarContent>
              <SidebarGroup>
                <SidebarGroupLabel>Components</SidebarGroupLabel>
                <SidebarGroupContent>
                  <SidebarMenu>
                    {Array.from({ length: 4 }, (_, i) => (
                      <SidebarMenuItem key={i}>
                        <SidebarMenuSkeleton showIcon />
                      </SidebarMenuItem>
                    ))}
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
            </SidebarContent>
          </Sidebar>
          <main className="flex flex-1 items-center p-4 text-sm text-muted-foreground">
            Loading registry…
          </main>
        </SidebarProvider>
      </ClientOnly>
      </VariantRow>
      <VariantRow title="Icon rail">
        <SidebarProvider className="min-h-56 w-full max-w-xs overflow-hidden rounded-lg border">
          <Sidebar collapsible="none" className="w-14">
            <SidebarContent>
              <SidebarGroup>
                <SidebarGroupContent>
                  <SidebarMenu className="items-center">
                    {ITEMS.map(({ label, Icon }) => (
                      <SidebarMenuItem key={label} className="w-8">
                        <SidebarMenuButton className="justify-center" aria-label={label}>
                          <Icon size={16} />
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    ))}
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
            </SidebarContent>
          </Sidebar>
          <main className="flex flex-1 items-center justify-center p-4 text-sm text-muted-foreground">
            Canvas
          </main>
        </SidebarProvider>
      </VariantRow>
      <VariantRow title="Button variant & size">
        <SidebarProvider className="min-h-48 w-full max-w-sm overflow-hidden rounded-lg border">
          <Sidebar collapsible="none" className="w-full">
            <SidebarContent>
              <SidebarGroup>
                <SidebarGroupContent>
                  <SidebarMenu>
                    <SidebarMenuItem>
                      <SidebarMenuButton variant="default" size="default">
                        <Database size={16} />
                        Default, default
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                      <SidebarMenuButton variant="outline" size="sm">
                        <Database size={16} />
                        Outline, compact
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                      <SidebarMenuButton variant="outline" size="lg">
                        <Palette size={16} />
                        Outline, spacious
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
            </SidebarContent>
          </Sidebar>
        </SidebarProvider>
      </VariantRow>
      <VariantRow title="In context">
        <SidebarProvider className="min-h-64 w-full max-w-2xl overflow-hidden rounded-lg border">
          <Sidebar collapsible="none" className="w-56">
            <SidebarHeader className="px-3 text-sm font-medium">Acme</SidebarHeader>
            <SidebarContent>
              <SidebarGroup>
                <SidebarGroupLabel>Foundations</SidebarGroupLabel>
                <SidebarGroupContent>
                  <SidebarMenu>
                    {ITEMS.map(({ label, Icon }) => (
                      <SidebarMenuItem key={label}>
                        <SidebarMenuButton>
                          <Icon size={16} />
                          {label}
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    ))}
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
            </SidebarContent>
          </Sidebar>
          <main className="flex flex-1 items-center gap-2 p-4 text-sm">
            <SidebarTrigger />
            Canvas
          </main>
        </SidebarProvider>
      </VariantRow>
    </VariantGrid>
  );
}
