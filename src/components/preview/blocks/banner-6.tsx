"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function Banner6() {
  const [visible, setVisible] = useState(true);
  if (!visible) return null;
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t bg-card px-4 py-3 text-sm">
      <p className="text-muted-foreground max-w-sm text-pretty">
        We use cookies to remember your token preferences across sessions.
      </p>
      <div className="flex gap-2">
        <Button size="sm" variant="ghost" onClick={() => setVisible(false)}>
          Decline
        </Button>
        <Button size="sm" onClick={() => setVisible(false)}>
          Accept
        </Button>
      </div>
    </div>
  );
}
