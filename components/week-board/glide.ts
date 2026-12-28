import { flushSync } from "react-dom";

interface GlidingItem {
  key: string;
  el: HTMLElement;
}

const glideId = "glide";

export function glide(items: () => GlidingItem[], commit: () => void): void {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    commit();
    return;
  }
  const before = new Map(
    items().map(({ key, el }) => [key, el.getBoundingClientRect()]),
  );
  flushSync(commit);
  for (const { key, el } of items()) {
    if (el.hasAttribute("data-dragging")) continue;
    el.getAnimations()
      .find(({ id }) => id === glideId)
      ?.cancel();
    const from = before.get(key);
    if (!from) continue;
    const to = el.getBoundingClientRect();
    const x = from.x - to.x;
    const y = from.y - to.y;
    if (x === 0 && y === 0) continue;
    el.animate([{ translate: `${String(x)}px ${String(y)}px` }, {}], {
      id: glideId,
      duration: 220,
      easing: "cubic-bezier(0.2, 0.8, 0.2, 1)",
    });
  }
}
