"use client";

import { Button } from "@ui-sdk/react/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@ui-sdk/react/field";
import { Input } from "@ui-sdk/react/input";
import { ClipboardPaste } from "lucide-react";
import { useRef, useState, type SyntheticEvent } from "react";
import { DaySelect } from "@/components/add-workout/day-select";
import { saveWorkout } from "@/components/workout/library-actions";
import { Thumbnail } from "@/components/workout/thumbnail";
import { TypePicker } from "@/components/workout/type-picker";
import { lookUpVideo } from "@/lib/mock-data";
import { guessWorkoutType } from "@/lib/workout-types";
import type { Workout } from "@/lib/workouts";
import { videoIdFromUrl } from "@/lib/youtube-url";

type Lookup =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "failed"; message: string }
  | { status: "found"; workout: Workout; wasSaved: boolean };

const notALink =
  "That isn’t a YouTube video link. Copy it from Share in the YouTube app.";
const unavailable =
  "YouTube can’t find that video. It may be private or deleted.";
const clipboardBlocked =
  "Your browser blocked the clipboard. Press and hold the field to paste.";

export function LinkTab({
  workouts,
  date,
  onDateChange,
  today,
  onAdded,
}: {
  workouts: Workout[];
  date: string | null;
  onDateChange: (date: string | null) => void;
  today: string;
  onAdded: () => void;
}) {
  const [link, setLink] = useState("");
  const [lookup, setLookup] = useState<Lookup>({ status: "idle" });
  const linkField = useRef<HTMLInputElement>(null);
  const latestId = useRef<string | null>(null);

  async function changeLink(text: string) {
    setLink(text);
    const id = videoIdFromUrl(text);
    if (id !== null && id === latestId.current) return;
    latestId.current = id;
    if (id === null) {
      setLookup({ status: "idle" });
      return;
    }
    const saved = workouts.find((workout) => workout.id === id);
    if (saved) {
      setLookup({
        status: "found",
        workout: saved.inLibrary ? saved : { ...saved, addedOn: today },
        wasSaved: saved.inLibrary,
      });
      return;
    }
    setLookup({ status: "loading" });
    const details = await lookUpVideo(id);
    if (latestId.current !== id) return;
    setLookup(
      details
        ? {
            status: "found",
            wasSaved: false,
            workout: {
              ...details,
              type: guessWorkoutType(details.title),
              addedOn: today,
              inLibrary: true,
            },
          }
        : { status: "failed", message: unavailable },
    );
  }

  function rejectLink() {
    setLookup({ status: "failed", message: notALink });
  }

  async function pasteLink() {
    try {
      const text = await navigator.clipboard.readText();
      await changeLink(text);
      if (videoIdFromUrl(text) === null) rejectLink();
    } catch {
      setLookup({ status: "failed", message: clipboardBlocked });
    }
  }

  function submit(event: SyntheticEvent) {
    event.preventDefault();
    if (lookup.status === "found") {
      if (date || !lookup.wasSaved) saveWorkout(lookup.workout, date);
      onAdded();
    } else {
      if (lookup.status === "idle") rejectLink();
      linkField.current?.focus();
    }
  }

  const isSaved = lookup.status === "found" && lookup.wasSaved;
  const saveLabel = isSaved ? "Done" : "Save to library";
  const submitLabel = date ? "Add workout" : saveLabel;

  return (
    <form noValidate onSubmit={submit} className="flex min-h-0 flex-1 flex-col">
      <div className="grid min-h-0 flex-1 content-start gap-5 overflow-y-auto px-5 pb-5">
        <Field invalid={lookup.status === "failed" ? true : undefined}>
          <FieldLabel>YouTube link</FieldLabel>
          <div className="flex w-full gap-2">
            <Input
              ref={linkField}
              value={link}
              onBlur={() => {
                if (link.trim() !== "" && lookup.status === "idle")
                  rejectLink();
              }}
              onValueChange={(text) => void changeLink(text)}
              inputMode="url"
              autoComplete="off"
              placeholder="youtube.com/watch?v=…"
              className="min-w-0 flex-1"
            />
            <Button onClick={() => void pasteLink()}>
              <ClipboardPaste aria-hidden="true" />
              Paste
            </Button>
          </div>
          {lookup.status === "failed" ? (
            <FieldError match>{lookup.message}</FieldError>
          ) : (
            <FieldDescription>
              Paste a link and the video’s details fill in by themselves.
            </FieldDescription>
          )}
        </Field>
        <div aria-live="polite" className="empty:hidden">
          {lookup.status === "loading" && <PreviewSkeleton />}
          {lookup.status === "found" && (
            <VideoPreview workout={lookup.workout} wasSaved={lookup.wasSaved} />
          )}
        </div>
        {lookup.status === "found" && !lookup.wasSaved && (
          <TypePicker
            type={lookup.workout.type}
            onTypeChange={(type) =>
              setLookup({ ...lookup, workout: { ...lookup.workout, type } })
            }
          />
        )}
        <DaySelect
          date={date}
          onDateChange={onDateChange}
          today={today}
          allowsNoDay
        />
      </div>
      <div className="border-t border-border p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
        <Button type="submit" data-variant="solid" className="w-full">
          {submitLabel}
        </Button>
      </div>
    </form>
  );
}

function VideoPreview({
  workout,
  wasSaved,
}: {
  workout: Workout;
  wasSaved: boolean;
}) {
  return (
    <div className="flex gap-3 rounded-xl bg-muted p-3">
      <Thumbnail
        video={workout}
        type={workout.type}
        className="w-28 shrink-0 self-start"
      />
      <div className="min-w-0 text-sm">
        <p className="leading-snug font-semibold">{workout.title}</p>
        <p className="mt-0.5 text-muted-foreground">
          {wasSaved ? "Already in your library" : workout.channel}
        </p>
      </div>
    </div>
  );
}

function PreviewSkeleton() {
  return (
    <div className="flex animate-pulse gap-3 rounded-xl bg-muted p-3 motion-reduce:animate-none">
      <span className="sr-only">Getting the video’s details</span>
      <div className="aspect-video w-28 shrink-0 rounded-lg bg-border" />
      <div className="grid flex-1 content-start gap-2 pt-1">
        <div className="h-4 rounded bg-border" />
        <div className="h-4 w-2/3 rounded bg-border" />
      </div>
    </div>
  );
}
