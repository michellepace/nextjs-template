import { Toggle, ToggleIcon } from "@/components/ui/toggle";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-6 py-16">
      <h1 className="text-title font-medium tracking-tight">Workout Tracker</h1>
      <p className="mt-2 text-body text-muted-foreground">
        Placeholder page, to be replaced by the real design.
      </p>
      <div className="mt-6 -ml-3">
        <Toggle>
          <ToggleIcon>
            <svg viewBox="0 0 16 16" strokeLinejoin="round">
              <path d="M4 2.5h8v11L8 10.5l-4 3z" />
            </svg>
          </ToggleIcon>
          Bookmark
        </Toggle>
      </div>
    </main>
  );
}
