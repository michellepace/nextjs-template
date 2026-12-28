import { act, render, screen, within } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { beforeEach, expect, test, vi } from "vitest";
import { addWorkoutDrawer } from "@/components/add-workout/add-workout-controller";
import { AddWorkoutSheet } from "@/components/add-workout/add-workout-sheet";
import { Toasts } from "@/components/shell/toasts";
import { unavailableVideoId } from "@/lib/mock-data";
import { readWorkoutData, updateWorkoutData } from "@/lib/workout-store";
import { removeFromLibrary } from "@/lib/workouts";

const today = "2026-12-30";
const user = userEvent.setup();

beforeEach(() => {
  vi.useFakeTimers({ toFake: ["Date"], now: new Date(`${today}T10:00:00`) });
});

async function openSheet(date: string | null) {
  render(
    <>
      <AddWorkoutSheet />
      <Toasts />
    </>,
  );
  act(() => void addWorkoutDrawer.open({ payload: { date } }));
  return screen.findByRole("dialog", { name: "Add a workout" });
}

test("several library workouts go onto the chosen day at once", async () => {
  const sheet = within(await openSheet("2027-01-03"));
  const before = readWorkoutData().sessions.length;

  expect(
    sheet.getByRole("button", { name: "Choose a workout" }),
  ).toHaveProperty("disabled", true);
  await user.type(sheet.getByLabelText("Search your library"), "pilates");
  const options = sheet.getAllByRole("option");
  expect(options).toHaveLength(2);
  for (const option of options) await user.click(option);
  await user.click(sheet.getByRole("button", { name: "Add 2 workouts" }));

  const added = readWorkoutData().sessions.slice(before);
  expect(added.map(({ date, done }) => ({ date, done }))).toEqual([
    { date: "2027-01-03", done: false },
    { date: "2027-01-03", done: false },
  ]);
});

test("a search with no matches says so", async () => {
  const sheet = within(await openSheet(today));
  await user.type(sheet.getByLabelText("Search your library"), "rowing");
  expect(sheet.getByText(/Nothing in your library matches/)).toBeTruthy();
});

test("an empty or unusable link explains what to do", async () => {
  const sheet = within(await openSheet(null));
  const field = sheet.getByRole("textbox", { name: "YouTube link" });

  await user.click(sheet.getByRole("button", { name: "Save to library" }));
  expect(sheet.getByText(/isn’t a YouTube video link/)).toBeTruthy();
  expect(field.getAttribute("aria-invalid")).toBe("true");

  await user.type(field, `https://youtu.be/${unavailableVideoId}`);
  expect(
    await sheet.findByText(/can’t find that video/, {}, { timeout: 2000 }),
  ).toBeTruthy();
});

test("a new link is looked up, categorised and saved", async () => {
  const sheet = within(await openSheet(null));
  await user.type(
    sheet.getByRole("textbox", { name: "YouTube link" }),
    "https://youtu.be/dQw4w9WgXcQ",
  );
  expect(
    await sheet.findByText(/Leg Day Express/, {}, { timeout: 2000 }),
  ).toBeTruthy();
  const guessed = sheet.getByRole("radio", { name: "Lower body" });
  expect(guessed.getAttribute("aria-checked")).toBe("true");

  await user.click(sheet.getByRole("radio", { name: "HIIT" }));
  await user.click(sheet.getByRole("button", { name: "Save to library" }));
  expect(readWorkoutData().workouts[0]).toMatchObject({
    id: "dQw4w9WgXcQ",
    type: "hiit",
    inLibrary: true,
  });
});

test("adding a removed workout back keeps its title and history", async () => {
  const [workout] = readWorkoutData().workouts;
  if (!workout) throw new Error("The mock library is empty");
  updateWorkoutData((data) => removeFromLibrary(data, workout.id));
  const sheet = within(await openSheet(null));
  await user.type(
    sheet.getByRole("textbox", { name: "YouTube link" }),
    `https://youtu.be/${workout.id}`,
  );
  await user.click(sheet.getByRole("button", { name: "Save to library" }));
  expect(
    readWorkoutData().workouts.find(({ id }) => id === workout.id),
  ).toMatchObject({
    title: workout.title,
    type: workout.type,
    inLibrary: true,
  });
});
