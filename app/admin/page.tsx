"use client";

import { useEffect, useMemo, useState } from "react";
import { Card } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { TUTORS } from "@/lib/tutors";
import {
  getDays,
  getTimeSlots,
  isNightForTutor,
  slotKey,
  tutorLocalTimeLabel,
} from "@/lib/slots";
import { DaySelector } from "@/components/DaySelector";
import { loadForTutor, saveForTutor } from "@/lib/availability";

export default function AdminPage() {
  const days = useMemo(() => getDays(), []);
  const times = useMemo(() => getTimeSlots(), []);

  const [tutorId, setTutorId] = useState(TUTORS[0].id);
  const [selectedDay, setSelectedDay] = useState(days[0]?.date ?? "");
  const [slots, setSlots] = useState<Set<string>>(new Set());
  const [savedAt, setSavedAt] = useState<string | null>(null);

  const tutor = TUTORS.find((t) => t.id === tutorId)!;

  useEffect(() => {
    setSlots(loadForTutor(tutorId));
    setSavedAt(null);
  }, [tutorId]);

  function toggle(time: string) {
    const key = slotKey(selectedDay, time);
    const next = new Set(slots);
    if (next.has(key)) next.delete(key);
    else next.add(key);
    setSlots(next);
    saveForTutor(tutorId, next);
    setSavedAt(new Date().toLocaleTimeString("ja-JP"));
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-semibold tracking-tight">運営管理</h1>
        <p className="text-muted-foreground mt-2 text-sm">
          講師の空き時間を入力します。変更は自動保存され、生徒側の画面に反映されます。
        </p>
      </div>

      {/* 設定 */}
      <Card className="gap-5 p-6">
        <div className="space-y-2">
          <label className="text-sm font-medium">講師</label>
          <Select value={tutorId} onValueChange={(v) => setTutorId(v as string)}>
            <SelectTrigger className="w-full">
              <SelectValue>
                {() => {
                  const t = TUTORS.find((x) => x.id === tutorId)!;
                  return `${t.name}（${t.country}出身 / ${t.residence}在住）`;
                }}
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              {TUTORS.map((t) => (
                <SelectItem key={t.id} value={t.id}>
                  {t.name}（{t.country}出身 / {t.residence}在住）
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="bg-muted text-muted-foreground rounded-lg p-4 text-xs leading-relaxed">
          <span className="text-foreground font-medium">{tutor.name}</span>
          さんの現地タイムゾーン:{" "}
          <span className="text-foreground font-medium">{tutor.timezone}</span>
          <br />
          現地が深夜〜早朝（22:00〜翌8:00）になる枠は入力できません（自動で予約不可）。
        </div>
      </Card>

      {/* 日付 */}
      <div className="mt-8">
        <div className="mb-4 flex items-end justify-between gap-2">
          <h2 className="text-lg font-semibold tracking-tight">空き時間</h2>
          <span className="text-muted-foreground h-4 text-xs">
            {savedAt ? `保存しました ${savedAt}` : ""}
          </span>
        </div>

        <DaySelector days={days} selected={selectedDay} onSelect={setSelectedDay} />

        {/* 時間枠トグル */}
        <div className="mt-6 grid grid-cols-3 gap-2 sm:grid-cols-4">
          {times.map((time) => {
            const key = slotKey(selectedDay, time);
            const isNight = isNightForTutor(selectedDay, time, tutor.timezone);
            const isOn = slots.has(key);
            const local = tutorLocalTimeLabel(selectedDay, time, tutor.timezone);

            return (
              <button
                key={key}
                type="button"
                disabled={isNight}
                onClick={() => toggle(time)}
                title={isNight ? `現地 ${local} は深夜帯` : undefined}
                className={cn(
                  "flex h-12 flex-col items-center justify-center gap-0.5 rounded-lg border text-sm transition-colors",
                  isNight
                    ? "border-transparent bg-muted text-muted-foreground/40 cursor-not-allowed"
                    : isOn
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card text-foreground hover:bg-muted",
                )}
              >
                <span className="font-medium">{time}</span>
                <span
                  className={cn(
                    "text-[10px]",
                    isOn ? "text-primary-foreground/70" : "text-muted-foreground",
                  )}
                >
                  現地{local}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
