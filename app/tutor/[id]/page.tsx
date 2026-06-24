"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ChevronLeft, MapPin, Check } from "lucide-react";
import { TutorAvatar } from "@/components/Avatar";
import { DaySelector } from "@/components/DaySelector";
import { SlotGridSkeleton } from "@/components/Skeleton";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { getTutor } from "@/lib/tutors";
import { getDays, getTimeSlots, isNightForTutor, slotKey } from "@/lib/slots";
import { loadForTutor } from "@/lib/availability";

export default function TutorDetailPage() {
  const params = useParams<{ id: string }>();
  const tutor = getTutor(params.id);

  const days = useMemo(() => getDays(), []);
  const times = useMemo(() => getTimeSlots(), []);
  const [selectedDay, setSelectedDay] = useState(days[0]?.date ?? "");
  const [available, setAvailable] = useState<Set<string>>(new Set());
  const [loaded, setLoaded] = useState(false);
  const [booked, setBooked] = useState<string | null>(null);

  useEffect(() => {
    if (!tutor) return;
    const timer = setTimeout(() => {
      setAvailable(loadForTutor(tutor.id));
      setLoaded(true);
    }, 250);
    return () => clearTimeout(timer);
  }, [tutor]);

  if (!tutor) {
    return (
      <div className="py-16 text-center">
        <p className="text-muted-foreground text-sm">
          講師が見つかりませんでした。
        </p>
        <Link href="/" className="text-primary mt-4 inline-block text-sm underline-offset-4 hover:underline">
          講師一覧へ戻る
        </Link>
      </div>
    );
  }

  const daySlots = times.map((time) => {
    const key = slotKey(selectedDay, time);
    const isOpen = available.has(key);
    const isNight = isNightForTutor(selectedDay, time, tutor.timezone);
    return { time, key, bookable: isOpen && !isNight };
  });
  const openCount = daySlots.filter((s) => s.bookable).length;

  function handleBook(time: string) {
    setBooked(`${selectedDay} ${time}`);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  return (
    <div>
      <Link
        href="/"
        className="text-muted-foreground hover:text-foreground -ml-1 inline-flex items-center gap-1 text-sm transition-colors"
      >
        <ChevronLeft className="size-4" />
        講師一覧
      </Link>

      {booked && (
        <div className="border-success/30 bg-success/10 mt-4 flex items-start gap-3 rounded-xl border p-4">
          <span className="bg-success text-success-foreground mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full">
            <Check className="size-3.5" />
          </span>
          <div className="flex-1">
            <p className="text-sm font-semibold">予約しました</p>
            <p className="text-muted-foreground mt-1 text-sm">
              {tutor.name} 先生 / {booked}（日本時間）
            </p>
            <button
              onClick={() => setBooked(null)}
              className="text-muted-foreground hover:text-foreground mt-2 text-xs underline-offset-4 hover:underline"
            >
              閉じる
            </button>
          </div>
        </div>
      )}

      {/* プロフィール */}
      <Card className="mt-6 gap-5 p-6">
        <div className="flex items-center gap-4">
          <TutorAvatar
            name={tutor.name}
            src={tutor.photoUrl}
            className="size-20 text-lg"
          />
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-semibold tracking-tight">
                {tutor.name}
              </h1>
              <span aria-hidden>{tutor.flag}</span>
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              <Badge variant="secondary">{tutor.country}出身</Badge>
              <Badge variant="outline">
                <MapPin className="size-3" />
                {tutor.residence}在住
              </Badge>
            </div>
          </div>
        </div>

        <Separator />

        <p className="text-muted-foreground text-sm leading-relaxed">
          {tutor.bio}
        </p>
      </Card>

      {/* 予約 */}
      <section className="mt-8">
        <div className="mb-4">
          <h2 className="text-lg font-semibold tracking-tight">予約可能な時間</h2>
          <p className="text-muted-foreground mt-1 text-sm">
            時間はすべて日本時間です。色付きの枠が予約できます。
          </p>
        </div>

        <DaySelector days={days} selected={selectedDay} onSelect={setSelectedDay} />

        <div className="mt-6">
          {!loaded ? (
            <SlotGridSkeleton />
          ) : openCount === 0 ? (
            <p className="bg-muted text-muted-foreground rounded-xl p-6 text-center text-sm">
              この日に予約できる枠はありません。別の日を選んでみてください。
            </p>
          ) : (
            <div className="grid grid-cols-4 gap-1.5 sm:grid-cols-5">
              {daySlots.map(({ time, key, bookable }) => (
                <button
                  key={key}
                  type="button"
                  disabled={!bookable}
                  onClick={() => handleBook(time)}
                  className={cn(
                    "h-9 rounded-md border text-xs font-medium tabular-nums transition-colors",
                    bookable
                      ? "border-primary/70 bg-primary/10 text-primary font-semibold hover:bg-primary hover:text-primary-foreground"
                      : "border-transparent bg-muted text-muted-foreground/40 cursor-not-allowed",
                  )}
                >
                  {time}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
