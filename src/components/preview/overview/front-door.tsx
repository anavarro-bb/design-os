"use client";

import { useState } from "react";
import { Lock, LockOpen } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function FrontDoor() {
  const [locked, setLocked] = useState(true);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Front Door</CardTitle>
        <CardDescription>Smart Lock Pro</CardDescription>
        <CardAction>
          {/* The lock state is the control, not a readout: tapping it throws the bolt. */}
          <button
            type="button"
            aria-pressed={locked}
            onClick={() => setLocked((previous) => !previous)}
            className="text-muted-foreground hover:text-foreground flex items-center gap-1.5 rounded-sm text-xs transition-colors"
          >
            {locked ? "Locked" : "Unlocked"}
            {locked ? (
              <Lock size={12} strokeWidth={1.75} />
            ) : (
              <LockOpen size={12} strokeWidth={1.75} />
            )}
          </button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <div
          className="bg-muted relative aspect-video rounded-lg"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, var(--border) 0 4px, transparent 4px 10px)",
          }}
        >
          <Badge variant="destructive" className="absolute top-2 right-2">
            Live
          </Badge>
        </div>
      </CardContent>
    </Card>
  );
}
