// シマー(ふわっと光る)スケルトン。読み込み中の仮表示に使う。

export function Skeleton({ className = "" }: { className?: string }) {
  return <div className={`skeleton rounded-lg ${className}`} aria-hidden />;
}

/** 時間枠グリッドの読み込み中表示(12マス) */
export function SlotGridSkeleton() {
  return (
    <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-4">
      {Array.from({ length: 12 }).map((_, i) => (
        <Skeleton key={i} className="h-10" />
      ))}
    </div>
  );
}
