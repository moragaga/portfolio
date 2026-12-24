export function keepOpenedDetailsVisible(container: HTMLElement): void {
  container.addEventListener('click', (event) => {
    if (!event.isTrusted || event.defaultPrevented || !(event.target instanceof Element)) return;

    const summary = event.target.closest<HTMLElement>('details[name] > summary:first-of-type');
    const details = summary?.parentElement;
    if (!summary || !container.contains(summary) || !(details instanceof HTMLDetailsElement) || details.open) return;

    const initialTop = summary.getBoundingClientRect().top;
    requestAnimationFrame(() => {
      if (event.defaultPrevented || !details.open) return;

      const { top, height } = summary.getBoundingClientRect();
      if (height === 0 || top >= initialTop) return;

      const scrollPadding = getComputedStyle(document.documentElement).scrollPaddingBlockStart;
      const visibleTop = Number.parseFloat(scrollPadding) || 0;
      if (top < visibleTop) {
        summary.scrollIntoView({ block: 'start', inline: 'nearest', behavior: 'auto' });
      }
    });
  });
}
