import { flushSync } from "react-dom";
import { prefersReducedMotion } from "./prefers-reduced-motion";

interface GlidingItem {
  key: string;
  el: HTMLElement;
}

const GLIDE = { id: "glide", duration: 200, easing: "ease-out" };

export function glide(
  currentItems: () => GlidingItem[],
  commit: () => void,
): void {
  if (prefersReducedMotion()) {
    commit();
    return;
  }

  const boxesBefore = new Map(
    currentItems().map(({ key, el }) => [key, el.getBoundingClientRect()]),
  );
  flushSync(commit);

  const settledItems = currentItems().filter(
    ({ el }) => !el.hasAttribute("data-dragging"),
  );
  for (const { el } of settledItems) stopGliding(el);
  const moves = settledItems.map(({ key, el }) => ({
    el,
    before: boxesBefore.get(key),
    after: el.getBoundingClientRect(),
  }));
  for (const { el, before, after } of moves) {
    if (before) glideFrom(el, before.x - after.x, before.y - after.y);
  }
}

function stopGliding(el: HTMLElement): void {
  el.getAnimations()
    .find(({ id }) => id === GLIDE.id)
    ?.cancel();
}

function glideFrom(el: HTMLElement, x: number, y: number): void {
  if (x === 0 && y === 0) return;
  el.animate(
    { transform: [`translate(${String(x)}px, ${String(y)}px)`, "none"] },
    GLIDE,
  );
}
