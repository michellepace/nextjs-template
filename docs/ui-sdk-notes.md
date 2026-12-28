# UI SDK build notes

## Right first time

- The custom week board (`createTransfer` in a `definePrimitive`) typechecked on the first try, and 8 of its 9 first tests passed.
- Drawer, Tabs, Select, Listbox, Calendar, Radio, Field and Toast: about 900 lines written from the docs with no type errors.
- Keyboard drag, focus after a move, Escape and screen reader messages all worked with no code from me.

## Guessed wrong

- Assumed `glide` was exported. It's a recipe you copy.
- Typed the drag handle's `value` as required, though it inherits it from its item. TypeScript caught it.
- A trigger connected by a controller has no `data-slot`, so no default style, until its Drawer mounts. No warning. I thought my styles had broken.
- Put text inside a Radio. The default stylesheet assumes an empty circle and paints the text white.
- `checkDirection` can't test arrows that only work after a pick-up, so I wrote that test by hand.

## Looked up

- `createTransfer`, dragging by a handle, Drawer controllers, Listbox `activation="manual"` and the default stylesheet.
