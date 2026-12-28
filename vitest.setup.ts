import { fc } from "@fast-check/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach, vi } from "vitest";

declare global {
  var __UI_SDK_STRICT__: boolean | undefined;
}

// Same inputs every run, so an unrelated PR can't fail at random
fc.configureGlobal({ seed: 1 });

// Turns ui-sdk's development warnings into test failures
globalThis.__UI_SDK_STRICT__ = true;

// jsdom has no layout, top layer or media queries, which ui-sdk's popups use
Object.assign(HTMLElement.prototype, {
  showPopover: vi.fn(),
  hidePopover: vi.fn(),
});
Object.assign(Element.prototype, {
  getAnimations: () => [],
  scrollIntoView: vi.fn(),
  checkVisibility: () => true,
  getClientRects: () => [],
});
Object.assign(document, {
  elementFromPoint: () => null,
  elementsFromPoint: () => [],
});
document.head.append(
  Object.assign(document.createElement("style"), {
    textContent: "[popover] { display: block !important }",
  }),
);
vi.stubGlobal(
  "ResizeObserver",
  class {
    observe = vi.fn();
    unobserve = vi.fn();
    disconnect = vi.fn();
  },
);
vi.stubGlobal("matchMedia", (query: string) => ({
  matches: query.includes("reduced-motion"),
  media: query,
  addEventListener: vi.fn(),
  removeEventListener: vi.fn(),
}));

afterEach(() => {
  cleanup();
  localStorage.clear();
});
