import type { Plan } from "../plan";
import { type Day, shiftWeeks, weekContaining } from "../week";

const lastWeekVideoIds = [
  ["ULaHobGQkJE"],
  ["isemk05sW_k"],
  ["Gzp8IA2vW_Q", "7KSoWzbznhk"],
  [],
  ["_t8fJffsZzk"],
  ["2NbL_byl370", "GPuu0DWbO0A"],
  [],
];

const thisWeekVideoIds = [
  ["VM67duRnhMI", "7KSoWzbznhk"],
  ["-XAJ25OufpE"],
  ["zBTz636KeMA", "_t8fJffsZzk", "7KSoWzbznhk"],
  ["GPuu0DWbO0A"],
  ["BkOCzxS37aw", "U-js_ifUW6E"],
  ["mHJq2Izisb8", "qnLAXQavkfo", "7KSoWzbznhk"],
  [],
];

export function createSamplePlan(today: Day): Plan {
  return {
    ...planWeek(shiftWeeks(today, -1), lastWeekVideoIds, today),
    ...planWeek(today, thisWeekVideoIds, today),
  };
}

function planWeek(
  dayInWeek: Day,
  videoIdsByWeekday: readonly (readonly string[])[],
  today: Day,
): Plan {
  return Object.fromEntries(
    weekContaining(dayInWeek).map((day, weekday) => [
      day,
      (videoIdsByWeekday[weekday] ?? []).map((videoId, index) => ({
        id: `sample-${day}-${String(index)}`,
        videoId,
        done: day < today,
      })),
    ]),
  );
}
