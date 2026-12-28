import { checkServer, mount, settle } from "@ui-sdk/core/testing";
import { expect, test } from "vitest";
import {
  weekBoard,
  type WeekBoardOptions,
} from "@/components/week-board/week-board";

const names = {
  dayNames: { mon: "Monday", tue: "Tuesday", wed: "Wednesday" },
  itemNames: { legs: "Leg day", core: "Core", stretch: "Stretch" },
};
const days = { mon: ["legs", "core"], tue: [], wed: ["stretch"] };

const markup = `<root>
  <day value="mon">
    <item value="legs"><handle aria-label="Move Leg day">≡</handle></item>
    <item value="core"><handle aria-label="Move Core">≡</handle></item>
  </day>
  <day value="tue"></day>
  <day value="wed">
    <item value="stretch"><handle aria-label="Move Stretch">≡</handle></item>
  </day>
</root>`;

function mountBoard(
  options: Partial<WeekBoardOptions> = {},
  boardMarkup = markup,
) {
  return mount(weekBoard, { days, ...names, ...options }, boardMarkup);
}

test.for([
  ["Space", "ArrowRight"],
  ["Enter", "ArrowRight"],
] as const)(
  "%s picks up a workout and drops it on another day",
  async ([grab, carry]) => {
    const board = mountBoard();
    try {
      await board.keys("Tab", grab, carry, grab);
      expect(board.changes.at(-1)).toMatchObject({
        key: "days",
        value: { mon: ["core"], tue: ["legs"], wed: ["stretch"] },
        source: "keyboard",
      });
      expect(board.announced.join(" ")).toContain("Tuesday");
      expect(board.announced.join(" ")).toContain("Leg day");
    } finally {
      board.unmount();
    }
  },
);

test("Down carries a workout past the end of a day into the next", async () => {
  const board = mountBoard();
  try {
    await board.keys("Tab", "Space", "ArrowDown", "ArrowDown", "Space");
    expect(board.changes.at(-1)).toMatchObject({
      value: { mon: ["core"], tue: ["legs"], wed: ["stretch"] },
    });
  } finally {
    board.unmount();
  }
});

test("Up carries a workout past the start of a day to the end of the one before", async () => {
  const board = mountBoard({
    days: { mon: ["legs", "core"], tue: [], wed: ["stretch"] },
  });
  try {
    await board.keys("Tab", "Tab", "Tab", "Space");
    await board.keys("ArrowUp", "ArrowUp", "Space");
    expect(board.changes.at(-1)).toMatchObject({
      value: { mon: ["legs", "core", "stretch"], tue: [], wed: [] },
    });
  } finally {
    board.unmount();
  }
});

test("Up moves the last workout of a day up within that day", async () => {
  const board = mountBoard(
    { days: { mon: ["stretch"], tue: ["legs", "core"] } },
    `<root>
      <day value="mon">
        <item value="stretch"><handle aria-label="Move Stretch">≡</handle></item>
      </day>
      <day value="tue">
        <item value="legs"><handle aria-label="Move Leg day">≡</handle></item>
        <item value="core"><handle aria-label="Move Core">≡</handle></item>
      </day>
    </root>`,
  );
  try {
    await board.keys("Tab", "Tab", "Tab", "Space", "ArrowUp", "Space");
    expect(board.changes.at(-1)).toMatchObject({
      value: { mon: ["stretch"], tue: ["core", "legs"] },
    });
  } finally {
    board.unmount();
  }
});

test("a workout stays put at either end of the week", async () => {
  const board = mountBoard();
  try {
    await board.keys("Tab", "Space", "ArrowUp", "Space");
    expect(board.changes).toEqual([]);
  } finally {
    board.unmount();
  }
});

test("Escape puts the workout back", async () => {
  const board = mountBoard();
  try {
    await board.keys("Tab", "Space", "ArrowRight", "Escape");
    await settle();
    expect(board.changes).toEqual([]);
    expect(board.state).toMatchObject({ days, moving: null });
  } finally {
    board.unmount();
  }
});

test("arrows do nothing until a workout is picked up", async () => {
  const board = mountBoard();
  try {
    await board.keys("Tab", "ArrowDown", "ArrowRight");
    expect(board.state.moving).toBeNull();
    expect(board.changes).toEqual([]);
  } finally {
    board.unmount();
  }
});

test("the picked-up workout and its day are marked", async () => {
  const board = mountBoard();
  try {
    await board.keys("Tab", "Space", "ArrowRight");
    expect(board.part("handle", "legs")?.getAttribute("aria-pressed")).toBe(
      "true",
    );
    expect(board.part("item", "legs")?.hasAttribute("data-moving")).toBe(true);
    expect(board.part("day", "tue")?.hasAttribute("data-target")).toBe(true);
    expect(board.part("day", "mon")?.hasAttribute("data-target")).toBe(false);
  } finally {
    board.unmount();
  }
});

test("arrows follow the reading direction", async () => {
  document.documentElement.dir = "rtl";
  const board = mountBoard();
  try {
    await board.keys("Tab", "Space", "ArrowLeft", "Space");
    expect(board.changes.at(-1)).toMatchObject({
      value: { mon: ["core"], tue: ["legs"], wed: ["stretch"] },
    });
  } finally {
    board.unmount();
    document.documentElement.removeAttribute("dir");
  }
});

test("renders on the server", () => {
  expect(() =>
    checkServer(weekBoard, { days, ...names }, markup),
  ).not.toThrow();
});
