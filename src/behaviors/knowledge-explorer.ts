import { keepOpenedDetailsVisible } from './details-scroll.ts';

function connectSelectionLinks(
  links: NodeListOf<HTMLAnchorElement>,
  select: (id: string) => void,
) {
  for (const link of links) {
    link.addEventListener('click', (event) => {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      select(link.hash.slice(1));
    });
  }
}

function updateCurrentLinks(links: NodeListOf<HTMLAnchorElement>, id: string) {
  for (const link of links) {
    if (link.hash === `#${id}`) {
      link.setAttribute('aria-current', 'true');
    } else {
      link.removeAttribute('aria-current');
    }
  }
}

function focusTechnologyElement(element: HTMLElement) {
  element.focus({ preventScroll: true });
  const { top, bottom } = element.getBoundingClientRect();
  const root = document.documentElement;
  const visibleTop = Number.parseFloat(getComputedStyle(root).scrollPaddingBlockStart) || 0;
  if (top < visibleTop || bottom > root.clientHeight) {
    element.scrollIntoView({ block: top < visibleTop ? 'start' : 'nearest', inline: 'nearest', behavior: 'auto' });
  }
}

export function initializeKnowledgeExplorer(explorer: HTMLElement): void {
  keepOpenedDetailsVisible(explorer);
  const views = explorer.querySelectorAll<HTMLElement>('[data-knowledge-view]');
  const viewLinks = explorer.querySelectorAll<HTMLAnchorElement>('[data-view-link]');
  let activeView: string | undefined;
  let activeDetail: { panel: HTMLElement; grid: HTMLElement; trigger: HTMLButtonElement } | undefined;

  function closeTechnologyDetail(restoreFocus = false) {
    if (!activeDetail) return;
    const { panel, grid, trigger } = activeDetail;
    activeDetail = undefined;
    panel.hidden = true;
    grid.hidden = false;
    trigger.setAttribute('aria-expanded', 'false');
    if (restoreFocus) focusTechnologyElement(trigger);
  }

  function selectView(id: string) {
    if (id === activeView) return;
    closeTechnologyDetail();
    activeView = id;
    for (const view of views) view.hidden = view.id !== id;
    updateCurrentLinks(viewLinks, id);
  }

  for (const view of views) {
    const groups = view.querySelectorAll<HTMLElement>('[data-knowledge-group]');
    const links = view.querySelectorAll<HTMLAnchorElement>('[data-group-link]');
    const picker = view.querySelector<HTMLElement>('[data-group-picker]');
    const select = picker?.querySelector('select');
    let activeGroup: string | undefined;

    function selectGroup(id: string) {
      if (id === activeGroup) return;
      if (view.id === 'tecnologias') closeTechnologyDetail();
      activeGroup = id;
      for (const group of groups) group.hidden = group.id !== id;
      if (select) select.value = id;
      updateCurrentLinks(links, id);
    }

    if (groups[0]) selectGroup(groups[0].id);
    connectSelectionLinks(links, selectGroup);
    if (picker && select) {
      select.addEventListener('change', () => selectGroup(select.value));
      picker.hidden = false;
    }
  }

  explorer.addEventListener('click', (event) => {
    if (!(event.target instanceof Element) || event.target.closest('[data-knowledge-explorer]') !== explorer) return;

    const trigger = event.target.closest<HTMLButtonElement>('button[data-technology-trigger]');
    if (trigger && !activeDetail) {
      const grid = trigger.closest<HTMLElement>('[data-technology-grid]');
      const group = grid?.closest<HTMLElement>('[data-knowledge-group]');
      const detailId = trigger.getAttribute('aria-controls');
      const panel = detailId && group?.querySelector<HTMLElement>(`#${CSS.escape(detailId)}[data-technology-detail]`);
      const heading = panel && panel.querySelector<HTMLElement>('h4');
      if (!grid || !panel || !heading) return;

      activeDetail = { panel, grid, trigger };
      trigger.setAttribute('aria-expanded', 'true');
      grid.hidden = true;
      panel.hidden = false;
      focusTechnologyElement(heading);
    } else if (
      activeDetail?.panel.contains(event.target) && event.target.closest('button[data-technology-return]')
    ) {
      closeTechnologyDetail(true);
    }
  });

  explorer.addEventListener('keydown', (event) => {
    if (
      event.key === 'Escape' && !event.defaultPrevented &&
      event.target instanceof Node && activeDetail?.panel.contains(event.target)
    ) {
      event.preventDefault();
      event.stopPropagation();
      closeTechnologyDetail(true);
    }
  });

  for (const panel of explorer.querySelectorAll<HTMLElement>('[data-technology-detail]')) panel.hidden = true;
  for (const button of explorer.querySelectorAll<HTMLButtonElement>('[data-technology-return]')) button.hidden = false;
  for (const grid of explorer.querySelectorAll<HTMLElement>('[data-technology-grid]')) grid.hidden = false;

  if (views[0]) selectView(views[0].id);
  connectSelectionLinks(viewLinks, selectView);
}
