"use client";

import { useState } from "react";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";

/** The shade's resting position: drawn partway down. */
const DRAWN = 58;

/** A live roller shade: the slider carries the drag, the filled block follows it,
 *  and the header reports the position. */
export function LivingRoom() {
  const [drawn, setDrawn] = useState(DRAWN);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Living Room</CardTitle>
        <CardDescription>Roller Shades</CardDescription>
        <CardAction>
          <span className="text-muted-foreground text-xs tabular-nums">{drawn}%</span>
        </CardAction>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="bg-muted h-40 overflow-hidden rounded-lg border">
          <div
            className="bg-muted-foreground/70 w-full rounded-b-sm"
            style={{ height: `${drawn}%` }}
          />
        </div>
        <Slider
          aria-label="Shade position"
          value={[drawn]}
          onValueChange={(value) => setDrawn(typeof value === "number" ? value : value[0])}
        />
      </CardContent>
    </Card>
  );
}
