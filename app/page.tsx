import { Toggle } from "@ui-sdk/react/toggle";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6">
      <h1 className="text-3xl font-semibold">Prototype</h1>
      <Toggle className="rounded-md border px-3 py-1 data-pressed:bg-foreground data-pressed:text-background">
        Bookmark
      </Toggle>
    </main>
  );
}
