# UI SDK build notes

## Right first time

- The custom week board (`createTransfer` in a `definePrimitive`) typechecked on the first try, and 8 of its 9 first tests passed.
- Drawer, Tabs, Select, Listbox, Calendar, Radio, Field and Toast: about 900 lines written from the docs with no type errors.
- Keyboard drag, focus after a move, Escape and screen reader messages all worked with no code from me.
- Playwright found everything by role and name, with no test ids.

## Guessed wrong

- Assumed `glide` was exported. It's a recipe you copy.
- Typed the drag handle's `value` as required, though it inherits it from its item. TypeScript caught it.
- A trigger connected by a controller has no `data-slot`, so no default style, until its Drawer mounts. No warning. I thought my styles had broken.
- Put text inside a Radio. The default stylesheet assumes an empty circle and paints the text white.
- Put `aria-label` on buttons with visible text, which the skill warns against. The default stylesheet squashed them into icon buttons.
- Missed one jsdom stub the skill lists. Popups were then "not found", which pointed nowhere near the cause.
- Matched toast text in tests without `exact`. The screen reader announcement holds the same words.
- Expected a radio item in a menu to close it. It stays open by default, as documented; `closeOnSelect` closes it.
- Toasts sit above open sheets and menus, so on a phone they cover choices. I dismiss them when a sheet or menu opens.
- Styled the lifted card while dragging and nothing changed. The copy carries its styles inline, so it needs `!important`. The docs only say your selectors still match.
- `checkDirection` can't test arrows that only work after a pick-up, so I wrote that test by hand.

## Testing the custom board

Broke the board 11 ways on purpose. The first tests caught 7. Two gaps got new assertions, pointer dragging is covered end to end, and one showed a line of mine was redundant because the library already handled it.

## Faults in the library

- An empty `<CalendarPrevious />`, as its docs show it, draws two arrows with the default stylesheet: a "‹" character and a chevron. I passed my own icon.
- Playwright's `page.clock` stops bottom sheets sliding in on a phone screen (4 of 4 failed, 0 of 4 with a real clock). Nothing in the docs says so. The end-to-end tests use the real date.

## Looked up

- `createTransfer`, dragging by a handle, Drawer controllers, Listbox `activation="manual"` and the default stylesheet.

## Size

Production bundle of the parts this app uses, compressed, without React: 165 KB, against 116 KB for the shadcn/ui equivalents (Radix, Sonner, Vaul, React DayPicker, dnd-kit), or 246 KB with Recharts. The default stylesheet adds 14 KB.
