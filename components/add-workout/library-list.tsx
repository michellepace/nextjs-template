import { useState } from "react";
import type { Library } from "@/lib/library-store";
import { type Plan, videoIdsDone } from "@/lib/plan";
import type { Day } from "@/lib/week";
import { matchesSearch, type Workout, type WorkoutType } from "@/lib/workouts";
import { LibraryRow } from "./library-row";
import { WorkoutTypeChoice } from "./workout-type-choice";

interface LibraryListProps {
  day: Day;
  plan: Plan;
  library: Library;
  today: Day;
  search: string;
}

export function LibraryList({
  day,
  plan,
  library,
  today,
  search,
}: LibraryListProps) {
  const [type, setType] = useState<WorkoutType>();
  const videoIdsDoneBefore = videoIdsDone(plan);
  const isDoneBefore = ({ videoId }: Workout) =>
    videoIdsDoneBefore.has(videoId);
  const matching = library.filter(
    (workout) =>
      (type === undefined || workout.type === type) &&
      matchesSearch(workout, search),
  );
  const notDoneYet = matching.filter((workout) => !isDoneBefore(workout));
  const doneBefore = matching.filter(isDoneBefore);

  return (
    <>
      <div className="px-3 pb-1">
        <WorkoutTypeChoice
          label="Show only"
          type={type}
          onTypeChange={setType}
        />
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 pb-4">
        {matching.length === 0 && (
          <p role="status" className="px-2 pt-3 text-sm text-muted-foreground">
            No matches. Paste a YouTube link to add a new workout.
          </p>
        )}
        {notDoneYet.map((workout) => (
          <LibraryRow
            key={workout.videoId}
            workout={workout}
            day={day}
            plan={plan}
            today={today}
          />
        ))}
        {doneBefore.length > 0 && (
          <h3 className="px-2 pt-4 pb-1 text-sm text-muted-foreground">
            Done before
          </h3>
        )}
        {doneBefore.map((workout) => (
          <LibraryRow
            key={workout.videoId}
            workout={workout}
            day={day}
            plan={plan}
            today={today}
          />
        ))}
      </div>
    </>
  );
}
