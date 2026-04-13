/**
 * Global loading UI shown during page transitions.
 * Rendered by Next.js when navigating between routes.
 */
export default function Loading() {
  return (
    <div className="w-full min-h-screen flex items-center justify-center">
      <span className="loading loading-ring loading-lg" />
    </div>
  );
}
