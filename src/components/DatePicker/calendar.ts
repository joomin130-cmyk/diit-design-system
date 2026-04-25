/**
 * DatePicker 전용 date 유틸.
 * 외부 라이브러리 없이 native Date만 사용한다.
 * 모든 비교·계산은 '날짜(자정 기준)' 단위. 시각 성분은 무시.
 */

export function startOfDay(d: Date): Date {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  return x;
}

export function isSameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export function isSameMonth(a: Date, b: Date): boolean {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth();
}

export function isBefore(a: Date, b: Date): boolean {
  return startOfDay(a).getTime() < startOfDay(b).getTime();
}

export function isAfter(a: Date, b: Date): boolean {
  return startOfDay(a).getTime() > startOfDay(b).getTime();
}

export function addDays(d: Date, n: number): Date {
  const x = new Date(d);
  x.setDate(x.getDate() + n);
  return x;
}

export function addMonths(d: Date, n: number): Date {
  const x = new Date(d.getFullYear(), d.getMonth() + n, 1);
  return x;
}

export function startOfMonth(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth(), 1);
}

export function endOfMonth(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth() + 1, 0);
}

export function differenceInDays(a: Date, b: Date): number {
  const ms = startOfDay(a).getTime() - startOfDay(b).getTime();
  return Math.round(ms / 86400000);
}

export function clamp(d: Date, min?: Date | null, max?: Date | null): Date {
  if (min && isBefore(d, min)) return new Date(min);
  if (max && isAfter(d, max)) return new Date(max);
  return d;
}

/**
 * 6×7 달력 매트릭스. 주 시작 = 일요일.
 * outside-month 날짜 포함 (앞뒤 여백).
 */
export function getMonthMatrix(year: number, month: number): Date[][] {
  const first = new Date(year, month, 1);
  const startWeekday = first.getDay();
  const gridStart = addDays(first, -startWeekday);
  const matrix: Date[][] = [];
  for (let w = 0; w < 6; w++) {
    const row: Date[] = [];
    for (let d = 0; d < 7; d++) {
      row.push(addDays(gridStart, w * 7 + d));
    }
    matrix.push(row);
  }
  return matrix;
}

export function formatYMD(d: Date, sep = "."): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}${sep}${m}${sep}${day}`;
}

/** 한국어 짧은 요일 — 단일 모드 trigger의 요일 라벨에 사용 */
export function koWeekdayShort(d: Date): string {
  return ["일", "월", "화", "수", "목", "금", "토"][d.getDay()];
}

export const KO_WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"] as const;
