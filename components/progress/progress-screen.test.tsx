import { render, screen, within } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { beforeEach, expect, test, vi } from "vitest";
import { ProgressScreen } from "@/components/progress/progress-screen";
import { readWorkoutData } from "@/lib/workout-store";

const user = userEvent.setup();

beforeEach(() => {
  vi.useFakeTimers({
    toFake: ["Date"],
    now: new Date("2026-12-30T10:00:00"),
  });
  render(<ProgressScreen />);
});

function chart() {
  return within(screen.getByRole("listbox", { name: "Minutes done each day" }));
}

test("each day says what was done, by type", () => {
  expect(chart().getAllByRole("option")).toHaveLength(14);
  expect(
    chart().getByRole("option", {
      name: "Monday 28 December: Lower body 28 min, Stretching 10 min",
    }),
  ).toBeTruthy();
  expect(
    chart().getByRole("option", { name: "Friday 1 January: nothing done" }),
  ).toBeTruthy();
});

test("arrow keys move through days and show their workouts", async () => {
  await user.click(chart().getByRole("option", { selected: true }));
  await user.keyboard("{ArrowLeft}{ArrowLeft}");
  const details = within(screen.getByRole("region", { name: "Chosen day" }));
  expect(details.getByRole("heading").textContent).toBe("Monday 28 December");
  expect(details.getAllByRole("listitem")).toHaveLength(2);
});

test("filtering by type changes the total and the chart", async () => {
  await user.click(screen.getByRole("button", { name: "Lower body" }));
  expect(
    chart().getByRole("option", {
      name: "Monday 28 December: Lower body 28 min",
    }),
  ).toBeTruthy();
  expect(screen.getAllByRole("meter")).toHaveLength(1);
  expect(screen.getByText("Nothing of the chosen types.")).toBeTruthy();
});

test("the period changes, and there is nothing later than now", async () => {
  await user.click(screen.getByRole("radio", { name: "4 weeks" }));
  expect(chart().getAllByRole("option")).toHaveLength(28);
  const later = screen.getByRole("button", { name: "Later" });
  expect(later.getAttribute("aria-disabled")).toBe("true");
  await user.click(screen.getByRole("button", { name: "Earlier" }));
  expect(later.hasAttribute("aria-disabled")).toBe(false);
  expect(screen.getByText("9 Nov – 6 Dec")).toBeTruthy();
});

test("the weekly goal moves in quarter hours from the keyboard", async () => {
  screen.getByRole("slider", { name: "Weekly goal" }).focus();
  await user.keyboard("{ArrowRight}");
  expect(readWorkoutData().weeklyGoalMinutes).toBe(195);
});

test("bars name what was not done once it is shown", async () => {
  await user.click(
    screen.getByRole("switch", { name: "Show workouts I haven’t done" }),
  );
  expect(
    chart().getByRole("option", {
      name: "Thursday 31 December: Stretching 18 min not done",
    }),
  ).toBeTruthy();
});
