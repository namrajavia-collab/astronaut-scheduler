export function parseTimeToMinutes(t: string): number {
  const match = /^([0-2]?\d):([0-5]\d)$/.exec(t);
  if (!match) throw new Error('Invalid time format, expect HH:MM (00:00 - 23:59)');
  const h = Number(match[1]);
  const m = Number(match[2]);
  if (h < 0 || h > 23) throw new Error('Hour must be 0-23');
  return h * 60 + m;
}

export function rangesOverlap(s1: number, e1: number, s2: number, e2: number): boolean {
  return s1 < e2 && s2 < e1;
}
