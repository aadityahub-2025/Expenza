export default function Loader({ rows = 3 }) {
  return (
    <div className="space-y-3 motion-safe:animate-pulse" role="status" aria-label="Loading">
      {Array.from({ length: rows }, (_, index) => (
        <div
          key={index}
          className="h-10 rounded-xl bg-slate-200/80 dark:bg-white/10"
        />
      ))}
    </div>
  );
}
