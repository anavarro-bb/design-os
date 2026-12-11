"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

const POSITIONS = [
  { ticker: "VOO", name: "Vanguard S&P 500 ETF", held: "112 SHARES · JAN 2021", kind: "ETF", value: "$48,230.40" },
  { ticker: "VIG", name: "Vanguard Dividend Appreciation", held: "450 SHARES · MAR 2022", kind: "ETF", value: "$26,033.79" },
  { ticker: "AAPL", name: "Apple Inc.", held: "85 SHARES · NOV 2020", kind: "Stock", value: "$18,488.90" },
];

/** Which toggle each position's asset class answers to. */
const CLASS_OF = { Stock: "stocks", ETF: "etfs", REIT: "reits" } as const;

const CLASSES = [
  { value: "stocks", label: "Stocks" },
  { value: "etfs", label: "ETFs" },
  { value: "reits", label: "REITs" },
];

const ALL_CLASSES = CLASSES.map((c) => c.value);

/** Filterable holdings list: search, asset-class toggles, then the positions.
 *  Search and toggles stack because the board's columns are ~230px wide — on
 *  one row the input collapses to its icon. */
export function HoldingsSearch() {
  const [query, setQuery] = useState("");
  const [classes, setClasses] = useState<string[]>(ALL_CLASSES);

  const needle = query.trim().toLowerCase();
  // No class selected reads as "no class filter", so clearing the toggles never
  // empties the card.
  const shown = POSITIONS.filter(
    (position) =>
      (classes.length === 0 || classes.includes(CLASS_OF[position.kind as keyof typeof CLASS_OF])) &&
      (needle === "" ||
        position.ticker.toLowerCase().includes(needle) ||
        position.name.toLowerCase().includes(needle)),
  );

  return (
    <Card>
      <CardContent className="space-y-3">
        <InputGroup>
          <InputGroupAddon>
            <Search />
          </InputGroupAddon>
          <InputGroupInput
            placeholder="Search holdings or tickers..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </InputGroup>
        {/* `multiple`: the three classes are independent filters, so the list can
            show every kind at rest and each chip narrows it on its own. */}
        <ToggleGroup
          multiple
          value={classes}
          onValueChange={(value: string[]) => setClasses(value)}
          className="w-full"
        >
          {CLASSES.map((assetClass) => (
            <ToggleGroupItem key={assetClass.value} value={assetClass.value} className="flex-1">
              {assetClass.label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        {shown.map((position) => (
          <div key={position.ticker} className="space-y-2 rounded-lg border p-3">
            <div className="flex items-center gap-2">
              <span className="bg-muted grid size-8 shrink-0 place-items-center rounded-full text-[0.625rem] font-medium">
                {position.ticker}
              </span>
              <p className="min-w-0 flex-1 truncate text-sm font-medium">{position.name}</p>
              <Badge variant="outline" className="shrink-0">
                {position.kind}
              </Badge>
            </div>
            <div className="flex items-end justify-between gap-2">
              <p className="text-muted-foreground text-xs">{position.held}</p>
              <p className="shrink-0 text-sm font-medium tabular-nums">{position.value}</p>
            </div>
          </div>
        ))}
        {shown.length === 0 ? (
          <p className="text-muted-foreground py-2 text-xs">No holdings match this filter.</p>
        ) : null}
      </CardContent>
    </Card>
  );
}
