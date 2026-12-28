"use client";

import {
  BedDouble,
  FlaskConical,
  PhoneCall,
  UserPlus,
  Users,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";

const destinations = [
  { href: "/", label: "Ward", icon: BedDouble },
  { href: "/patients", label: "Patients", icon: Users },
  { href: "/admit", label: "Admit", icon: UserPlus },
  { href: "/dispensary", label: "Dispensary", icon: FlaskConical },
  { href: "/on-call", label: "On call", icon: PhoneCall },
] as const;

function NavLinks({ pathname }: { pathname?: string }) {
  return destinations.map(({ href, label, icon: Icon }) => {
    const current =
      pathname !== undefined &&
      (href === "/" ? pathname === "/" : pathname.startsWith(href));
    return (
      <li key={href} className="flex-1">
        <Link
          href={href}
          aria-current={current ? "page" : undefined}
          className="flex min-h-14 flex-col items-center justify-center gap-1 rounded-lg px-1 text-xs font-medium text-night-muted no-underline hover:text-night-foreground aria-[current=page]:bg-moon aria-[current=page]:text-night md:min-h-11 md:flex-row md:justify-start md:gap-3 md:px-3 md:text-base md:text-foreground md:hover:bg-muted md:hover:text-foreground md:aria-[current=page]:bg-night md:aria-[current=page]:text-night-foreground"
        >
          <Icon aria-hidden="true" className="size-5" />
          {label}
        </Link>
      </li>
    );
  });
}

function CurrentNavLinks() {
  return <NavLinks pathname={usePathname()} />;
}

export function MainNav() {
  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 z-10 bg-night px-2 pt-1.5 pb-[max(0.375rem,env(safe-area-inset-bottom))] md:static md:w-44 md:shrink-0 md:bg-transparent md:px-0 md:pt-8"
    >
      <ul className="flex gap-1 md:sticky md:top-8 md:flex-col">
        <Suspense fallback={<NavLinks />}>
          <CurrentNavLinks />
        </Suspense>
      </ul>
    </nav>
  );
}
