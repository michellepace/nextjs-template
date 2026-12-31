import { SearchIcon } from "lucide-react";
import { useRef, useState } from "react";
import { DayPicker } from "@/components/day-picker";
import { Button } from "@/components/ui/button";
import { DialogClose, DialogTitle } from "@/components/ui/dialog";
import { SurfaceHeader } from "@/components/ui/surface-header";
import { TextInput } from "@/components/ui/text-input";
import { formatDuration } from "@/lib/format-duration";
import type { Library } from "@/lib/library-store";
import type { Plan } from "@/lib/plan";
import { scheduledOn, totalSeconds } from "@/lib/scheduled-workout";
import { type Day, weekContaining, weekdayName } from "@/lib/week";
import { videoIdFromLink } from "@/lib/you-tube";
import { LibraryList } from "./library-list";
import { LinkedVideo } from "./linked-video";

interface AddWorkoutPanelProps {
  initialDay: Day;
  plan: Plan;
  library: Library;
  today: Day;
}

export function AddWorkoutPanel({
  initialDay,
  plan,
  library,
  today,
}: AddWorkoutPanelProps) {
  const [day, setDay] = useState(initialDay);
  const [searchOrLink, setSearchOrLink] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const videoId = videoIdFromLink(searchOrLink);
  const scheduled = scheduledOn(day, plan, library);

  async function paste() {
    try {
      setSearchOrLink(await navigator.clipboard.readText());
    } catch {
      input.current?.focus();
    }
  }

  return (
    <>
      <SurfaceHeader>
        <div className="flex flex-wrap items-baseline gap-x-2">
          <DialogTitle>
            Add to {day === today ? "today" : weekdayName(day)}
          </DialogTitle>
          <p className="text-sm text-muted-foreground tabular-nums">
            {scheduled.length > 0 && formatDuration(totalSeconds(scheduled))}
          </p>
        </div>
        <DialogClose variant="plain">Done</DialogClose>
      </SurfaceHeader>
      <DayPicker
        label="Day"
        weeks={[weekContaining(initialDay)]}
        day={day}
        today={today}
        scheduledOn={(option) => scheduledOn(option, plan, library)}
        onPick={setDay}
      />
      <div className="flex shrink-0 px-4 pb-1">
        <TextInput
          ref={input}
          Icon={SearchIcon}
          aria-label="Search or paste a YouTube link"
          placeholder="Search or paste a link"
          value={searchOrLink}
          onValueChange={(value) => setSearchOrLink(value)}
        >
          {searchOrLink === "" && (
            <Button variant="plain" onClick={() => void paste()}>
              Paste
            </Button>
          )}
        </TextInput>
      </div>
      {videoId === undefined ? (
        <LibraryList
          day={day}
          plan={plan}
          library={library}
          today={today}
          search={searchOrLink}
        />
      ) : (
        <LinkedVideo
          videoId={videoId}
          day={day}
          plan={plan}
          library={library}
          today={today}
        />
      )}
    </>
  );
}
