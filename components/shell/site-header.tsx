"use client";

import { CalendarDays, ChartColumnStacked, LibraryBig } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const destinations = [
  { href: "/", label: "Plan", Icon: CalendarDays },
  { href: "/library", label: "Library", Icon: LibraryBig },
  { href: "/progress", label: "Progress", Icon: ChartColumnStacked },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  return (
    <header className="border-b border-border bg-card">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 md:px-6">
        <Link
          href="/"
          className="text-lg font-extrabold tracking-tight font-stretch-125% no-underline"
        >
          Pressplay
        </Link>
        <nav
          aria-label="Main"
          className="max-md:fixed max-md:inset-x-0 max-md:bottom-0 max-md:z-30 max-md:border-t max-md:border-border max-md:bg-card max-md:pb-[env(safe-area-inset-bottom)]"
        >
          <ul className="flex md:gap-1">
            {destinations.map(({ href, label, Icon }) => (
              <li key={href} className="max-md:flex-1">
                <Link
                  href={href}
                  aria-current={pathname === href ? "page" : undefined}
                  className="group flex items-center text-muted-foreground no-underline hover:text-foreground aria-[current=page]:font-semibold aria-[current=page]:text-foreground max-md:h-16 max-md:flex-col max-md:justify-center max-md:gap-1 max-md:text-xs md:gap-2 md:rounded-lg md:px-3 md:py-2 md:text-sm md:aria-[current=page]:bg-muted"
                >
                  <span className="rounded-full max-md:px-4 max-md:py-0.5 max-md:group-aria-[current=page]:bg-primary max-md:group-aria-[current=page]:text-primary-foreground">
                    <Icon aria-hidden="true" className="size-5 md:size-4" />
                  </span>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
