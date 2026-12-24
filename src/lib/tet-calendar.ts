const DAY = 24 * 60 * 60 * 1000;
const VIETNAM_OFFSET = 7 * 60 * 60 * 1000;

// Tết Đinh Mùi 2027. The preceding lunar month has 29 days.
const buds = Date.parse('2027-01-22T00:00:00+07:00'); // 15 tháng Chạp
const bloom = Date.parse('2027-01-30T00:00:00+07:00'); // 23 tháng Chạp
const festival = Date.parse('2027-02-06T00:00:00+07:00'); // Mùng 1
const spring = Date.parse('2027-02-09T00:00:00+07:00'); // Mùng 4
const end = Date.parse('2027-02-16T00:00:00+07:00'); // After mùng 10

export interface TetDay {
  date: string;
  phase: 'buds' | 'bloom' | 'festival' | 'spring' | null;
  index: number | null;
  next: number | null;
}

export function tetDay(now: number): TetDay {
  const date = new Date(now + VIETNAM_OFFSET).toISOString().slice(0, 10);
  if (now < buds || now >= end) {
    return { date, phase: null, index: null, next: now < buds ? buds : null };
  }

  const next = buds + (Math.floor((now - buds) / DAY) + 1) * DAY;
  if (now < bloom) return { date, phase: 'buds', index: null, next };

  const phase = now < festival ? 'bloom' : now < spring ? 'festival' : 'spring';
  const index = Math.floor((now - bloom) / DAY);
  return { date, phase, index, next };
}
