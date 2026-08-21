export default function Loading() {
  return (
    <div className="container mx-auto px-4 py-20">
      <div className="space-y-6">
        <div className="h-10 w-64 animate-pulse rounded-md bg-muted" />

        <div className="h-5 w-full max-w-xl animate-pulse rounded-md bg-muted" />

        <div className="grid gap-6 md:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="h-64 animate-pulse rounded-2xl bg-muted"
            />
          ))}
        </div>
      </div>
    </div>
  );
}