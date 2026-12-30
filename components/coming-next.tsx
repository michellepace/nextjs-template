interface ComingNextProps {
  title: string;
  description: string;
}

export function ComingNext({ title, description }: ComingNextProps) {
  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-5 pt-6 xl:max-w-7xl xl:px-6">
      <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
      <p className="mt-2 text-base text-muted-foreground">{description}</p>
    </main>
  );
}
