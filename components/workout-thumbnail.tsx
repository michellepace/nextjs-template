import Image from "next/image";
import { formatDuration } from "@/lib/format-duration";
import { thumbnailUrl } from "@/lib/you-tube";

interface WorkoutThumbnailProps {
  videoId: string;
  durationSeconds: number;
  done: boolean;
}

export function WorkoutThumbnail({
  videoId,
  durationSeconds,
  done,
}: WorkoutThumbnailProps) {
  return (
    <span
      className={`relative block overflow-hidden rounded-thumbnail bg-muted transition-opacity duration-500 ${done ? "opacity-40" : ""}`}
    >
      <Image
        src={thumbnailUrl(videoId)}
        alt=""
        width={320}
        height={180}
        unoptimized
        draggable={false}
        className="aspect-video w-full object-cover"
      />
      <span className="absolute right-1 bottom-1 rounded-full bg-background/75 px-1.5 py-0.5 text-xs font-medium tabular-nums">
        {formatDuration(durationSeconds)}
      </span>
    </span>
  );
}
