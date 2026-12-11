"use client";

import { useState } from "react";
import { Sun, Thermometer } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";

const SCENES = ["Cooking", "Dining", "Nightlight", "Focus"];

const LEVELS = [
  { label: "Brightness", value: 72, Icon: Sun },
  { label: "Color Temp", value: 45, Icon: Thermometer },
];

export function KitchenIsland() {
  const [scene, setScene] = useState(SCENES[0]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Kitchen Island</CardTitle>
        <CardDescription>Hue Color Ambient</CardDescription>
        <CardAction>
          <Switch aria-label="Kitchen Island" defaultChecked />
        </CardAction>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-wrap gap-1.5">
          {/* The chips pick the active scene, so they render as buttons. */}
          {SCENES.map((name) => (
            <Badge
              key={name}
              variant={name === scene ? "default" : "outline"}
              render={<button type="button" />}
              aria-pressed={name === scene}
              onClick={() => setScene(name)}
            >
              {name}
            </Badge>
          ))}
        </div>
        {LEVELS.map(({ label, value, Icon }) => (
          <div key={label} className="flex items-center gap-2">
            <span className="text-muted-foreground flex shrink-0 items-center gap-1.5 text-xs">
              <Icon size={14} strokeWidth={1.75} />
              {label}
            </span>
            <Slider defaultValue={[value]} aria-label={label} className="flex-1" />
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
