import { Card } from "@/components/ui/card";
import { Skeleton, SlotGridSkeleton } from "@/components/Skeleton";

export default function Loading() {
  return (
    <div>
      <Skeleton className="h-4 w-24" />

      {/* プロフィールの仮表示 */}
      <Card className="mt-6 gap-5 p-6">
        <div className="flex items-center gap-4">
          <Skeleton className="size-16 rounded-full" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-5 w-28" />
            <Skeleton className="h-5 w-40" />
          </div>
        </div>
        <Skeleton className="h-px w-full" />
        <div className="space-y-2">
          <Skeleton className="h-3.5 w-full" />
          <Skeleton className="h-3.5 w-4/5" />
        </div>
      </Card>

      {/* 予約枠の仮表示 */}
      <section className="mt-8">
        <Skeleton className="h-6 w-40" />
        <div className="mt-6">
          <SlotGridSkeleton />
        </div>
      </section>
    </div>
  );
}
