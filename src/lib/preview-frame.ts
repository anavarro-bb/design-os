"use client";

/**
 * The preview renders inside a same-origin iframe, so the rendered component
 * tree the chrome reads — the layers panel, the inspector's live element, the
 * selection overlay — is in the frame's document, not in the chrome's own.
 * preview-canvas.tsx publishes the frame here as it mounts.
 *
 * What is published is the iframe *element*, not its document: the router
 * keeps a navigated-away page mounted but hidden, iframe and all, so "the
 * first iframe in the document" is not necessarily the live one, and a
 * document captured once goes stale the moment its frame navigates. Reading
 * contentDocument on each call always gives whatever the live frame holds now.
 */
let frame: HTMLIFrameElement | null = null;

export function setPreviewFrame(next: HTMLIFrameElement) {
  frame = next;
}

/** Only the frame that published clears it — never a sibling tearing down. */
export function clearPreviewFrame(previous: HTMLIFrameElement) {
  if (frame === previous) frame = null;
}

/** The live preview iframe, for whoever needs the element itself. */
export function previewFrame(): HTMLIFrameElement | null {
  return frame;
}

/** The document the preview rendered into, or this one while no frame is up. */
export function previewDocument(): Document {
  return frame?.contentDocument ?? document;
}
