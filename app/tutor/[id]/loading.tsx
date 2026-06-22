import { Skeleton, SlotGridSkeleton } from "@/components/Skeleton";

export default function Loading() {
  return (
    <div>
      <Skeleton className="h-4 w-24" />

      {/* プロフィールの仮表示 */}
      <section className="mt-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-center gap-4">
          <Skeleton className="h-[72px] w-[72px] !rounded-full" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-5 w-32" />
            <Skeleton className="h-4 w-40" />
          </div>
        </div>
        <div className="mt-4 space-y-2">
          <Skeleton className="h-3 w-full" />
          <Skeleton className="h-3 w-5/6" />
        </div>
      </section>

      {/* 予約枠の仮表示 */}
      <section className="mt-6">
        <Skeleton className="h-5 w-40" />
        <SlotGridSkeleton />
      </section>
    </div>
  );
}
