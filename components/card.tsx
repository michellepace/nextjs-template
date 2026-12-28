import type { ReactNode } from "react";

export function Card({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="rounded-2xl bg-surface p-5 shadow-card">
      <h2 className="mb-4 font-display text-2xl leading-none font-semibold">
        {title}
      </h2>
      {children}
    </section>
  );
}
