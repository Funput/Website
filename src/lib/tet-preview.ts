import { TET_WISHES } from './tet-wishes';

// Imported only by Astro dev when the URL contains ?tet=YYYY-MM-DD.
export function showPreview(value: string, currentDate: () => string) {
  const select = document.createElement('select');
  select.setAttribute('aria-label', 'Xem thử Tết 2027');
  select.style.cssText =
    'position:fixed;bottom:10px;left:10px;z-index:50;width:148px;max-width:44vw;font:12px system-ui;padding:7px;background:var(--paper);color:var(--ink);border-radius:8px;border:1px solid var(--line)';
  for (const [date, label] of [
    ['2027-01-22', 'Xuân chớm'],
    ['2027-01-30T12:00:00', 'Xuân về'],
    ['2027-02-05T23:59:52', 'Giao thừa sau 8s'],
    ['2027-02-06T12:00:00', 'Xuân rực rỡ'],
    ['2027-02-09T12:00:00', 'Dư âm mùa xuân'],
    ['2027-02-15T23:59:52', 'Kết thúc sau 8s'],
    ['2027-02-16', 'Hết Tết'],
  ]) {
    select.add(new Option(label, date));
  }
  const letters = document.createElement('optgroup');
  letters.label = '17 chữ lì xì';
  TET_WISHES.forEach(({ word }, i) => {
    const date = new Date(Date.UTC(2027, 0, 30 + i)).toISOString().slice(0, 10);
    const label = i < 7 ? `${23 + i} Chạp` : `Mùng ${i - 6}`;
    letters.append(new Option(`${label} · ${word}`, date));
  });
  select.append(letters);
  function selectDate(date: string) {
    if (![...select.options].some((o) => o.value === date)) select.add(new Option(date, date));
    select.value = date;
  }
  selectDate(value);
  select.onchange = () => {
    location.search = '?tet=' + select.value;
  };
  document.body.append(select);

  // Follow the simulated day across navigation, including language changes after midnight.
  function updateLinks() {
    const date = currentDate();
    for (const link of document.querySelectorAll<HTMLAnchorElement>('a[href^="/"]')) {
      if (link.origin !== location.origin || !link.pathname.endsWith('/')) continue;
      const url = new URL(link.href);
      url.searchParams.set('tet', date);
      link.href = url.pathname + url.search + url.hash;
    }
  }
  updateLinks();
  document.addEventListener('tet:change', () => {
    selectDate(currentDate());
    updateLinks();
  });
}
