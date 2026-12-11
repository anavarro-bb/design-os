"use client";

/**
 * When it is safe to rewrite what the preview rendered.
 *
 * Every /frame route with a dynamic hole is streamed, so React hydrates the
 * document in more than one pass: an effect in the shell runs while the
 * streamed content below it is still being hydrated. Rewriting what React
 * rendered in that window makes hydration find a DOM it did not render and
 * throw the tree away — measured as error #418 on /frame/overview and
 * /frame/style — so the marker overrides wait until the document is complete
 * and the frame after that has passed. (The icon set needs no such gate: it
 * only adds a stylesheet of its own, and nothing React rendered is touched.)
 */
export const documentReady = () => document.readyState === "complete";

/** Runs `job` once the document is complete; returns its canceller. */
export function whenDocumentReady(job: () => void): () => void {
  let frame = 0;
  const queue = () => {
    frame = requestAnimationFrame(job);
  };
  if (documentReady()) {
    queue();
    return () => cancelAnimationFrame(frame);
  }
  window.addEventListener("load", queue, { once: true });
  return () => {
    window.removeEventListener("load", queue);
    if (frame) cancelAnimationFrame(frame);
  };
}
