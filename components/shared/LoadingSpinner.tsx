
type LoadingSpinnerProps = {
  size?: number;
};

export default function LoadingSpinner({
  size = 8,
}: LoadingSpinnerProps) {
  return (
    <div
      role="status"
      aria-label="Loading"
      className="flex absolute inset-0 items-center justify-center"
    >
      <div
        className={`h-${size} w-${size ?? 10} animate-spin rounded-full border-4 border-gray-200 border-t-blue-600`}
      />
    </div>
  );
}
