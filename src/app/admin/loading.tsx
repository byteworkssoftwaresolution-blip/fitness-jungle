export default function Loading() {
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-10 py-8 md:py-12 animate-pulse">
      <div className="h-10 w-1/3 bg-border-subtle rounded-lg mb-8" />
      <div className="grid md:grid-cols-2 gap-5">
        <div className="h-32 bg-background-elevated border border-border-subtle rounded-2xl" />
        <div className="h-32 bg-background-elevated border border-border-subtle rounded-2xl" />
        <div className="h-32 bg-background-elevated border border-border-subtle rounded-2xl" />
        <div className="h-32 bg-background-elevated border border-border-subtle rounded-2xl" />
      </div>
    </div>
  );
}