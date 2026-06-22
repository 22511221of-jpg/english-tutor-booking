"use client";

import type { DayInfo } from "@/lib/slots";
import { cn } from "@/lib/utils";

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
    <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
      {days.map((day) => {
        const isActive = day.date === selected;
        return (
          <button
            key={day.date}
            type="button"
            onClick={() => onSelect(day.date)}
            aria-pressed={isActive}
            className={cn(
              "flex w-14 shrink-0 flex-col items-center gap-0.5 rounded-lg border py-2 text-center transition-colors",
              isActive
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card text-foreground hover:bg-muted",
            )}
          >
            <span
              className={cn(
                "text-xs",
                isActive ? "text-primary-foreground/80" : "text-muted-foreground",
              )}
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
