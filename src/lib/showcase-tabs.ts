// Keep the server-rendered panels readable until keyboard navigation is available.
export function setupTabs(
  section: HTMLElement,
  initial: string,
  onSelect: (panel: HTMLElement) => void,
) {
  const rail = section.querySelector<HTMLElement>('.rail')!;
  const vertical =
    rail.querySelector('[role="tablist"]')?.getAttribute('aria-orientation') === 'vertical';
  const tabs = Array.from(rail.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  const line = rail.querySelector<HTMLElement>('.line')!;
  const panels = tabs.map((tab) => document.getElementById(tab.getAttribute('aria-controls')!)!);
  let current = -1;
  function fadeEdges() {
    rail.classList.toggle('more-left', rail.scrollLeft > 1);
    rail.classList.toggle('more-right', rail.scrollWidth - rail.clientWidth - rail.scrollLeft > 1);
  }
  rail.addEventListener('scroll', fadeEdges);
  function align() {
    const tab = tabs[current];
    if (vertical) {
      line.style.height = tab.offsetHeight + 'px';
      line.style.transform = `translateY(${tab.offsetTop}px)`;
      return;
    }
    line.style.width = tab.offsetWidth + 'px';
    line.style.transform = `translateX(${tab.offsetLeft}px)`;
    const offset = tab.getBoundingClientRect().left - rail.getBoundingClientRect().left;
    if (offset < 16 || offset + tab.offsetWidth > rail.clientWidth - 16) {
      rail.scrollLeft += offset + (tab.offsetWidth - rail.clientWidth) / 2;
    }
    fadeEdges();
  }
  function select(index: number) {
    if (current === index) return;
    current = index;
    tabs.forEach((tab, i) => {
      const selected = i === index;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      panels[i].inert = !selected;
    });
    onSelect(panels[index]);
    align();
  }
  tabs.forEach((tab, i) => {
    panels[i].setAttribute('role', 'tabpanel');
    if (!panels[i].querySelector('a,button')) panels[i].tabIndex = 0;
    panels[i].setAttribute('aria-labelledby', tab.id);
    tab.addEventListener('click', () => select(i));
    tab.addEventListener('keydown', (event) => {
      const count = tabs.length;
      const next: Record<string, number> = {
        [vertical ? 'ArrowDown' : 'ArrowRight']: (i + 1) % count,
        [vertical ? 'ArrowUp' : 'ArrowLeft']: (i + count - 1) % count,
        Home: 0,
        End: count - 1,
      };
      if (!(event.key in next)) return;
      event.preventDefault();
      select(next[event.key]);
      tabs[current].focus({ preventScroll: true });
    });
  });
  rail.hidden = false;
  section.classList.add('enhanced');
  select(
    Math.max(
      0,
      panels.findIndex((panel) => panel.id === initial),
    ),
  );
  const observer = new ResizeObserver(align);
  observer.observe(rail);
  observer.observe(line.parentElement!);
  document.fonts.ready.then(() => {
    align();
    rail.classList.add('ready');
  });
}
