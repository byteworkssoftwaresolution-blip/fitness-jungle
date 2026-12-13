export default function Loading() {
  return (
    <main className="min-h-screen bg-background px-4 md:px-14 py-16 md:py-32 max-w-6xl mx-auto">
      <div className="animate-pulse space-y-8">
        <div className="h-16 w-3/4 bg-border-subtle rounded-2xl" />
        <div className="grid md:grid-cols-2 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-64 bg-background-elevated border border-border-subtle rounded-3xl" />
          ))}
        </div>
      </div>
    </main>
  );
}