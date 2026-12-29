import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6">
      <h1 className="text-3xl font-semibold">Page not found</h1>
      <Link href="/" className="underline">
        Go home
      </Link>
    </main>
  );
}
