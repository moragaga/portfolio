import { keepOpenedDetailsVisible } from './details-scroll.ts';
import { matchesSearchQuery, prepareSearchQuery, tokenizeSearchText } from './knowledge-search.ts';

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

function updateCurrentLinks(links: NodeListOf<HTMLAnchorElement>, id?: string) {
  for (const link of links) {
    if (link.hash === `#${id}`) {
      link.setAttribute('aria-current', 'true');
    } else {
      link.removeAttribute('aria-current');
    }
  }
}

function countItems(count: number): string {
  return `${count} ${count === 1 ? 'elemento' : 'elementos'}`;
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
  const viewCounts = Array.from(explorer.querySelectorAll<HTMLElement>('[data-view-count]'));
  const views = Array.from(explorer.querySelectorAll<HTMLElement>('[data-knowledge-view]'), (element) => {
    const links = element.querySelectorAll<HTMLAnchorElement>('[data-group-link]');
    const picker = element.querySelector<HTMLElement>('[data-group-picker]');
    const select = picker?.querySelector('select');
    const groups = Array.from(element.querySelectorAll<HTMLElement>('[data-knowledge-group]'), (group) => {
      const link = Array.from(links).find((link) => link.hash === `#${group.id}`);
      return {
        element: group,
        label: group.dataset.knowledgeGroup,
        items: Array.from(group.querySelectorAll<HTMLElement>('[data-search-text]'), (element) => ({
          element,
          tokens: tokenizeSearchText(element.dataset.searchText ?? ''),
        })),
        count: group.querySelector<HTMLElement>('[data-group-count]'),
        link,
        linkCount: link?.querySelector<HTMLElement>('[data-navigation-count]'),
        option: Array.from(select?.options ?? []).find(({ value }) => value === group.id),
      };
    });

    return {
      element,
      groups,
      count: viewCounts.find(({ dataset }) => dataset.viewCount === element.id),
      links,
      picker,
      select,
      selectedGroup: groups[0]?.element.id,
      summary: element.querySelector<HTMLElement>('[data-search-summary]'),
      navigation: element.querySelector<HTMLElement>('[data-view-group-navigation]'),
      emptyState: element.querySelector<HTMLElement>('[data-search-empty]'),
      emptyQuery: element.querySelector<HTMLElement>('[data-search-empty-query]'),
    };
  });
  const viewLinks = explorer.querySelectorAll<HTMLAnchorElement>('[data-view-link]');
  const search = explorer.querySelector<HTMLElement>('[data-knowledge-search]');
  const input = search?.querySelector('input');
  const status = explorer.querySelector<HTMLElement>('[data-search-status]');
  const panels = explorer.querySelectorAll<HTMLElement>('[data-technology-detail]');
  const grids = explorer.querySelectorAll<HTMLElement>('[data-technology-grid]');
  let activeView = views[0];
  let activeDetail: { panel: HTMLElement; group: HTMLElement; trigger: HTMLButtonElement } | undefined;
  let query = prepareSearchQuery(input?.value ?? '');

  function render() {
    if (!activeView) return;
    updateCurrentLinks(viewLinks, activeView.element.id);
    for (const panel of panels) panel.hidden = panel !== activeDetail?.panel;
    for (const grid of grids) grid.hidden = Boolean(activeDetail && grid.parentElement === activeDetail.group);

    for (const view of views) {
      const isActive = view === activeView;
      view.element.hidden = !isActive;

      const { groups, links, select, selectedGroup, summary } = view;
      let total = 0;
      for (const group of groups) {
        let count = 0;
        for (const item of group.items) {
          const matches = matchesSearchQuery(item.tokens, query);
          if (isActive) item.element.hidden = !matches;
          if (matches) count++;
        }
        total += count;
        if (!isActive) continue;

        const hasDetail = group.element === activeDetail?.group;
        group.element.hidden = activeDetail ? !hasDetail : query ? count === 0 : group.element.id !== selectedGroup;
        if (group.count) group.count.textContent = countItems(count);
        if (group.link?.parentElement) group.link.parentElement.hidden = count === 0;
        if (group.linkCount) group.linkCount.textContent = String(count);
        if (group.option) {
          group.option.hidden = count === 0;
          group.option.disabled = count === 0;
          group.option.textContent = `${group.label} · ${count}`;
        }
      }

      if (view.count) view.count.textContent = String(total);
      if (!isActive) continue;

      updateCurrentLinks(links, query ? undefined : selectedGroup);
      if (select) {
        select.value = query ? '' : selectedGroup ?? '';
        select.disabled = total === 0;
      }

      const hasNoResults = query !== undefined && total === 0;
      if (view.navigation) view.navigation.hidden = hasNoResults;
      if (view.emptyState) view.emptyState.hidden = !hasNoResults;
      if (hasNoResults && view.emptyQuery) view.emptyQuery.textContent = input?.value ?? '';

      const message = query ? `Resultados de búsqueda · ${countItems(total)}` : '';
      if (summary) {
        summary.hidden = !query || Boolean(activeDetail);
        summary.textContent = message;
      }
      if (status && status.textContent !== message) status.textContent = message;
    }
  }

  function clearTechnologyDetail() {
    const trigger = activeDetail?.trigger;
    activeDetail = undefined;
    trigger?.setAttribute('aria-expanded', 'false');
    return trigger;
  }

  function updateSearch(value: string) {
    clearTechnologyDetail();
    query = prepareSearchQuery(value);
    render();
  }

  function clearSearch() {
    if (input) input.value = '';
    updateSearch('');
  }

  function returnToTechnologies() {
    const trigger = clearTechnologyDetail();
    render();
    if (trigger) focusTechnologyElement(trigger);
  }

  function selectView(id: string) {
    const view = views.find(({ element }) => element.id === id);
    if (!view || view === activeView) return;
    clearTechnologyDetail();
    activeView = view;
    render();
  }

  for (const view of views) {
    function selectGroup(id: string) {
      if (view !== activeView || (view.selectedGroup === id && !query)) return;
      view.selectedGroup = id;
      clearSearch();
    }

    const { links, picker, select } = view;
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
      if (!grid || !group || !panel || !heading) return;

      activeDetail = { panel, group, trigger };
      trigger.setAttribute('aria-expanded', 'true');
      render();
      focusTechnologyElement(heading);
    } else if (
      activeDetail?.panel.contains(event.target) && event.target.closest('button[data-technology-return]')
    ) {
      returnToTechnologies();
    }
  });

  explorer.addEventListener('keydown', (event) => {
    if (
      event.key === 'Escape' && !event.defaultPrevented &&
      event.target instanceof Node && activeDetail?.panel.contains(event.target)
    ) {
      event.preventDefault();
      event.stopPropagation();
      returnToTechnologies();
    }
  });

  for (const button of explorer.querySelectorAll<HTMLButtonElement>('[data-technology-return]')) button.hidden = false;
  connectSelectionLinks(viewLinks, selectView);
  render();

  if (search && input) {
    input.addEventListener('input', () => updateSearch(input.value));
    for (const button of explorer.querySelectorAll<HTMLButtonElement>('[data-search-clear]')) {
      button.addEventListener('click', () => {
        clearSearch();
        input.focus({ preventScroll: true });
      });
    }
    search.hidden = false;
  }
}
