# ui-sdk notes

What we learn about ui-sdk (`0.1.0-beta.26`) while building the workout app. The verdict comes at the end.

## Plan screen

Used: Button, Toggle, Popover, Dialog, Carousel, Input, the date helpers, `createTransfer` for dragging, and `bindDrag` for swiping.

### Worked well

- **Dragging between days.** `createTransfer` covers mouse, touch, scrolling at the edges and putting things back. Reordering within a day and moving between days are the same code. No extra library.
- **Dragging, swiping and scrolling share a row.** The "=" bars drag, a swipe right marks done, a swipe left removes, and anything else scrolls. The row decides which one a press starts, by checking whether it began on the bars.
- **Any element can take a drop.** The days in the chart are extra lists for `createTransfer`, so a workout can be dropped straight onto Sunday.
- **Swiping between weeks.** Carousel uses the browser's own scrolling, so it feels native on a phone, and the arrow buttons came with it.
- **Phone and desktop from one component.** `presentation="auto"` turns the same popover or dialog into a bottom sheet on a phone, with swipe to close.
- **Focus looks after itself.** Swapping what a dialog shows keeps keyboard focus inside it, with no code from us.
- **Theming.** Parts arrive with no styles, so each is styled once from our theme. The one exception is the dragged copy, below.
- **Pop-up messages.** Toast has actions, swipe to dismiss and pausing built in. We removed ours to keep the app simple.
- **Date helpers.** Plain `YYYY-MM-DD` strings, so no date library and no time zone bugs.

### Didn't work so well

- **Swipe actions always come with a button.** `createSwipeActions` leaves a short swipe open with a button to tap, and without a button it doesn't swipe at all. We only wanted slide, then let go. The docs point to `bindDrag` for that, but only near the end of the `createSwipeActions` page. It took about 70 lines of our own, shared by both directions, and it's marked stable where `createSwipeActions` is experimental.
- **Hold to drag takes some wiring.** We tried it before going back to visible "=" bars. `bindHold` can start a `createTransfer` drag, but we had to stop the page scrolling ourselves, slow taps got swallowed, and a swipe that had started couldn't be called off. The docs don't show the two together.
- **A popup inside a draggable row loses keyboard focus** when it moves that row to another day, because the row is rebuilt there. One shared popup outside the rows fixed most of it. We still have to say where focus goes when it closes, by id. The docs don't warn about this.
- **Screen readers can't reorder a day.** They often send a click instead of a key press, and `createTransfer` only picks an item up with a pointer or a key. Moving to another day works for them, through the options. Order within a day is a known gap.
- **The dragged copy is see-through by default.** It copies the row's own background as an inline style, so ours needs `!important`. This is documented, but easy to miss.
- **Dialog contents survive a quick reopen.** Closing and reopening before the closing animation ends keeps the old contents, so we start each visit fresh ourselves.
- **A centred dialog isn't centred for you.** It opens in the top left corner until you position it.

### Bugs

- **Carousel warns about its own event.** After every swipe, the development console says `reported swipe with a Event (scrollend), which the vocabulary doesn't list`. Swiping still works. Not reported yet.
- **A controlled Carousel bounces after a swipe.** With `page` and `onPageChange`, as its Controlled example shows, a finger swipe lands, jumps back and slides in again. With `defaultPage` and a controller it stays put, so we use those. Not reported yet.

### How much code it leaves you with

ui-sdk ships behaviour without looks, so the styling is ours, and so is anything it has no ready-made part for.

| Our code | Lines | What it is |
| --- | --- | --- |
| `components/ui` | 321 | Our styling on ui-sdk's parts |
| `app/_plan`, the screen | 556 | The app itself, needed with any library |
| `app/_plan`, dragging and swiping | 349 | Built from ui-sdk's lower-level tools |

- **Less styling code than shadcn/ui.** Its closest parts come to about 870 lines. Those include options we don't use, and a command writes them for you, where ours were written by hand.
- **Dragging and swiping is the real cost.** ui-sdk has the hard parts, but no ready-made board. shadcn/ui has no drag and drop, so it would need another library, and the swipe would still be ours.

### Building with it, as an agent

- **One library, one set of habits.** Dialogs, carousel, toasts and dragging work in similar ways, so learning one helped with the next. This helped most.
- **The skill is good.** It says which part to pick, what already exists and how to check the work. The docs match the installed version, so there was no guessing.
- **I didn't follow all of it.** I first said hold to drag wasn't possible, though the skill names `bindHold`. I also skipped the agent test it asks for on every screen. Both were my mistakes, not ui-sdk's.
- **Types caught many mistakes, but they can't see looks.** The dialog in the corner passed every check, and only a screenshot showed it.
- **The docs disagree in places.** The guide says never to put `role` in `attrs`, but the `createTransfer` page does.

### Is it the right tool? So far

- **Yes, for apps with their own look and phone-like gestures**, like this one.
- **No, for getting a good-looking screen up quickly.** We chose not to use its optional default look, so every part had to be styled first.
- **Still to find out:** whether the next screens are quicker, now the parts are styled.
