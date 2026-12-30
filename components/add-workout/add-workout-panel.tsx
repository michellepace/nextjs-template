import { SearchIcon } from "lucide-react";
import { useRef, useState } from "react";
import { DayPicker } from "@/components/day-picker";
import { Button } from "@/components/ui/button";
import { DialogClose, DialogTitle } from "@/components/ui/dialog";
import { TextInput } from "@/components/ui/text-input";
import type { Library } from "@/lib/library-store";
import type { Plan } from "@/lib/plan";
import { scheduledOn } from "@/lib/scheduled-workout";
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

  async function paste() {
    try {
      setSearchOrLink(await navigator.clipboard.readText());
    } catch {
      input.current?.focus();
    }
  }

  return (
    <>
      <div className="flex items-center justify-between py-1 pr-2 pl-5">
        <DialogTitle>
          Add to {day === today ? "today" : weekdayName(day)}
        </DialogTitle>
        <DialogClose variant="plain">Done</DialogClose>
      </div>
      <div className="px-3">
        <DayPicker
          label="Day"
          weeks={[weekContaining(initialDay)]}
          day={day}
          today={today}
          scheduledOn={(option) => scheduledOn(option, plan, library)}
          onPick={setDay}
        />
      </div>
      <div className="flex shrink-0 px-5 pt-3 pb-1">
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
