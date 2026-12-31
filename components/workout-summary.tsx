import { type Workout, workoutTypeLabels } from "@/lib/workouts";
import { WorkoutThumbnail } from "./workout-thumbnail";
import { workoutTypeColour } from "./workout-type-colour";

interface WorkoutSummaryProps {
  workout: Omit<Workout, "type"> & Partial<Workout>;
  done?: boolean;
  compactOnPhones?: boolean;
  note?: string;
}

export function WorkoutSummary({
  workout: { videoId, title, durationSeconds, type },
  done = false,
  compactOnPhones = false,
  note,
}: WorkoutSummaryProps) {
  return (
    <span className="@container block min-w-0 flex-1">
      <span className="flex flex-col gap-2 @min-[12rem]:flex-row @min-[12rem]:items-center @min-[12rem]:gap-3">
        <span
          className={`shrink-0 @min-[12rem]:w-24 @min-[16rem]:w-36 ${compactOnPhones ? "max-sm:@min-[16rem]:w-32" : ""}`}
        >
          <WorkoutThumbnail
            videoId={videoId}
            durationSeconds={durationSeconds}
            done={done}
          />
        </span>
        <span className="min-w-0 text-sm">
          <span
            className={`line-clamp-3 leading-snug font-medium transition-colors duration-500 ${compactOnPhones ? "max-sm:line-clamp-2" : ""} ${done ? "text-muted-foreground line-through" : ""}`}
          >
            {title}
          </span>
          {done && <span className="sr-only">done</span>}
          {type && (
            <span className="mt-1 flex items-center gap-1.5 text-muted-foreground">
              <span
                aria-hidden
                className={`h-1 w-4 shrink-0 rounded-full ${workoutTypeColour[type]}`}
              />
              {workoutTypeLabels[type]}
            </span>
          )}
          {note && <span className="text-muted-foreground">{note}</span>}
        </span>
      </span>
    </span>
  );
}
