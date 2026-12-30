const sideClassNames = {
  left: "left-0 w-[max(0px,var(--swipe-offset))] justify-start group-data-[swiping=right]/workout:visible",
  right:
    "right-0 w-[max(0px,-1*var(--swipe-offset))] justify-end group-data-[swiping=left]/workout:visible",
};

interface SwipePanelProps {
  side: keyof typeof sideClassNames;
  colour: string;
  children: React.ReactNode;
}

export function SwipePanel({ side, colour, children }: SwipePanelProps) {
  return (
    <span
      className={`invisible absolute inset-y-0 grid grid-cols-[min(100%,var(--swipe-reach))] place-items-center text-sm font-semibold text-primary-foreground transition-[width,visibility] duration-200 ease-out group-data-swiping/workout:transition-none ${sideClassNames[side]} ${colour}`}
    >
      <span className="opacity-(--swipe-progress) transition-opacity duration-200 ease-out group-data-swiping/workout:transition-none">
        {children}
      </span>
    </span>
  );
}
