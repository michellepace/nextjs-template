import {
  createChange,
  createTransfer,
  definePrimitive,
  elements,
  type ChangeDetails,
  type TransferDraft,
  type TransferLists,
  type TransferReason,
} from "@ui-sdk/core";
import { glide } from "@/components/week-board/glide";

export interface WeekBoardOptions {
  days: TransferLists;
  onDaysChange?: (
    days: TransferLists,
    details: ChangeDetails<TransferReason>,
  ) => void;
  dayNames: Record<string, string>;
  itemNames: Record<string, string>;
}

interface WeekBoardState {
  days: TransferLists;
  moving: TransferDraft | null;
}

export const weekBoard = definePrimitive({
  name: "week-board",
  options: {
    days: "value",
    onDaysChange: "callback",
    dayNames: "value",
    itemNames: "value",
  },
  controlled: ["days"],
  state: (options: WeekBoardOptions): WeekBoardState => ({
    days: options.days,
    moving: null,
  }),
  sync: (options) => ({ days: options.days }),
  api: (context) => {
    const change = createChange(context);
    const transfer = createTransfer<WeekBoardState>(context, {
      key: "days",
      draft: "moving",
      set: (value, details) => change("days", value, details),
      label: (item) => context.options().itemNames[item],
      listLabel: (day) => context.options().dayNames[day],
      step: (commit) => glide(() => elements(context, "item"), commit),
    });

    function carryPastEdge(event: KeyboardEvent, item: string): boolean {
      const draft = context.store.get().moving;
      if (!draft || !["ArrowUp", "ArrowDown"].includes(event.key)) return false;
      const days = Object.keys(draft.lists);
      const dayIndex = days.findIndex((day) =>
        draft.lists[day]?.includes(item),
      );
      const items = draft.lists[days[dayIndex] ?? ""] ?? [];
      const goesUp = event.key === "ArrowUp";
      if (items.at(goesUp ? 0 : -1) !== item) return false;
      const nextDay = days[dayIndex + (goesUp ? -1 : 1)];
      if (nextDay === undefined) return false;
      event.preventDefault();
      transfer.moveTo(
        nextDay,
        goesUp ? (draft.lists[nextDay]?.length ?? 0) : 0,
      );
      return true;
    }

    return {
      transfer,
      keydown: (event: KeyboardEvent, item: string) =>
        carryPastEdge(event, item) || transfer.keydown(event, item),
    };
  },
  slots: (slot) => ({
    root: slot<object, { days: TransferLists; isMoving: boolean }>({
      role: "group",
      state: (state, { api }) => ({
        days: api.transfer.lists(state),
        isMoving: state.moving !== null,
      }),
      attrs: (state) => ({
        "data-moving": state.moving ? "" : undefined,
      }),
    }),
    day: slot<{ value: string }>({
      role: "list",
      props: { value: "string" },
      attrs: (state, { key }) => ({
        "data-target":
          state.moving?.lists[key]?.includes(state.moving.key) === true
            ? ""
            : undefined,
      }),
      bind: (el, { api, key }) => api.transfer.bindList(el, key),
    }),
    item: slot<{ value: string }>({
      role: "listitem",
      props: { value: "string" },
      attrs: (state, { api, key }) => ({
        "data-moving": api.transfer.moving(state, key) ? "" : undefined,
        "data-dragging": api.transfer.dragging(state, key) ? "" : undefined,
      }),
      bind: (el, { api, key }) => api.transfer.bindItem(el, key),
    }),
    handle: slot<{ value?: string }>({
      role: "button",
      focus: "native",
      props: { value: { kind: "string", from: "item", required: true } },
      attrs: (state, { api, key }) => ({
        type: "button",
        "aria-pressed": String(api.transfer.moving(state, key)),
      }),
      press: { none: "Space and Enter pick up and drop in on.keydown." },
      on: {
        keydown: (event, { api, key }) => {
          api.keydown(event, key);
        },
        pointerdown: (event, { api, key }) =>
          api.transfer.pointerdown(event, key),
      },
    }),
  }),
  agent: { actions: [] },
});
