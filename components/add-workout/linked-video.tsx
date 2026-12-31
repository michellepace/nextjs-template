import { WorkoutSummary } from "@/components/workout-summary";
import { type Library, lookUpVideo, saveToLibrary } from "@/lib/library-store";
import type { Plan } from "@/lib/plan";
import { planVideo } from "@/lib/plan-store";
import type { Day } from "@/lib/week";
import type { WorkoutType } from "@/lib/workouts";
import { LibraryRow } from "./library-row";
import { WorkoutTypeChoice } from "./workout-type-choice";

interface LinkedVideoProps {
  videoId: string;
  day: Day;
  plan: Plan;
  library: Library;
  today: Day;
}

export function LinkedVideo({
  videoId,
  day,
  plan,
  library,
  today,
}: LinkedVideoProps) {
  const saved = library.find((workout) => workout.videoId === videoId);
  const video = saved ?? lookUpVideo(videoId);

  function chooseType(type: WorkoutType | undefined) {
    if (type === undefined) return;
    saveToLibrary({ ...video, type });
    if (!saved) planVideo(videoId, day);
  }

  return (
    <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain pt-1 pb-4">
      <div className="px-2">
        {saved ? (
          <LibraryRow workout={saved} day={day} plan={plan} today={today} />
        ) : (
          <div className="px-2 py-1.75">
            <WorkoutSummary workout={video} />
          </div>
        )}
      </div>
      <p className="px-4 pt-4 pb-1 text-sm text-muted-foreground">
        {saved ? "Type" : "Choose a type to add it"}
      </p>
      <div className="px-1.5">
        <WorkoutTypeChoice
          label="Type"
          type={saved?.type}
          onTypeChange={chooseType}
        />
      </div>
    </div>
  );
}
