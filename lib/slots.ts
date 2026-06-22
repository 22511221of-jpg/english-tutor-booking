// すべての時間枠は「日本時間(JST, Asia/Tokyo)」を基準に扱う。
// 生徒は日本時間で枠を見る。講師の現地時間が深夜〜早朝(22:00〜翌8:00)になる枠は予約不可。

export const STUDENT_TZ = "Asia/Tokyo";

// 表示する時間枠: 6:00〜23:30 を 30分刻み
const SLOT_START_HOUR = 6;
const SLOT_END_HOUR = 24; // 24時(=翌0時)の手前まで
const SLOT_STEP_MIN = 30;

// 講師の現地で「夜」とみなす時間帯(予約不可)
const NIGHT_FROM = 22; // 22:00〜
const NIGHT_TO = 8; // 〜翌8:00 (8:00ちょうどは可)

export type DayInfo = {
  date: string; // "YYYY-MM-DD" (JST)
  label: string; // "6/22"
  weekday: string; // "月"
  isWeekend: boolean;
};

const WEEKDAYS_JA = ["日", "月", "火", "水", "木", "金", "土"];

/** 今日(JST)を起点に offsetDays 日後の日付情報を返す */
function jstDayInfo(offsetDays: number): DayInfo {
  // 現在時刻を JST の年月日に変換
  const now = new Date();
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: STUDENT_TZ,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const y = Number(parts.find((p) => p.type === "year")!.value);
  const m = Number(parts.find((p) => p.type === "month")!.value);
  const d = Number(parts.find((p) => p.type === "day")!.value);

  // UTC上で日付計算(タイムゾーンのずれを避けるため)
  const base = new Date(Date.UTC(y, m - 1, d));
  base.setUTCDate(base.getUTCDate() + offsetDays);

  const yy = base.getUTCFullYear();
  const mm = base.getUTCMonth() + 1;
  const dd = base.getUTCDate();
  const weekdayIdx = base.getUTCDay();

  return {
    date: `${yy}-${String(mm).padStart(2, "0")}-${String(dd).padStart(2, "0")}`,
    label: `${mm}/${dd}`,
    weekday: WEEKDAYS_JA[weekdayIdx],
    isWeekend: weekdayIdx === 0 || weekdayIdx === 6,
  };
}

/** 今日から numDays 日分の日付リスト(JST) */
export function getDays(numDays = 7): DayInfo[] {
  return Array.from({ length: numDays }, (_, i) => jstDayInfo(i));
}

/** 1日分の時間枠("HH:mm" の配列, JST) */
export function getTimeSlots(): string[] {
  const slots: string[] = [];
  for (let h = SLOT_START_HOUR; h < SLOT_END_HOUR; h++) {
    for (let mi = 0; mi < 60; mi += SLOT_STEP_MIN) {
      slots.push(`${String(h).padStart(2, "0")}:${String(mi).padStart(2, "0")}`);
    }
  }
  return slots;
}

/** 枠のキー "YYYY-MM-DD HH:mm" (JST) */
export function slotKey(date: string, time: string): string {
  return `${date} ${time}`;
}

/** JSTの日時を、講師の現地タイムゾーンでの時刻(時+分/60)に変換 */
function tutorLocalHour(date: string, time: string, timezone: string): number {
  // JST は UTC+9 固定(サマータイムなし)
  const iso = `${date}T${time}:00+09:00`;
  const instant = new Date(iso);
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: timezone,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(instant);
  const hour = Number(parts.find((p) => p.type === "hour")!.value);
  const minute = Number(parts.find((p) => p.type === "minute")!.value);
  return hour + minute / 60;
}

/** 講師の現地が深夜〜早朝(22:00〜翌8:00)で、予約不可かどうか */
export function isNightForTutor(date: string, time: string, timezone: string): boolean {
  const h = tutorLocalHour(date, time, timezone);
  return h >= NIGHT_FROM || h < NIGHT_TO;
}

/** 講師の現地時刻を "HH:mm" で返す(参考表示用) */
export function tutorLocalTimeLabel(date: string, time: string, timezone: string): string {
  const iso = `${date}T${time}:00+09:00`;
  const instant = new Date(iso);
  return new Intl.DateTimeFormat("en-US", {
    timeZone: timezone,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(instant);
}
