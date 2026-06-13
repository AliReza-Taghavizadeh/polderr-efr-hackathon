export default function Loading() {
  return (
    <div className="container space-y-6 py-16" aria-busy="true" aria-live="polite">
      <span className="sr-only">Loading…</span>
      <div className="h-10 w-2/3 animate-pulse rounded-xl bg-muted" />
      <div className="h-4 w-1/2 animate-pulse rounded-lg bg-muted" />
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-72 animate-pulse rounded-2xl bg-muted" />
        ))}
      </div>
    </div>
  );
}
