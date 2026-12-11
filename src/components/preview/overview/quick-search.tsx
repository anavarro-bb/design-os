"use client";

import { CreditCard, FileText, PiggyBank, Search, Users } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Command, CommandGroup, CommandItem, CommandList, CommandShortcut,
} from "@/components/ui/command";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { Kbd } from "@/components/ui/kbd";

export function QuickSearch() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick Search</CardTitle>
        <CardDescription>Jump to any record or run a command.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <InputGroup>
          <InputGroupAddon>
            <Search />
          </InputGroupAddon>
          <InputGroupInput placeholder="Search invoices, clients, members..." readOnly />
          <InputGroupAddon align="inline-end">
            <Kbd>⌘K</Kbd>
          </InputGroupAddon>
        </InputGroup>
        <Command className="rounded-lg border">
          <CommandList>
            <CommandGroup heading="Suggested">
              <CommandItem>
                <FileText /> View Recent Invoices
                <CommandShortcut>⌘I</CommandShortcut>
              </CommandItem>
              <CommandItem>
                <Users /> Manage Team Members
                <CommandShortcut>⌘T</CommandShortcut>
              </CommandItem>
              <CommandItem>
                <PiggyBank /> Open Savings Targets
                <CommandShortcut>⌘S</CommandShortcut>
              </CommandItem>
              <CommandItem>
                <CreditCard /> Review Payout Threshold
                <CommandShortcut>⌘P</CommandShortcut>
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </CardContent>
    </Card>
  );
}
