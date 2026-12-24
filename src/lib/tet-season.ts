import { tetDay } from './tet-calendar';

export function startTet() {
  const root = document.documentElement;
  const stage = document.querySelector<HTMLElement>('[data-tet-stage]');
  const letter = stage?.querySelector<HTMLDialogElement>('#tet-letter');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  // The preview clock exists only on the local dev server.
  const preview = import.meta.env.DEV ? new URLSearchParams(location.search).get('tet') : null;
  const instant =
    preview && Date.parse(preview + (preview.includes('T') ? '' : 'T12:00:00') + '+07:00');
  const offset = instant ? instant - Date.now() : 0;
  let day = tetDay(Date.now() + offset);
  if (import.meta.env.DEV && preview && instant) {
    root.classList.remove('christmas');
    void import('./tet-preview').then(({ showPreview }) => showPreview(preview, () => day.date));
  }

  let inView = false;
  let updateTimer: number;
  let fireworks: ReturnType<typeof import('./tet-fireworks').launch>;

  // Freeze both timelines while a letter is open or the hero is out of sight.
  // The daily word follows the clock independently of the animation loop.
  function syncMotion() {
    if (!stage) return;
    const enabled = !!day.phase && !reduced.matches;
    const idle = !inView || document.hidden || !!letter?.open;
    stage.toggleAttribute('data-playing', enabled);
    stage.toggleAttribute('data-tet-idle', enabled && idle);
    if (!enabled || day.phase !== 'festival') {
      fireworks?.stop();
      fireworks = undefined;
      return;
    }
    if (fireworks) {
      fireworks.setRunning(!idle);
    } else if (!idle) {
      void import('./tet-fireworks').then(({ launch }) => {
        if (fireworks || day.phase !== 'festival' || reduced.matches) return;
        const canvas = stage.querySelector('canvas');
        if (canvas) {
          fireworks = launch(canvas);
          fireworks?.setRunning(!stage.hasAttribute('data-tet-idle'));
        }
      });
    }
  }

  function refresh() {
    const now = Date.now() + offset;
    day = tetDay(now);
    clearTimeout(updateTimer);
    if (day.next !== null) {
      // Distant dates can exceed the signed 32-bit timer limit.
      updateTimer = window.setTimeout(refresh, Math.min(day.next - now, 86_400_000));
    }
    if (root.dataset.tetDate !== (day.phase ? day.date : undefined)) {
      if (day.phase) {
        root.classList.remove('christmas');
        root.dataset.tet = day.phase;
        root.dataset.tetDate = day.date;
      } else {
        delete root.dataset.tet;
        delete root.dataset.tetDate;
      }
      if (day.index === null) delete root.dataset.tetIndex;
      else root.dataset.tetIndex = String(day.index);
      document.dispatchEvent(new Event('tet:change'));
    }
    syncMotion();
  }

  refresh();
  if (day.next === null) return;
  if (stage) {
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      syncMotion();
    });
    observer.observe(stage);
    if (letter) new MutationObserver(syncMotion).observe(letter, { attributeFilter: ['open'] });
    reduced.addEventListener('change', syncMotion);
  }
  window.addEventListener('pageshow', refresh);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) syncMotion();
    else refresh();
  });
}
