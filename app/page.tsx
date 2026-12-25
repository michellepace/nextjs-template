import { ThemeToggle } from "./_components/theme-toggle";
import { WorkoutTracker } from "./_components/workout-tracker";

export default function Home() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <header className="mb-8 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Workout tracker
          </h1>
          <p className="mt-2 text-muted-foreground">
            Pick a workout, put it in your week, tick it off.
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
