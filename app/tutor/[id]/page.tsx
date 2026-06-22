"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Avatar } from "@/components/Avatar";
import { DaySelector } from "@/components/DaySelector";
import { SlotGridSkeleton } from "@/components/Skeleton";
import { getTutor } from "@/lib/tutors";
import {
  getDays,
  getTimeSlots,
  isNightForTutor,
  slotKey,
} from "@/lib/slots";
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
    // localStorage 読み込み中はスケルトンを見せる(少しだけ待ってから表示)
    const timer = setTimeout(() => {
      setAvailable(loadForTutor(tutor.id));
      setLoaded(true);
    }, 350);
    return () => clearTimeout(timer);
  }, [tutor]);

  if (!tutor) {
    return (
      <div className="text-center">
        <p className="text-slate-600">講師が見つかりませんでした。</p>
        <Link href="/" className="mt-3 inline-block text-blue-600 underline">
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
  const hasAny = daySlots.some((s) => s.bookable);

  function handleBook(time: string) {
    setBooked(`${selectedDay} ${time}`);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  return (
    <div>
      <Link href="/" className="text-sm text-slate-500 hover:underline">
        ‹ 講師一覧
      </Link>

      {booked && (
        <div className="mt-3 rounded-xl border border-green-300 bg-green-50 p-4 text-green-800 animate-fade-in-up">
          <p className="font-semibold">予約しました 🎉</p>
          <p className="mt-1 text-sm">
            {tutor.name} 先生 / {booked}（日本時間）
          </p>
          <button
            onClick={() => setBooked(null)}
            className="mt-2 text-sm text-green-700 underline"
          >
            閉じる
          </button>
        </div>
      )}

      {/* プロフィール */}
      <section className="mt-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm animate-fade-in-up">
        <div className="flex items-center gap-4">
          <Avatar name={tutor.name} color={tutor.color} size={72} />
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold text-slate-900">{tutor.name}</h1>
              <span className="text-xl leading-none">{tutor.flag}</span>
            </div>
            <p className="mt-1 text-sm text-slate-500">
              {tutor.country}出身 ・ {tutor.residence}在住
            </p>
          </div>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-slate-700">{tutor.bio}</p>
      </section>

      {/* 予約 */}
      <section
        className="mt-6 animate-fade-in-up"
        style={{ animationDelay: "80ms" }}
      >
        <h2 className="mb-1 text-lg font-bold text-slate-900">予約可能な時間</h2>
        <p className="mb-3 text-xs text-slate-500">
          時間はすべて日本時間です。グレーの枠は予約できません。
        </p>

        <DaySelector days={days} selected={selectedDay} onSelect={setSelectedDay} />

        {!loaded ? (
          <SlotGridSkeleton />
        ) : (
          <>
            {!hasAny && (
              <p className="mt-4 rounded-xl bg-slate-100 p-4 text-center text-sm text-slate-500">
                この日に予約できる枠はありません。別の日を選んでみてください。
              </p>
            )}

            <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-4">
              {daySlots.map(({ time, key, bookable }) => (
                <button
                  key={key}
                  type="button"
                  disabled={!bookable}
                  onClick={() => handleBook(time)}
                  className={
                    bookable
                      ? "rounded-lg border border-blue-600 bg-white py-2.5 text-sm font-semibold text-blue-700 transition-transform duration-150 ease-out hover:scale-[1.03] hover:bg-blue-50 active:scale-95"
                      : "cursor-not-allowed rounded-lg border border-slate-200 bg-slate-100 py-2.5 text-sm text-slate-300"
                  }
                >
                  {time}
                </button>
              ))}
            </div>
          </>
        )}
      </section>
    </div>
  );
}
