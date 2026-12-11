"use client";

import { realmStore } from "./realm-store";

/**
 * Space-held, shared with the preview frame's realm rather than kept in a ref:
 * a gesture can start inside the frame, and whichever realm sees the keyup has
 * to end it for both. The frame replays its own keystrokes on the chrome's
 * window (see frame-bridge.tsx), so the chrome's listener is the only writer
 * and a space typed into a demo's input — which is not replayed — never arms a
 * pan.
 */
const space = realmStore("canvas-space", false);

export const setSpaceHeld = (held: boolean) => space.set(held);
export const spaceHeld = () => space.get();

/**
 * "Space-drag or middle-drag pans." Drives the canvas's own scroll element for
 * one drag, from wherever the gesture started: the chrome's margins, or the
 * preview frame, whose pointer events never reach the canvas.
 *
 * The delta is read in screen coordinates — the one frame of reference both
 * realms share. A client coordinate inside the frame is in the frame's own
 * pixels, which the canvas's `zoom` magnifies, so at 50% zoom it would pan the
 * board at twice the pointer's speed.
 *
 * Both windows are listened to so the drag survives the pointer crossing the
 * frame's edge: each move is raised in exactly one of them, and either one
 * resolves to the same absolute scroll.
 */
export function startPan(
  element: HTMLElement,
  start: { screenX: number; screenY: number },
  onGrabbing: (grabbing: boolean) => void,
) {
  const left = element.scrollLeft;
  const top = element.scrollTop;
  const realms = window.parent === window ? [window] : [window, window.parent];
  onGrabbing(true);
  const move = (next: PointerEvent) => {
    element.scrollLeft = left - (next.screenX - start.screenX);
    element.scrollTop = top - (next.screenY - start.screenY);
  };
  const stop = () => {
    onGrabbing(false);
    for (const realm of realms) {
      realm.removeEventListener("pointermove", move);
      realm.removeEventListener("pointerup", stop);
    }
  };
  for (const realm of realms) {
    realm.addEventListener("pointermove", move);
    realm.addEventListener("pointerup", stop);
  }
}
