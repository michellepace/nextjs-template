import { ThemeToggle } from "@/components/theme-toggle";
import { WorkoutTracker } from "@/components/workouts/workout-tracker";

export default function Home() {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-8 px-4 py-8 sm:px-6 sm:py-12">
      <header className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="font-heading text-3xl font-semibold tracking-tight">
            Workout tracker
          </h1>
          <p className="text-muted-foreground">
            Pick a video, give it a day, tick it off.
          </p>
        </div>
        <ThemeToggle />
      </header>
      <main>
        <WorkoutTracker />
      </main>
    </div>
  );
}
