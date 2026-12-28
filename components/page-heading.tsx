import type { ReactNode } from "react";

export function PageHeading({
  title,
  children,
}: {
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="mb-5">
      <h1 className="font-display text-4xl leading-none font-semibold md:text-5xl">
        {title}
      </h1>
      {children && (
        <p className="mt-2 max-w-prose text-muted-foreground">{children}</p>
      )}
    </div>
  );
}
