import type { ReactNode } from "react";
import type { Species } from "@/lib/hospital/ward";

const faces: Record<Species, ReactNode> = {
  vampire: (
    <>
      <path
        className="fill-night"
        d="M10 30C8 12 20 5 32 5s24 7 22 25l-4 6H14z"
      />
      <path
        className="fill-skin-vampire"
        d="M14 30c4-2 8-8 10-14l8 7 8-7c2 6 6 12 10 14 0 16-8 28-18 28S14 46 14 30z"
      />
      <path
        className="fill-night"
        d="M21 33l9 3-1 3c-4 1-7-1-8-6zm22 0l-9 3 1 3c4 1 7-1 8-6z"
      />
      <path className="fill-critical" d="M24 46h16c-2 4-14 4-16 0z" />
      <path className="fill-surface" d="M26 46h4l-2 6zm8 0h4l-2 6z" />
    </>
  ),
  werewolf: (
    <>
      <path
        className="fill-skin-werewolf"
        d="M10 8l14 8h16l14-8-2 22c0 16-10 28-20 28S12 46 12 30z"
      />
      <path className="fill-night" d="M14 14l6 5-5 5zm36 0l-6 5 5 5z" />
      <path
        className="fill-skin-mummy"
        d="M22 38c4-5 16-5 20 0 2 8-4 16-10 16s-12-8-10-16z"
      />
      <path className="fill-moon" d="M18 30l10 2-4 5zm28 0l-10 2 4 5z" />
      <path className="fill-night" d="M27 38h10l-5 6z" />
      <path className="fill-surface stroke-night" d="M26 47h12l-3 4-3-3-3 3z" />
    </>
  ),
  mummy: (
    <>
      <path
        className="fill-skin-mummy"
        d="M12 28C12 14 20 6 32 6s20 8 20 22-6 30-20 30-20-16-20-30z"
      />
      <path className="fill-night" d="M14 26l37 4v8l-38-3z" />
      <circle className="fill-moon" cx="24" cy="32" r="3.5" />
      <circle className="fill-moon" cx="41" cy="34" r="3.5" />
      <path
        className="fill-none stroke-watch"
        strokeWidth="1.8"
        d="M17 15l31 5M14 21l25-8M15 44l34-3M18 50l28-7M24 56l18-5"
      />
      <path
        className="fill-none stroke-skin-mummy"
        strokeWidth="4"
        d="M50 44c6 0 4 7 10 7"
      />
    </>
  ),
  ghost: (
    <>
      <path
        className="fill-skin-ghost stroke-wing-crypt"
        strokeWidth="2"
        d="M10 32C10 16 20 6 32 6s22 10 22 26v26l-7-6-7 6-8-6-8 6-7-6-7 6z"
      />
      <ellipse className="fill-night" cx="24" cy="28" rx="4" ry="6" />
      <ellipse className="fill-night" cx="40" cy="28" rx="4" ry="6" />
      <ellipse className="fill-night" cx="32" cy="42" rx="4" ry="5" />
    </>
  ),
  swampThing: (
    <>
      <path
        className="fill-skin-swamp"
        d="M10 34C10 18 20 10 32 10s22 8 22 24-10 24-22 24-22-8-22-24z"
      />
      <path
        className="fill-none stroke-stable"
        strokeWidth="4"
        strokeLinecap="round"
        d="M20 12c-2-4-6-4-8-8M32 10V2M44 12c2-4 6-3 7-7"
      />
      <circle className="fill-moon" cx="22" cy="28" r="7" />
      <circle className="fill-moon" cx="42" cy="28" r="7" />
      <path className="fill-night" d="M21 23h2v10h-2zm20 0h2v10h-2z" />
      <path
        className="fill-none stroke-night"
        strokeWidth="3"
        strokeLinecap="round"
        d="M20 44c4 4 8 0 12 2s8 0 12-2"
      />
    </>
  ),
  skeleton: (
    <>
      <path
        className="fill-skin-skeleton stroke-input"
        strokeWidth="2"
        d="M10 28C10 14 20 6 32 6s22 8 22 22c0 8-4 12-8 14v14H18V42c-4-2-8-6-8-14z"
      />
      <circle className="fill-night" cx="23" cy="29" r="6.5" />
      <circle className="fill-night" cx="41" cy="29" r="6.5" />
      <path className="fill-night" d="M32 35l4 7h-8z" />
      <path
        className="stroke-night"
        strokeWidth="2"
        d="M25 48v8M32 48v8M39 48v8"
      />
    </>
  ),
  gorgon: (
    <>
      <path
        className="fill-none stroke-stable"
        strokeWidth="5"
        strokeLinecap="round"
        d="M16 28C4 26 12 14 5 10M20 18C14 12 20 8 16 3M32 14c-4-5 4-7 0-12M44 18c6-6 0-10 4-15M48 28c12-2 4-14 11-18"
      />
      <path
        className="fill-skin-gorgon"
        d="M13 32c0-12 8-20 19-20s19 8 19 20-8 26-19 26-19-14-19-26z"
      />
      <path
        className="fill-moon"
        d="M18 32c3-5 9-4 11 1-3 3-9 3-11-1zm28 0c-3-5-9-4-11 1 3 3 9 3 11-1z"
      />
      <path className="fill-night" d="M23 29h2v6h-2zm16 0h2v6h-2z" />
      <path className="fill-critical" d="M25 46c4-3 10-3 14 0-4 5-10 5-14 0z" />
    </>
  ),
  slime: (
    <>
      <path
        className="fill-skin-slime"
        d="M6 54c2-6 4-10 5-20C12 18 20 8 32 8s20 10 21 26c1 10 3 14 5 20-4 5-9 1-13 4-5 3-8-2-13 0s-9 2-13 0c-5-3-9 1-13-4z"
      />
      <circle className="fill-surface" cx="32" cy="27" r="10" />
      <circle className="fill-night" cx="34" cy="28" r="5" />
      <path
        className="fill-none stroke-night"
        strokeWidth="3"
        strokeLinecap="round"
        d="M23 43c5 5 13 5 18 0"
      />
      <circle className="fill-skin-ghost" cx="18" cy="24" r="2.5" />
    </>
  ),
};

export function MonsterFace({
  species,
  className,
}: {
  species: Species;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={className}>
      {faces[species]}
    </svg>
  );
}
