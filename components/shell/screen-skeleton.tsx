export function ScreenSkeleton({ label }: { label: string }) {
  return (
    <div role="status" className="grid gap-4">
      <span className="sr-only">Loading {label}</span>
      <div className="h-9 w-48 animate-pulse rounded-lg bg-border motion-reduce:animate-none" />
      <div className="h-20 animate-pulse rounded-2xl bg-border motion-reduce:animate-none" />
      <div className="h-72 animate-pulse rounded-2xl bg-border motion-reduce:animate-none" />
    </div>
  );
}
