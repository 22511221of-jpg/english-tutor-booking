import { Skeleton } from "@/components/ui/skeleton";

export { Skeleton };

/** 時間枠グリッドの読み込み中表示 */
export function SlotGridSkeleton() {
  return (
    <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
      {Array.from({ length: 12 }).map((_, i) => (
        <Skeleton key={i} className="h-11 rounded-lg" />
      ))}
    </div>
  );
}
