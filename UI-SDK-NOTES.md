# UI SDK test drive: notes

Kept while building the Monster Hospital with `@ui-sdk/react` 0.1.0-beta.26.

## Guessed right first time

- 11 of 21 components written from shadcn/Radix memory compiled: Dialog, Select, Combobox, Checkbox, Menu, Calendar, DatePicker, Progress, SegmentedControl, OTPInput, Timeline.
- After reading the docs, about 1,600 lines of screens gave one type error.
- Focus returned to the right place after dialogs, drawers and pop-ups without any code.

## Guessed wrong

- Part names: `TabsTrigger` is `TabsTab`, `AccordionContent` is `AccordionPanel`, `RadioGroupItem` is `Radio`, `SliderRange` is `SliderIndicator`, `NumberInputField` is `NumberInputControl`.
- Props: Drawer `direction` is `side`; `type="description"` goes on `Tooltip`, not `TooltipContent`; Meter `getValueText` is `format`.
- Tree doesn't select as the arrow keys move unless `activation="automatic"`.

## Had to look up

- The page for almost every component, for part names and composition.
- `createGridFocus`, `bindDrag` and `bindDragPreview` in `core.md`, for the ward map.
- `web.css` itself, to find out what is styled and what isn't.

## My mistakes

- The ward map's arrow keys started from the wrong bed after a click. The docs show the line I left out. An end-to-end test caught it.
- Refused moves were announced to screen readers but not shown on screen.
- Unlocking the relic safe dropped keyboard focus.
- Dropping a patient on the phone's bottom bar moved them to the bed hidden behind it. The library handles the dragging, but finding the bed under the finger is up to you.
- Next.js keeps a page's state when you leave it, so the ward's drawer and the admission form came back as they were. The types, docs and test helpers don't catch app mistakes like this.

## Library problems

- Stepper logs a hydration mismatch in development on some loads (5 of 15 on `/admit`, 2 of 16 on a bare Stepper). The page still ends up right.
- The default calendar draws each month arrow twice: once as text, once from `web.css`.
- The built-in `confirm()` dialog has no dimmed background and its buttons touch.
- `web.css` has no styles for Stepper, Timeline or Combobox chips.
- `web.css` underlines links that are rendered as buttons.
- The skill and `core.md` disagree on where a custom part's `role` goes and how to stub jsdom.
