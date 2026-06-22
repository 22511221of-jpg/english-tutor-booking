"use client";

import { useEffect, useMemo, useState } from "react";
import { DaySelector } from "@/components/DaySelector";
import { TUTORS } from "@/lib/tutors";
import {
  getDays,
  getTimeSlots,
  isNightForTutor,
  slotKey,
  tutorLocalTimeLabel,
} from "@/lib/slots";
import { loadForTutor, saveForTutor } from "@/lib/availability";

export default function AdminPage() {
  const days = useMemo(() => getDays(), []);
  const times = useMemo(() => getTimeSlots(), []);

  const [tutorId, setTutorId] = useState(TUTORS[0].id);
  const [selectedDay, setSelectedDay] = useState(days[0]?.date ?? "");
  const [slots, setSlots] = useState<Set<string>>(new Set());
  const [savedAt, setSavedAt] = useState<string | null>(null);

  const tutor = TUTORS.find((t) => t.id === tutorId)!;

  // 講師を切り替えたら、その講師の保存済みデータを読み込む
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
      <h1 className="text-xl font-bold text-slate-900 animate-fade-in-up">
        運営管理 — 空き時間入力
      </h1>
      <p className="mt-1 text-sm text-slate-500">
        講師を選び、空いている枠をタップしてON/OFF。変更は自動保存され、生徒側の画面に反映されます。
      </p>

      {/* 講師選択 */}
      <label className="mt-5 block text-sm font-medium text-slate-700">
        講師
        <select
          value={tutorId}
          onChange={(e) => setTutorId(e.target.value)}
          className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-base"
        >
          {TUTORS.map((t) => (
            <option key={t.id} value={t.id}>
              {t.name}（{t.country}出身 / {t.residence}在住）
            </option>
          ))}
        </select>
      </label>

      <p className="mt-3 rounded-lg bg-slate-100 px-3 py-2 text-xs text-slate-500">
        {tutor.name}さんの現地タイムゾーン: <b>{tutor.timezone}</b>
        <br />
        現地が深夜〜早朝(22:00〜翌8:00)になる枠は、入力できません（自動で予約不可）。
      </p>

      {/* 日付選択 */}
      <div className="mt-5">
        <DaySelector days={days} selected={selectedDay} onSelect={setSelectedDay} />
      </div>

      {savedAt && (
        <p className="mt-3 text-right text-xs text-green-600">保存しました ✓ {savedAt}</p>
      )}

      {/* 時間枠トグル */}
      <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4">
        {times.map((time) => {
          const key = slotKey(selectedDay, time);
          const isNight = isNightForTutor(selectedDay, time, tutor.timezone);
          const isOn = slots.has(key);
          const localLabel = tutorLocalTimeLabel(selectedDay, time, tutor.timezone);

          if (isNight) {
            return (
              <div
                key={key}
                className="flex cursor-not-allowed flex-col items-center rounded-lg border border-slate-200 bg-slate-100 py-1.5 text-slate-300"
                title={`現地 ${localLabel} は深夜帯`}
              >
                <span className="text-sm">{time}</span>
                <span className="text-[10px]">現地{localLabel}</span>
              </div>
            );
          }

          return (
            <button
              key={key}
              type="button"
              onClick={() => toggle(time)}
              className={`flex flex-col items-center rounded-lg border py-1.5 transition active:scale-95 ${
                isOn
                  ? "border-blue-600 bg-blue-600 text-white"
                  : "border-slate-300 bg-white text-slate-600 hover:bg-slate-50"
              }`}
            >
              <span className="text-sm font-medium">{time}</span>
              <span className={`text-[10px] ${isOn ? "text-blue-100" : "text-slate-400"}`}>
                現地{localLabel}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
