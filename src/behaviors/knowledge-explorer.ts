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

function renderTechnologyRelations(panel: HTMLElement, context: string) {
  for (const section of panel.querySelectorAll<HTMLElement>('[data-technology-relations]')) {
    let hasVisibleRelations = false;
    for (const relation of section.querySelectorAll<HTMLElement>('[data-relation-id]')) {
      const contexts = relation.dataset.relationContexts?.split(' ') ?? [];
      relation.hidden = Boolean(context) && !contexts.includes(context);
      if (!relation.hidden) hasVisibleRelations = true;
    }
    section.hidden = !hasVisibleRelations;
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
  const contextSelect = explorer.querySelector<HTMLSelectElement>('[data-context-select]');
  const contextOptions = Array.from(contextSelect?.options ?? [], ({ value }) => value).filter(Boolean);
  const capabilityCards = Array.from(explorer.querySelectorAll<HTMLElement>('[data-capability-card]'), (card) => {
    const technologyList = card.querySelector<HTMLElement>('[data-capability-technologies]');
    return {
      count: card.querySelector<HTMLElement>('[data-application-count]'),
      technologyList,
      technologyTags: technologyList?.querySelectorAll<HTMLElement>('[data-technology-id]') ?? [],
      applications: Array.from(card.querySelectorAll<HTMLElement>('[data-application-context]'), (element) => ({
        element,
        context: element.dataset.applicationContext,
        technologyIds: Array.from(
          element.querySelectorAll<HTMLElement>('[data-technology-id]'),
          ({ dataset }) => dataset.technologyId,
        ).filter((id) => id !== undefined),
      })),
    };
  });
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
        items: Array.from(group.querySelectorAll<HTMLElement>('[data-search-text]'), (element) => {
          const contextualTokens = new Map<string, string[]>();
          for (const context of contextOptions) {
            const relatedTerms = element.getAttribute(`data-search-context-${context}`);
            if (relatedTerms === null) continue;
            contextualTokens.set(context, tokenizeSearchText(`${element.dataset.ownSearchText ?? ''} ${relatedTerms}`));
          }
          return {
            element,
            tokens: tokenizeSearchText(element.dataset.searchText ?? ''),
            contextualTokens,
          };
        }),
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
      emptyMessage: element.querySelector<HTMLElement>('[data-search-empty-message]'),
      emptyHint: element.querySelector<HTMLElement>('[data-search-empty-hint]'),
      clearButton: element.querySelector<HTMLButtonElement>('[data-search-clear]'),
      resetButton: element.querySelector<HTMLButtonElement>('[data-search-reset]'),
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
  let renderedCapabilityContext = '';

  function renderCapabilityContents(context: string) {
    if (context === renderedCapabilityContext) return;
    renderedCapabilityContext = context;

    for (const card of capabilityCards) {
      const technologyIds = new Set<string>();
      let applicationCount = 0;
      for (const application of card.applications) {
        const isVisible = !context || application.context === context;
        application.element.hidden = !isVisible;
        if (!isVisible) continue;

        applicationCount++;
        for (const id of application.technologyIds) technologyIds.add(id);
      }

      if (card.count) {
        card.count.textContent = `${applicationCount} ${applicationCount === 1 ? 'aplicación' : 'aplicaciones'}`;
      }
      if (card.technologyList) card.technologyList.hidden = technologyIds.size === 0;
      for (const tag of card.technologyTags) tag.hidden = !technologyIds.has(tag.dataset.technologyId ?? '');
    }
  }

  function render() {
    if (!activeView) return;
    const context = contextSelect?.value ?? '';
    const contextLabel = context ? contextSelect?.selectedOptions[0]?.label : undefined;
    const isFiltered = query !== undefined || Boolean(context);
    renderCapabilityContents(context);
    updateCurrentLinks(viewLinks, activeView.element.id);
    if (activeDetail) renderTechnologyRelations(activeDetail.panel, context);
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
          const tokens = context ? item.contextualTokens.get(context) : item.tokens;
          const matches = tokens !== undefined && matchesSearchQuery(tokens, query);
          if (isActive) item.element.hidden = !matches;
          if (matches) count++;
        }
        total += count;
        if (!isActive) continue;

        const hasDetail = group.element === activeDetail?.group;
        group.element.hidden = activeDetail ? !hasDetail : isFiltered ? count === 0 : group.element.id !== selectedGroup;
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

      updateCurrentLinks(links, isFiltered ? undefined : selectedGroup);
      if (select) {
        select.value = isFiltered ? '' : selectedGroup ?? '';
        select.disabled = total === 0;
      }

      const hasNoResults = isFiltered && total === 0;
      if (view.navigation) view.navigation.hidden = hasNoResults;
      if (view.emptyState) view.emptyState.hidden = !hasNoResults;
      if (hasNoResults) {
        if (view.emptyMessage) {
          const entityLabel = view.emptyMessage.dataset.searchEmptyMessage;
          const searchRestriction = query ? ` que coincidan con «${input?.value ?? ''}»` : '';
          const contextRestriction = contextLabel ? ` en el contexto «${contextLabel}»` : '';
          view.emptyMessage.textContent = `No hay ${entityLabel}${searchRestriction}${contextRestriction}.`;
        }
        if (view.emptyHint) {
          view.emptyHint.textContent = context
            ? 'Prueba con otro contexto.'
            : 'Prueba con otra palabra, tecnología o sigla.';
        }
      }
      if (view.clearButton) view.clearButton.hidden = !query;
      if (view.resetButton) view.resetButton.hidden = !context;

      const resultLabel = query ? 'Resultados de búsqueda' : 'Resultados';
      const resultScope = contextLabel ? ` en «${contextLabel}»` : '';
      const message = isFiltered ? `${resultLabel}${resultScope} · ${countItems(total)}` : '';
      if (summary) {
        summary.hidden = !isFiltered || Boolean(activeDetail);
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

  function clearSearchAndFocus() {
    clearSearch();
    input?.focus({ preventScroll: true });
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
      if (view !== activeView || (view.selectedGroup === id && !query && !contextSelect?.value)) return;
      view.selectedGroup = id;
      clearSearch();
      if (contextSelect?.value) {
        const group = view.groups.find(({ element }) => element.id === id);
        group?.element.scrollIntoView({ block: 'start', behavior: 'auto' });
      }
    }

    const { links, picker, select } = view;
    connectSelectionLinks(links, selectGroup);
    if (picker && select) {
      select.addEventListener('change', () => selectGroup(select.value));
      picker.hidden = false;
    }
    view.clearButton?.addEventListener('click', clearSearchAndFocus);
    view.resetButton?.addEventListener('click', () => {
      if (contextSelect) contextSelect.value = '';
      clearSearchAndFocus();
    });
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
    search.hidden = false;
  }
  if (contextSelect) {
    contextSelect.addEventListener('change', () => {
      clearTechnologyDetail();
      render();
    });
    contextSelect.hidden = false;
  }
}
