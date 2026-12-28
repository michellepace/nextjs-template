import { render, screen, waitFor, within } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { beforeEach, expect, test } from "vitest";
import { LibraryScreen } from "@/components/library/library-screen";
import { Toasts } from "@/components/shell/toasts";
import { libraryWorkouts } from "@/lib/workouts";
import { readWorkoutData } from "@/lib/workout-store";

const user = userEvent.setup();
const title = "Arms and Shoulders Finisher";

beforeEach(() => {
  render(
    <>
      <LibraryScreen />
      <Toasts />
    </>,
  );
});

function titles(): string[] {
  return screen
    .getAllByRole("heading", { level: 2 })
    .map((heading) => heading.textContent);
}

function titlesInLibrary(): string[] {
  return libraryWorkouts(readWorkoutData()).map((workout) => workout.title);
}

test("type filters add up, and combine with search", async () => {
  await user.click(screen.getByRole("button", { name: "HIIT" }));
  expect(titles()).toHaveLength(2);
  await user.click(screen.getByRole("button", { name: "Pilates" }));
  expect(titles()).toHaveLength(4);
  await user.type(screen.getByLabelText("Search library"), "rowing");
  expect(screen.getByText("No workouts match.")).toBeTruthy();

  await user.click(
    screen.getByRole("button", { name: "Clear search and filters" }),
  );
  expect(titles()).toHaveLength(libraryWorkouts(readWorkoutData()).length);
  expect(document.activeElement).toBe(screen.getByLabelText("Search library"));
});

test("the shortest workouts can come first", async () => {
  await user.click(screen.getByRole("combobox", { name: "Sort by" }));
  await user.click(
    await screen.findByRole("option", { name: "Shortest first" }),
  );
  expect(titles()[0]).toContain("Ten Minute Stretch");
});

async function chooseRemove(answer: string) {
  await user.click(
    screen.getByRole("button", { name: `Options for ${title}` }),
  );
  await user.click(await screen.findByRole("menuitem", { name: /Remove/ }));
  const dialog = within(await screen.findByRole("alertdialog"));
  await user.click(dialog.getByRole("button", { name: answer }));
}

test("removing asks first, and can be undone", async () => {
  const plannedBefore = readWorkoutData().sessions.length;

  await chooseRemove("Keep it");
  expect(titlesInLibrary()).toContain(title);

  await chooseRemove("Remove");
  await waitFor(() => expect(titlesInLibrary()).not.toContain(title));
  expect(readWorkoutData().sessions.length).toBeLessThan(plannedBefore);

  await user.click(await screen.findByRole("button", { name: "Undo" }));
  expect(titlesInLibrary()).toContain(title);
  expect(readWorkoutData().sessions).toHaveLength(plannedBefore);
});

test("the menu changes a workout's type", async () => {
  await user.click(
    screen.getByRole("button", { name: `Options for ${title}` }),
  );
  await user.click(await screen.findByRole("menuitemradio", { name: "HIIT" }));
  const changed = readWorkoutData().workouts.find(
    (workout) => workout.title === title,
  );
  expect(changed?.type).toBe("hiit");
  expect(await screen.findByText("Changed to HIIT")).toBeTruthy();
});
