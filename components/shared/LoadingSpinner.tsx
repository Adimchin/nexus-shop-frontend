type LoadingSpinnerProps = {
  size?: number;
};

export default function LoadingSpinner({
  size = 8,
}: LoadingSpinnerProps) {
  const sizeClass =
    size <= 6 ? "h-6 w-6" : size >= 12 ? "h-12 w-12" : "h-10 w-10";

  return (
    <div
      role="status"
      aria-label="Loading"
      className="flex min-h-[50vh] flex-col items-center justify-center gap-4 px-4 py-20"
    >
      <div
        className={`${sizeClass} animate-spin rounded-full border-4 border-indigo-100 border-t-indigo-600`}
      />
      <p className="text-sm font-medium text-slate-500">Loading products...</p>
    </div>
  );
}
