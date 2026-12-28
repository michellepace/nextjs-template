import {
  announce,
  bindDrag,
  bindDragPreview,
  byCell,
  createChange,
  createGridFocus,
  definePrimitive,
  dragThreshold,
  elements,
  selects,
  type ChangeDetails,
  type DragPreview,
  type GridCell,
} from "@ui-sdk/core";

type WardMapValue = Readonly<Record<string, string>>;

export type WardMapReason = "drag" | "move-key" | "item-press" | "imperative";

export interface WardMapOptions {
  rows: number;
  cols: number;
  value?: WardMapValue;
  defaultValue?: WardMapValue;
  onValueChange?: (
    value: WardMapValue,
    details: ChangeDetails<WardMapReason>,
  ) => void;
  lifted?: string | null;
  defaultLifted?: string | null;
  onLiftedChange?: (
    lifted: string | null,
    details: ChangeDetails<WardMapReason>,
  ) => void;
  onOpenPatient?: (patientId: string) => void;
  onRefused?: (message: string) => void;
  refusal?: (patientId: string, bedId: string) => string | undefined;
  patientLabel?: (patientId: string) => string;
  bedLabel?: (bedId: string) => string;
}

export interface WardMapState {
  rows: number;
  cols: number;
  refusal: WardMapOptions["refusal"];
  value: WardMapValue;
  lifted: string | null;
  active: GridCell | null;
  over: string | null;
}

interface BedProps {
  id: string;
  row: number;
  col: number;
}

export const wardMap = definePrimitive({
  name: "ward-map",
  options: {
    rows: "number",
    cols: "number",
    value: "value",
    defaultValue: "value",
    onValueChange: "callback",
    lifted: "string",
    defaultLifted: "string",
    onLiftedChange: "callback",
    onOpenPatient: "callback",
    onRefused: "callback",
    refusal: "action",
    patientLabel: "action",
    bedLabel: "action",
  },
  controlled: ["value", "lifted"],
  state: (options: WardMapOptions): WardMapState => ({
    rows: options.rows,
    cols: options.cols,
    refusal: options.refusal,
    value: options.value ?? options.defaultValue ?? {},
    lifted: options.lifted ?? options.defaultLifted ?? null,
    active: null,
    over: null,
  }),
  sync: (options) => ({
    rows: options.rows,
    cols: options.cols,
    refusal: options.refusal,
    ...(options.value === undefined ? {} : { value: options.value }),
    ...(options.lifted === undefined ? {} : { lifted: options.lifted }),
  }),
  api: (context) => {
    const { store, options } = context;
    const change = createChange(context);

    const patientName = (patientId: string) =>
      options().patientLabel?.(patientId) ?? patientId;
    const bedName = (bedId: string) => options().bedLabel?.(bedId) ?? bedId;
    const bedOf = (patientId: string) =>
      Object.entries(store.get().value).find(
        ([, occupant]) => occupant === patientId,
      )?.[0];
    const bedAt = (cell: GridCell | null) =>
      elements<BedProps>(context, "bed").find(
        ({ props }) => props.row === cell?.row && props.col === cell.col,
      )?.props.id;

    const refusalFor = (patientId: string, bedId: string) => {
      const { refusal } = store.get();
      const reason = refusal?.(patientId, bedId);
      if (reason) return reason;
      const occupant = store.get().value[bedId];
      const from = bedOf(patientId);
      if (!occupant || occupant === patientId || !from) return undefined;
      const swapReason = refusal?.(occupant, from);
      return swapReason && `${patientName(occupant)} can't swap: ${swapReason}`;
    };

    const lift = (
      patientId: string,
      details: { reason: WardMapReason; event?: Event },
    ) => {
      if (!change("lifted", patientId, details)) return false;
      announce(
        `Picked up ${patientName(patientId)}. Use the arrow keys to choose a bed, Space to drop, Escape to cancel.`,
        { priority: "assertive" },
      );
      return true;
    };

    const putBack = (details: { reason: WardMapReason; event?: Event }) => {
      const { lifted } = store.get();
      if (lifted === null) return;
      store.set({ over: null });
      change("lifted", null, details);
      announce(`${patientName(lifted)} stays put.`, { priority: "assertive" });
    };

    const place = (
      patientId: string,
      bedId: string,
      details: { reason: WardMapReason; event?: Event },
    ) => {
      const { value } = store.get();
      const from = bedOf(patientId);
      if (from === bedId) {
        putBack(details);
        return false;
      }
      const reason = refusalFor(patientId, bedId);
      if (reason) {
        const message = `${bedName(bedId)} won't do: ${reason}.`;
        announce(message, { priority: "assertive" });
        options().onRefused?.(message);
        return false;
      }
      const occupant = value[bedId];
      const next = Object.fromEntries(
        Object.entries(value).filter(([bed]) => bed !== from && bed !== bedId),
      );
      next[bedId] = patientId;
      if (occupant && from) next[from] = occupant;
      if (!change("value", next, details)) return false;
      store.set({ over: null });
      if (store.get().lifted !== null) change("lifted", null, details);
      announce(
        occupant
          ? `${patientName(patientId)} swapped with ${patientName(occupant)}, now in ${bedName(bedId)}.`
          : `${patientName(patientId)} moved to ${bedName(bedId)}.`,
        { priority: "assertive" },
      );
      return true;
    };

    const grid = createGridFocus(context, {
      key: "active",
      rows: () => store.get().rows,
      cols: () => store.get().cols,
      onMove: (cell, { reason }) => {
        const { lifted } = store.get();
        const bedId = bedAt(cell);
        if (lifted === null || !bedId || reason !== "list-navigation") return;
        store.set({ over: bedId });
        const refused = refusalFor(lifted, bedId);
        announce(
          refused
            ? `${bedName(bedId)} won't do: ${refused}.`
            : `Over ${bedName(bedId)}.`,
          { priority: "assertive" },
        );
      },
    });

    let stopDrag: (() => void) | undefined;
    context.onDestroy(() => stopDrag?.());

    const bedUnder = (x: number, y: number) =>
      elements<BedProps>(context, "bed").find(({ el }) => {
        const box = el.getBoundingClientRect();
        return (
          x >= box.left && x <= box.right && y >= box.top && y <= box.bottom
        );
      })?.props;

    return {
      grid,
      refusalFor,
      movePatient: (patientId: string, bedId: string) =>
        place(patientId, bedId, { reason: "imperative" }),
      pressBed(bedId: string, event?: Event) {
        const { lifted, value } = store.get();
        if (lifted !== null) {
          place(lifted, bedId, { reason: "item-press", event });
          return;
        }
        const occupant = value[bedId];
        if (occupant) options().onOpenPatient?.(occupant);
      },
      keydown(event: KeyboardEvent, bed: BedProps) {
        const bedId = bed.id;
        if (!grid.isActive(store.get(), bed)) {
          grid.focus(bed, { reason: "imperative", event });
        }
        const { lifted, value } = store.get();
        const details = { reason: "move-key" as const, event };
        if (event.key === "Escape" && lifted !== null) {
          event.preventDefault();
          event.stopPropagation();
          putBack(details);
          return;
        }
        if (event.key === "Tab" && lifted !== null) {
          putBack(details);
          return;
        }
        if (event.key === " " || event.key === "Enter") {
          event.preventDefault();
          const occupant = value[bedId];
          if (lifted !== null) place(lifted, bedId, details);
          else if (occupant && event.key === " ") lift(occupant, details);
          else if (occupant) options().onOpenPatient?.(occupant);
          return;
        }
        grid.keydown(event);
      },
      dragPatient(event: PointerEvent, el: HTMLElement, patientId: string) {
        if (event.button !== 0 || store.get().lifted !== null) return;
        let preview: DragPreview | undefined;
        stopDrag?.();
        const release = bindDrag(el, event, {
          threshold: dragThreshold,
          cancelOnEscape: true,
          onStart: () => {
            preview = bindDragPreview(el, {
              x: event.clientX,
              y: event.clientY,
            });
            return change("lifted", patientId, { reason: "drag", event });
          },
          onMove: ({ x, y }) => {
            preview?.move(x, y);
            store.set({ over: bedUnder(x, y)?.id ?? null });
          },
          onEnd: (end, canceled) => {
            const { over } = store.get();
            stopDrag?.();
            if (store.get().lifted === null) return;
            const details = { reason: "drag" as const, event: end };
            const placed =
              !canceled && over !== null && place(patientId, over, details);
            if (!placed) putBack(details);
          },
        });
        stopDrag = () => {
          release();
          preview?.remove();
          stopDrag = undefined;
        };
      },
    };
  },
  slots: (slot) => ({
    root: slot({
      role: "grid",
      keys: { none: "Focus stays on a bed, whose keydown handles them." },
      attrs: (state) => ({
        "data-lifting": state.lifted === null ? undefined : "",
      }),
    }),
    row: slot<{ id: string }>({ role: "row", props: { id: "string" } }),
    rowheader: slot<{ id: string }>({
      role: "rowheader",
      props: { id: "string" },
    }),
    bed: slot<BedProps>({
      role: "gridcell",
      focus: "roving",
      props: { id: "string", row: "number", col: "number" },
      keys: [
        "ArrowUp",
        "ArrowDown",
        "ArrowLeft",
        "ArrowRight",
        "Home",
        "End",
        "Space",
        "Enter",
        "Escape",
      ],
      selects: selects({ active: byCell }),
      attrs: (state, { props, api }) => {
        const occupant = state.value[props.id];
        const refused =
          state.lifted !== null &&
          api.refusalFor(state.lifted, props.id) !== undefined;
        return {
          tabindex: api.grid.tabIndex(state, props),
          "aria-disabled": refused ? "true" : undefined,
          "data-occupied": occupant ? "" : undefined,
          "data-lifted":
            occupant !== undefined && occupant === state.lifted
              ? ""
              : undefined,
          "data-refused": refused ? "" : undefined,
          "data-over": state.over === props.id ? "" : undefined,
        };
      },
      press: ({ api, key }, event) => api.pressBed(key, event),
      on: {
        keydown: (event, { api, props }) => api.keydown(event, props),
        focus: (event, { api, props }) =>
          api.grid.focus(props, { reason: "imperative", event }),
      },
      bind: (el, { api, props }) => api.grid.bind(el, props),
    }),
    patient: slot<{ id: string }>({
      props: { id: "string" },
      attrs: () => ({ style: "touch-action:none;user-select:none" }),
      on: {
        pointerdown: (event, { api, el, key }) => {
          if (el) api.dragPatient(event, el, key);
        },
      },
    }),
  }),
  agent: { actions: ["movePatient"] },
});
