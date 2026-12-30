import type { Workout } from "../workouts";

type VideoDetails = Omit<Workout, "type">;

export function lookUpVideo(videoId: string): VideoDetails {
  return {
    videoId,
    title: "New YouTube workout",
    channel: "YouTube",
    durationSeconds: 1800,
  };
}
