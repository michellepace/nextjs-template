import type { ReactNode } from "react";
import { typeFill } from "@/components/workout/type-styles";
import { formatClock } from "@/lib/duration";
import type { WorkoutType } from "@/lib/workout-types";
import type { VideoDetails } from "@/lib/workouts";

const motifs: Record<WorkoutType, ReactNode> = {
  lower: (
    <>
      <path d="M0 90a52 52 0 0 1 104 0Z" opacity=".9" />
      <path d="M72 90a44 44 0 0 1 88 0Z" opacity=".35" />
      <circle cx="122" cy="26" r="15" opacity=".9" />
    </>
  ),
  upper: (
    <>
      <rect x="30" y="38" width="100" height="14" opacity=".9" />
      <rect x="18" y="16" width="20" height="58" rx="5" opacity=".9" />
      <rect x="122" y="16" width="20" height="58" rx="5" opacity=".9" />
      <rect x="4" y="28" width="10" height="34" rx="4" opacity=".35" />
      <rect x="146" y="28" width="10" height="34" rx="4" opacity=".35" />
    </>
  ),
  full: (
    <>
      <circle cx="80" cy="56" r="27" opacity=".9" />
      <path
        d="M60 42 66 16h28l6 26"
        fill="none"
        stroke="white"
        strokeWidth="8"
        opacity=".9"
      />
      <circle cx="18" cy="76" r="30" opacity=".25" />
      <circle cx="146" cy="16" r="26" opacity=".25" />
    </>
  ),
  hiit: (
    <>
      <path d="M96 0 34 50h34L52 90l68-54H84L112 0Z" opacity=".9" />
      <path d="M160 14 126 42h16l-10 30 28-24Z" opacity=".35" />
      <path d="M0 14h26v7H0zm0 20h16v7H0z" opacity=".35" />
    </>
  ),
  pilates: (
    <>
      <path d="M0 62c26-44 54-44 80 0s54 44 80 0v28H0Z" opacity=".9" />
      <path d="M0 38c26-34 54-34 80 0s54 34 80 0v16H0Z" opacity=".35" />
    </>
  ),
  stretch: (
    <>
      <path d="M14 90a66 66 0 0 1 132 0h-20a46 46 0 0 0-92 0Z" opacity=".9" />
      <path d="M46 90a34 34 0 0 1 68 0H94a14 14 0 0 0-28 0Z" opacity=".35" />
      <circle cx="80" cy="12" r="7" opacity=".9" />
    </>
  ),
};

function isMirrored(id: string): boolean {
  return (id.codePointAt(id.length - 1) ?? 0) % 2 === 0;
}

export function Thumbnail({
  video,
  type,
  isFaded = false,
  className = "",
}: {
  video: Pick<VideoDetails, "id" | "durationSeconds">;
  type: WorkoutType;
  isFaded?: boolean;
  className?: string;
}) {
  return (
    <span
      className={`relative block aspect-video overflow-hidden rounded-lg ${className}`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 160 90"
        preserveAspectRatio="xMidYMid slice"
        className={`size-full fill-white ${typeFill[type]} ${isFaded ? "opacity-45" : ""} ${isMirrored(video.id) ? "-scale-x-100" : ""}`}
      >
        {motifs[type]}
      </svg>
      <span className="absolute right-1 bottom-1 rounded bg-foreground px-1 text-xs font-medium text-white tabular-nums">
        {formatClock(video.durationSeconds)}
      </span>
    </span>
  );
}
