"use client";

import type { DayInfo } from "@/lib/slots";

export function DaySelector({
  days,
  selected,
  onSelect,
}: {
  days: DayInfo[];
  selected: string;
  onSelect: (date: string) => void;
}) {
  return (
    <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
      {days.map((day) => {
        const isActive = day.date === selected;
        return (
          <button
            key={day.date}
            type="button"
            onClick={() => onSelect(day.date)}
            className={`flex w-14 shrink-0 flex-col items-center rounded-xl border py-2 text-center transition ${
              isActive
                ? "border-blue-600 bg-blue-600 text-white"
                : "border-slate-200 bg-white text-slate-700"
            }`}
          >
            <span
              className={`text-xs ${
                isActive
                  ? "text-blue-100"
                  : day.isWeekend
                    ? "text-rose-500"
                    : "text-slate-400"
              }`}
            >
              {day.weekday}
            </span>
            <span className="text-sm font-semibold">{day.label}</span>
          </button>
        );
      })}
    </div>
  );
}
