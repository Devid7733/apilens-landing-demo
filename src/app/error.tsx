"use client";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-white px-6">
      <div className="max-w-lg rounded-2xl border border-red-200 bg-red-50 p-6">
        <h2 className="mb-3 text-lg font-bold text-red-700">Something went wrong</h2>
        <p className="mb-4 text-sm text-red-600">{error.message}</p>
        <button
          onClick={reset}
          className="rounded-lg bg-red-600 px-4 py-2 text-sm text-white"
        >
          Try again
        </button>
      </div>
    </div>
  );
}
