export function LoadingState() {
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      {[0, 1].map((i) => (
        <div
          key={i}
          className="h-[380px] animate-pulse rounded-xl2 bg-black/[0.04]"
          aria-hidden="true"
        />
      ))}
      <div className="lg:col-span-2 h-64 animate-pulse rounded-xl2 bg-black/[0.04]" aria-hidden="true" />
      <span className="sr-only">Loading holdings and capital gains…</span>
    </div>
  );
}

export function ErrorState({ onRetry }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-xl2 border border-harvest-coral/20 bg-harvest-coral/[0.04] px-6 py-16 text-center">
      <p className="font-display text-lg text-ink-950">Couldn't load your holdings</p>
      <p className="max-w-sm text-sm text-ink-700/60">
        Something went wrong while fetching your capital gains data. Check your connection and
        try again.
      </p>
      <button
        onClick={onRetry}
        className="mt-2 rounded-full bg-harvest-blue px-5 py-2 text-sm font-medium text-white hover:bg-harvest-blueDeep"
      >
        Retry
      </button>
    </div>
  );
}
