import {
  type ChangeDetails,
  createChange,
  createTransfer,
  css,
  definePrimitive,
  elements,
  live,
  type TransferDraft,
  type TransferLists,
  type TransferReason,
} from "@ui-sdk/core";
import { glide } from "./glide";
import { createRowSwipe, SHARE_OF_ROW_TO_SWIPE, type Swipe } from "./row-swipe";

const CHART_LIST_PREFIX = "chart:";

interface PlanBoardOptions {
  idsByDay: TransferLists;
  onIdsByDayChange: (
    idsByDay: TransferLists,
    details: ChangeDetails<TransferReason>,
  ) => void;
  onSwipeDone: (id: string) => void;
  onSwipeRemove: (id: string) => void;
  isDone: (id: string) => boolean;
  workoutLabel: (id: string) => string;
  dayLabel: (day: string) => string;
}

interface PlanBoardState {
  idsByDay: TransferLists;
  moving: TransferDraft | null;
  swipe: Swipe | null;
}

function chartList(day: string): string {
  return `${CHART_LIST_PREFIX}${day}`;
}

function dayOfList(list: string): string {
  return list.replace(CHART_LIST_PREFIX, "");
}

function withChartLists(idsByDay: TransferLists): TransferLists {
  const lists: TransferLists = { ...idsByDay };
  for (const day of Object.keys(idsByDay)) lists[chartList(day)] = [];
  return lists;
}

function mergeChartLists(lists: TransferLists): TransferLists {
  const idsByDay: TransferLists = {};
  for (const [list, ids] of Object.entries(lists)) {
    const day = dayOfList(list);
    idsByDay[day] = [...(idsByDay[day] ?? []), ...ids];
  }
  return idsByDay;
}

function preventSwipeBack(el: HTMLElement): () => void {
  const cancel = (event: TouchEvent) => event.preventDefault();
  el.addEventListener("touchstart", cancel, { passive: false });
  return () => el.removeEventListener("touchstart", cancel);
}

export const planBoard = definePrimitive({
  name: "plan-board",
  options: {
    idsByDay: "value",
    onIdsByDayChange: "callback",
    onSwipeDone: "callback",
    onSwipeRemove: "callback",
    isDone: "action",
    workoutLabel: "action",
    dayLabel: "action",
  },
  state: (options: PlanBoardOptions): PlanBoardState => ({
    idsByDay: withChartLists(options.idsByDay),
    moving: null,
    swipe: null,
  }),
  sync: (options) => ({ idsByDay: withChartLists(options.idsByDay) }),
  live: ["swipe"],
  api: (context) => {
    const change = createChange(context);
    const transfer = createTransfer<PlanBoardState>(context, {
      key: "idsByDay",
      draft: "moving",
      set: (lists, details) =>
        change("idsByDay", mergeChartLists(lists), details),
      order: () => Object.keys(context.options().idsByDay),
      label: (id) => context.options().workoutLabel(id),
      listLabel: (list) => context.options().dayLabel(dayOfList(list)),
      createAutoScroll: { speed: 10 },
      step: (commit) => glide(() => elements(context, "workout"), commit),
    });
    const swipe = createRowSwipe({
      canSwipe: (id, direction) =>
        direction === "left" || !context.options().isDone(id),
      onSwipe: (swipe) => context.store.set({ swipe }),
      onSwiped: (id, direction) => {
        const { onSwipeDone, onSwipeRemove } = context.options();
        if (direction === "right") onSwipeDone(id);
        else onSwipeRemove(id);
      },
    });
    context.onDestroy(swipe.stop);
    return {
      transfer,
      press: (event: PointerEvent, id: string, el: HTMLElement) => {
        const startsOnHandle =
          event.target instanceof Node &&
          context.element("handle", id)?.contains(event.target);
        if (event.pointerType === "mouse" || startsOnHandle) {
          transfer.pointerdown(event, id);
        } else {
          swipe.pointerdown(event, id, el);
        }
      },
    };
  },
  slots: (slot) => ({
    root: slot<object, { idsByDay: TransferLists }>({
      state: (state, { api }) => ({
        idsByDay: mergeChartLists(api.transfer.lists(state)),
      }),
    }),
    day: slot<{ value: string }>({
      props: { value: "string" },
      bind: (el, { api, key }) => api.transfer.bindList(el, key),
    }),
    "chart-day": slot<{ value: string }>({
      props: { value: "string" },
      attrs: (state, { api, key }) => ({
        "data-receiving": api.transfer.lists(state)[chartList(key)]?.length
          ? ""
          : undefined,
      }),
      bind: (el, { api, key, store }) => {
        const list = chartList(key);
        let leave: (() => void) | undefined;
        const joinWhileListed = () => {
          const isListed = list in store.get().idsByDay;
          if (isListed) leave ??= api.transfer.bindList(el, list);
          else {
            leave?.();
            leave = undefined;
          }
        };
        joinWhileListed();
        const stopWatching = store.subscribe(joinWhileListed);
        return () => {
          stopWatching();
          leave?.();
        };
      },
    }),
    workout: slot<{ value: string }>({
      props: { value: "string" },
      attrs: (state, { api, key }) => ({
        "data-dragging": api.transfer.dragging(state, key) ? "" : undefined,
        "data-moving": api.transfer.moving(state, key) ? "" : undefined,
        style: css({
          "touch-action": "pan-y",
          "--swipe-reach": `${String(SHARE_OF_ROW_TO_SWIPE * 100)}cqw`,
        }),
      }),
      on: {
        pointerdown: (event, { el, api, key }) => {
          if (el) api.press(event, key, el);
        },
      },
      live: live(({ swipe }, { key }) => {
        const swiping = swipe?.id === key ? swipe : null;
        return {
          "data-swiping": swiping?.direction,
          "data-swipe-reached": swiping?.progress === 1 ? "" : undefined,
          style: css({
            "--swipe-offset": `${String(swiping?.offset ?? 0)}px`,
            "--swipe-progress": String(swiping?.progress ?? 0),
          }),
        };
      }),
      bind: (el, { api, key }) => api.transfer.bindItem(el, key),
    }),
    handle: slot<{ value?: string }>({
      props: { value: { kind: "string", from: "workout" } },
      attrs: () => ({
        type: "button",
        style: css({ "touch-action": "none" }),
      }),
      on: {
        keydown: (event, { api, key }) => api.transfer.keydown(event, key),
      },
      bind: preventSwipeBack,
    }),
  }),
});
