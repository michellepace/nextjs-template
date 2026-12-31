const sheetCoverBelowClassName =
  "data-[presentation=sheet]:shadow-[0_10rem_var(--color-popover),0_20rem_var(--color-popover)]";

const sheetClassName =
  "data-[presentation=sheet]:mx-auto data-[presentation=sheet]:w-[calc(100%-1rem)] data-[presentation=sheet]:max-w-none data-[presentation=sheet]:rounded-t-card data-[presentation=sheet]:pb-[env(safe-area-inset-bottom)]";

export const surfaceHeadingClassName = "text-lg font-semibold";

export const surfaceClassName = `group/surface bg-popover text-foreground outline-none ${sheetClassName} ${sheetCoverBelowClassName}`;
