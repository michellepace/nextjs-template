const variantClassNames = {
  primary: "bg-primary text-primary-foreground hover:opacity-90",
  soft: "bg-muted text-foreground hover:opacity-90",
  plain: "text-foreground hover:bg-muted",
  quiet: "text-muted-foreground hover:bg-muted hover:text-foreground",
};

const shapeClassNames = {
  text: "px-4",
  icon: "w-control",
};

export interface ButtonLook {
  variant?: keyof typeof variantClassNames;
  shape?: keyof typeof shapeClassNames;
}

export function buttonClassName({
  variant = "quiet",
  shape = "text",
}: ButtonLook): string {
  return `inline-flex h-control shrink-0 items-center justify-center gap-2 rounded-full text-sm font-medium transition-[background-color,color,opacity,scale] active:scale-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring data-disabled:opacity-50 [&_svg]:size-5 [&_svg:not([class*=stroke-])]:stroke-[1.5] ${variantClassNames[variant]} ${shapeClassNames[shape]}`;
}
