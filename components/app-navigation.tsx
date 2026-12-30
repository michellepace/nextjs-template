"use client";

import {
  CalendarDaysIcon,
  ChartNoAxesColumnIcon,
  LibraryIcon,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const destinations = [
  { href: "/", label: "Plan", Icon: CalendarDaysIcon },
  { href: "/library", label: "Library", Icon: LibraryIcon },
  { href: "/progress", label: "Progress", Icon: ChartNoAxesColumnIcon },
] as const;

export function AppNavigation() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Main"
      className="sticky bottom-0 z-10 order-last border-t border-divider bg-background pb-[env(safe-area-inset-bottom)] not-tall:[view-transition-name:navigation] xl:static xl:order-first xl:border-t-0 xl:border-b"
    >
      <ul className="mx-auto flex max-w-2xl xl:max-w-7xl xl:gap-2 xl:px-6 xl:py-2">
        {destinations.map(({ href, label, Icon }) => (
          <li key={href} className="flex-1 xl:flex-none">
            <Link
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              className="flex h-14 flex-col items-center justify-center gap-1 text-xs text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring aria-[current=page]:text-foreground xl:h-control xl:flex-row xl:gap-2 xl:rounded-control xl:px-3 xl:text-sm xl:aria-[current=page]:bg-muted"
            >
              <Icon aria-hidden className="size-6 stroke-[1.5] xl:size-4" />
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
