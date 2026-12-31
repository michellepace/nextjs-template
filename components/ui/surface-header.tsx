interface SurfaceHeaderProps {
  children: React.ReactNode;
}

export function SurfaceHeader({ children }: SurfaceHeaderProps) {
  return (
    <div className="mt-1.5 mb-0.5 flex min-h-control shrink-0 items-center justify-between pl-4">
      {children}
    </div>
  );
}
