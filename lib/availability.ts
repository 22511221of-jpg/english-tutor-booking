// 講師ごとの空き時間をブラウザの localStorage に保存する。
// 形式: { [tutorId]: string[] }  (string は slotKey "YYYY-MM-DD HH:mm")
// ※ 外部DBなし。今はこのブラウザ内にのみ保存される。

import { getDays, getTimeSlots, slotKey } from "./slots";

const STORAGE_KEY = "tutor-availability:v1";

export type AvailabilityMap = Record<string, string[]>;

/**
 * まだ運営が何も入力していない講師に表示するデフォルトの空き枠(JST 9:00〜21:30)。
 * 管理画面で保存すると、その内容で上書きされる。
 * ※講師の現地が深夜になる枠は、生徒側で別途グレーアウトされる。
 */
function defaultSlots(): Set<string> {
  const set = new Set<string>();
  const times = getTimeSlots().filter((t) => {
    const h = Number(t.slice(0, 2));
    return h >= 9 && h < 22;
  });
  for (const day of getDays()) {
    for (const t of times) set.add(slotKey(day.date, t));
  }
  return set;
}

export function loadAll(): AvailabilityMap {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? (parsed as AvailabilityMap) : {};
  } catch {
    return {};
  }
}

export function loadForTutor(tutorId: string): Set<string> {
  const all = loadAll();
  // 保存済みなら(空配列でも)それを使う。未保存ならデフォルトを返す。
  if (Object.prototype.hasOwnProperty.call(all, tutorId)) {
    return new Set(all[tutorId] ?? []);
  }
  return defaultSlots();
}

export function saveForTutor(tutorId: string, slots: Set<string>): void {
  if (typeof window === "undefined") return;
  const all = loadAll();
  all[tutorId] = Array.from(slots).sort();
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
}
