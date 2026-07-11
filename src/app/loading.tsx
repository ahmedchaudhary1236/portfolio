export default function Loading() {
  return (
    <section className="mx-auto max-w-7xl px-6 pt-40">
      <div className="animate-pulse space-y-6">
        <div className="h-6 w-48 rounded-full bg-[var(--surface)]" />
        <div className="h-16 w-3/4 rounded-2xl bg-[var(--surface)]" />
        <div className="h-16 w-1/2 rounded-2xl bg-[var(--surface)]" />
        <div className="h-12 w-40 rounded-full bg-[var(--surface)]" />
      </div>
    </section>
  );
}
