import { Toggle } from "@/components/ui/toggle";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6">
      <h1 className="text-title font-semibold">Workout Tracker</h1>
      <Toggle>Bookmark</Toggle>
    </main>
  );
}
