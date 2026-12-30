import type { Day } from "@/lib/week";
import { prefersReducedMotion } from "./prefers-reduced-motion";

const HIGHLIGHT_MILLISECONDS = 800;

export function daySectionId(day: Day): string {
  return `day-${day}`;
}

export function addTriggerId(day: Day): string {
  return `add-to-${day}`;
}

export function openAtDay(day: Day): void {
  sectionOf(day)?.scrollIntoView({ block: "start" });
}

export function pointOutDay(day: Day): void {
  const section = sectionOf(day);
  section?.scrollIntoView({
    behavior: prefersReducedMotion() ? "instant" : "smooth",
    block: "start",
  });
  section?.animate(
    { backgroundColor: ["var(--color-popover)", "var(--color-popover)", ""] },
    HIGHLIGHT_MILLISECONDS,
  );
}

function sectionOf(day: Day): HTMLElement | null {
  return document.getElementById(daySectionId(day));
}
