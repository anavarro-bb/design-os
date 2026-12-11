"use client";

import { useEffect } from "react";
import { spaceHeld, startPan } from "@/lib/canvas-pan";
import {
  clearLayerSelection,
  hoverLayerFromElement,
  selectLayerFromElement,
} from "@/lib/layer-selection";

const isTyping = (target: EventTarget | null) => {
  const element = target as HTMLElement | null;
  if (!element) return false;
  return /^(INPUT|TEXTAREA|SELECT)$/.test(element.tagName) || element.isContentEditable === true;
};

/**
 * The canvas gestures, for the surface that now renders inside the preview
 * frame. Events raised in the frame never reach the chrome's own listeners, so
 * this selects layers here — the selection store is shared across both realms
 * — and replays the gestures the chrome owns on the chrome's own targets:
 * keystrokes on its window ("C" for comment mode, ⌘ + / − / 0 / 1 for zoom,
 * Space for panning) and a pinch or ⌘-scroll on the canvas element.
 *
 * A Space-drag or middle-drag started here is not replayed either: it drives
 * the chrome's scroll element directly, through the same startPan the chrome's
 * own handler calls. Two-finger scrolling needs nothing — an unscrollable
 * frame chains its scroll out to the canvas.
 */
export function FrameBridge() {
  useEffect(() => {
    const chrome = window.parent;
    const canvas = window.frameElement?.closest<HTMLElement>("[data-canvas-frame]") ?? null;

    // "⌘-click an element on the canvas."
    const onClick = (event: MouseEvent) => {
      if (!event.metaKey && !event.ctrlKey) return;
      const target = (event.target as HTMLElement | null)?.closest<HTMLElement>("[data-slot]");
      if (!target) return;
      event.preventDefault();
      selectLayerFromElement(target);
    };

    // "⌘ Enter selects it, Escape clears" — plus the chrome's own shortcuts,
    // which are listening on a window this document's keystrokes never reach.
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        clearLayerSelection();
      } else if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
        const target = (document.activeElement as HTMLElement | null)?.closest<HTMLElement>(
          "[data-slot]",
        );
        if (target) {
          event.preventDefault();
          selectLayerFromElement(target);
        }
      }
      if (isTyping(event.target)) return;
      chrome.dispatchEvent(new KeyboardEvent("keydown", keyInit(event)));
    };

    const onKeyUp = (event: KeyboardEvent) => {
      if (isTyping(event.target)) return;
      chrome.dispatchEvent(new KeyboardEvent("keyup", keyInit(event)));
    };

    // "Pinch or ⌘-scroll zooms toward the pointer." A plain scroll is left
    // alone: it chains out of this frame and pans the canvas by itself.
    const onWheel = (event: WheelEvent) => {
      if (!event.metaKey && !event.ctrlKey) return;
      event.preventDefault();
      canvas?.dispatchEvent(
        new WheelEvent("wheel", {
          deltaY: event.deltaY,
          deltaX: event.deltaX,
          ctrlKey: event.ctrlKey,
          metaKey: event.metaKey,
          bubbles: true,
          cancelable: true,
        }),
      );
    };

    // "Space-drag or middle-drag pans", over the preview as well: the pointer
    // events stay in this realm, so the gesture is driven on the chrome's own
    // scroll element, and startPan follows the pointer in both realms so the
    // drag survives leaving the frame. Space-held is the chrome's state, set
    // by the keydown replayed above — a space typed into a demo's input is not
    // replayed, so it cannot arm a pan, and a focused button still gets its
    // own Space, which is a key event this never touches. Capture phase: a
    // demo that stops pointerdown from propagating must not kill the gesture.
    const onPointerDown = (event: PointerEvent) => {
      if (!canvas) return;
      if (event.button !== 1 && !spaceHeld()) return;
      event.preventDefault();
      startPan(canvas, event, (grabbing) => {
        const cursor = grabbing ? "grabbing" : "";
        document.documentElement.style.cursor = cursor;
        canvas.style.cursor = cursor;
      });
    };

    // The reference annotates the element under the pointer, not only the
    // selected one. pointerover bubbles and nothing here is cancelled or made
    // untargetable, so the demos' own buttons, inputs, sliders and selects keep
    // every event of their own. Moving onto anything that is not a layer clears
    // the annotation; pointerleave covers leaving the frame for the chrome.
    const onPointerOver = (event: PointerEvent) => {
      const target = (event.target as HTMLElement | null)?.closest<HTMLElement>("[data-slot]");
      hoverLayerFromElement(target ?? null);
    };
    const onPointerLeave = () => hoverLayerFromElement(null);

    document.addEventListener("click", onClick);
    document.addEventListener("pointerdown", onPointerDown, { capture: true });
    document.addEventListener("pointerover", onPointerOver);
    document.addEventListener("pointerleave", onPointerLeave);
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("keyup", onKeyUp);
    document.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("pointerdown", onPointerDown, { capture: true });
      document.removeEventListener("pointerover", onPointerOver);
      document.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("keyup", onKeyUp);
      document.removeEventListener("wheel", onWheel);
    };
  }, []);

  return null;
}

const keyInit = (event: KeyboardEvent): KeyboardEventInit => ({
  key: event.key,
  code: event.code,
  metaKey: event.metaKey,
  ctrlKey: event.ctrlKey,
  shiftKey: event.shiftKey,
  altKey: event.altKey,
  bubbles: true,
  cancelable: true,
});
