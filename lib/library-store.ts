import { createInMemoryStore } from "./in-memory-store";
import { sampleLibrary } from "./sample-data/library";
import type { Workout } from "./workouts";

export { lookUpVideo } from "./sample-data/video-details";

export type Library = readonly Workout[];

const libraryStore = createInMemoryStore<Library>(() => sampleLibrary);

export const useLibrary = libraryStore.useValue;

export function saveToLibrary(workout: Workout): void {
  libraryStore.update((library) => [
    workout,
    ...library.filter(({ videoId }) => videoId !== workout.videoId),
  ]);
}
