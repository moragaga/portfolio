import { initializeCopyLinks } from './copy-link.ts';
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

function focusExplorerElement(element: HTMLElement) {
  element.focus({ preventScroll: true });
  scrollExplorerElementIntoView(element);
}

function scrollExplorerElementIntoView(element: HTMLElement, startOnly = false) {
  const { top, bottom } = element.getBoundingClientRect();
  const root = document.documentElement;
  const visibleTop = Number.parseFloat(getComputedStyle(root).scrollPaddingBlockStart) || 0;
  if (top < visibleTop || (startOnly ? top >= root.clientHeight : bottom > root.clientHeight)) {
    element.scrollIntoView({ block: startOnly || top < visibleTop ? 'start' : 'nearest', inline: 'nearest', behavior: 'auto' });
  }
}

export function initializeKnowledgeExplorer(explorer: HTMLElement): void {
  keepOpenedDetailsVisible(explorer);
  initializeCopyLinks(explorer);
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
  const capabilityView = views.find(({ element }) => element.id === 'capabilities');
  const technologyView = views.find(({ element }) => element.id === 'technologies');
  const capabilityReturn = capabilityView?.element.querySelector<HTMLButtonElement>('[data-capability-return]');
  const viewLinks = explorer.querySelectorAll<HTMLAnchorElement>('[data-view-link]');
  const search = explorer.querySelector<HTMLElement>('[data-knowledge-search]');
  const input = search?.querySelector('input');
  const status = explorer.querySelector<HTMLElement>('[data-search-status]');
  const panels = explorer.querySelectorAll<HTMLElement>('[data-technology-detail]');
  const grids = explorer.querySelectorAll<HTMLElement>('[data-technology-grid]');
  type TechnologyDetail = { panel: HTMLElement; group: HTMLElement; trigger: HTMLButtonElement };
  type FragmentDestination = {
    view: (typeof views)[number];
    groupId?: string;
    details?: HTMLDetailsElement;
    detail?: TechnologyDetail;
    element: HTMLElement;
  };
  type NavigationOrigin = {
    view: (typeof views)[number];
    searchText: string;
    context: string;
    selectedGroup: string | undefined;
    capability: HTMLDetailsElement | null;
    detail: TechnologyDetail | undefined;
    link: HTMLAnchorElement;
    destinationCapability?: HTMLDetailsElement;
  };
  let activeView = views[0];
  let activeDetail: TechnologyDetail | undefined;
  let returnOrigin: NavigationOrigin | undefined;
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
    const origin = getValidNavigationOrigin();
    if (capabilityReturn) {
      const header = getCapabilityReturnTarget(origin)?.closest('[data-knowledge-group]')
        ?.querySelector(':scope > [data-return-header]');
      if (header && capabilityReturn.parentElement !== header) header.append(capabilityReturn);
      capabilityReturn.hidden = !header;
    }
    const technologyReturnLabel = activeDetail?.panel.querySelector<HTMLElement>('[data-technology-return-label]');
    if (technologyReturnLabel) {
      const label = origin && origin.view === capabilityView ? 'Volver a capacidad' : 'Volver a tecnologías';
      if (technologyReturnLabel.textContent !== label) technologyReturnLabel.textContent = label;
    }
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

  function activateTechnologyDetail(detail: TechnologyDetail) {
    activeDetail = detail;
    detail.trigger.setAttribute('aria-expanded', 'true');
  }

  function clearSearchQuery() {
    if (input) input.value = '';
    query = undefined;
  }

  function captureNavigationOrigin(link: HTMLAnchorElement, destinationCapability?: HTMLDetailsElement) {
    if (!activeView) return;
    returnOrigin = {
      view: activeView,
      searchText: input?.value ?? '',
      context: contextSelect?.value ?? '',
      selectedGroup: activeView.selectedGroup,
      capability: link.closest<HTMLDetailsElement>('details[data-capability-card][open]'),
      detail: activeDetail,
      link,
      destinationCapability,
    };
  }

  function getValidNavigationOrigin(): NavigationOrigin | undefined {
    const origin = returnOrigin;
    if (!origin || !explorer.contains(origin.view.element)) return;
    const { view, capability, detail } = origin;
    if (capability && !view.element.contains(capability)) return;
    if (detail && (!view.element.contains(detail.panel) || !detail.group.contains(detail.trigger))) return;
    return origin;
  }

  function getCapabilityReturnTarget(origin: NavigationOrigin | undefined) {
    if (!capabilityView || activeView !== capabilityView || !origin?.detail || origin.view !== technologyView) return;
    const target = origin.destinationCapability;
    if (target && capabilityView.element.contains(target)) return target;
  }

  function restoreNavigationOrigin(): boolean {
    const origin = getValidNavigationOrigin();
    returnOrigin = undefined;
    if (!origin) return false;
    const { view, capability, detail, link } = origin;

    clearTechnologyDetail();
    activeView = view;
    view.selectedGroup = origin.selectedGroup;
    if (contextSelect) contextSelect.value = origin.context;
    if (input) input.value = origin.searchText;
    query = prepareSearchQuery(origin.searchText);
    if (capability && !capability.open) capability.open = true;
    if (detail) activateTechnologyDetail(detail);
    render();

    const fallback = capability?.querySelector<HTMLElement>(':scope > summary') ??
      detail?.panel.querySelector<HTMLElement>('h4');
    for (const target of [link.hasAttribute('href') ? link : null, fallback]) {
      if (target && view.element.contains(target) && !target.closest('[hidden], [inert]') &&
        target.getClientRects().length && getComputedStyle(target).visibility === 'visible') {
        focusExplorerElement(target);
        break;
      }
    }
    return true;
  }

  function resolveTechnologyDetail(detailId: string, context: string) {
    if (!technologyView || !detailId) return;
    const selectorId = CSS.escape(detailId);
    const panel = technologyView.element.querySelector<HTMLElement>(`#${selectorId}[data-technology-detail]`);
    const groupElement = panel?.closest<HTMLElement>('[data-knowledge-group]');
    const group = technologyView.groups.find(({ element }) => element === groupElement);
    const trigger = group?.element.querySelector<HTMLButtonElement>(
      `[data-technology-grid] button[data-technology-trigger][aria-controls="${selectorId}"]`,
    );
    const heading = panel?.querySelector<HTMLElement>('h4');
    if (!panel || !group || !trigger || !heading) return;

    const item = group.items.find(({ element }) => element === trigger.parentElement);
    if (!item || (context && !item.contextualTokens.has(context))) return;

    return { view: technologyView, detail: { panel, group: group.element, trigger }, heading };
  }

  function activateViewGroup(view: (typeof views)[number], groupId: string) {
    activeView = view;
    view.selectedGroup = groupId;
  }

  function openTechnologyDetail(detailId: string, navigation?: { event: MouseEvent; link: HTMLAnchorElement }) {
    const target = resolveTechnologyDetail(detailId, contextSelect?.value ?? '');
    if (!target) return;
    const { view, detail, heading } = target;

    if (navigation) {
      captureNavigationOrigin(navigation.link);
      navigation.event.preventDefault();
      clearTechnologyDetail();
      clearSearchQuery();
      activateViewGroup(view, detail.group.id);
    } else {
      returnOrigin = undefined;
    }

    activateTechnologyDetail(detail);
    render();
    focusExplorerElement(heading);
  }

  function resolveCapability(cardId: string, context: string) {
    if (!capabilityView || !cardId) return;
    const details = capabilityView.element.querySelector<HTMLDetailsElement>(
      `details#${CSS.escape(cardId)}[data-capability-card]`,
    );
    const summary = details?.querySelector<HTMLElement>(':scope > summary');
    const groupElement = details?.closest<HTMLElement>('[data-knowledge-group]');
    const group = capabilityView.groups.find(({ element }) => element === groupElement);
    if (!details || !summary || !group) return;

    const item = group.items.find(({ element }) => element === details.parentElement);
    if (!item || (context && !item.contextualTokens.has(context))) return;

    return { view: capabilityView, groupId: group.element.id, details, summary };
  }

  function openCapability(cardId: string, navigationEvent: MouseEvent, link: HTMLAnchorElement) {
    const target = resolveCapability(cardId, contextSelect?.value ?? '');
    if (!target) return;
    const { view, groupId, details, summary } = target;

    captureNavigationOrigin(link, details);
    navigationEvent.preventDefault();
    clearSearchQuery();
    clearTechnologyDetail();
    activateViewGroup(view, groupId);
    if (!details.open) details.open = true;
    render();
    focusExplorerElement(summary);
  }

  function resolveFragment(hash: string): FragmentDestination | undefined {
    let id: string;
    try {
      id = decodeURIComponent(hash.slice(1));
    } catch {
      return;
    }
    if (!id) return;

    for (const view of views) {
      if (view.element.id === id) return { view, element: view.element };
      const group = view.groups.find(({ element }) => element.id === id);
      if (group) return { view, groupId: id, element: group.element };
    }

    const capability = resolveCapability(id, '');
    if (capability) {
      const { view, groupId, details, summary } = capability;
      return { view, groupId, details, element: summary };
    }

    const technology = resolveTechnologyDetail(id, '');
    if (technology) {
      const { view, detail, heading } = technology;
      return { view, groupId: detail.group.id, detail, element: heading };
    }
  }

  function updateSearch(value: string) {
    returnOrigin = undefined;
    clearTechnologyDetail();
    query = prepareSearchQuery(value);
    render();
  }

  function clearSearch() {
    clearTechnologyDetail();
    clearSearchQuery();
    render();
  }

  function clearSearchAndFocus() {
    returnOrigin = undefined;
    clearSearch();
    input?.focus({ preventScroll: true });
  }

  function returnFromTechnologyDetail() {
    if (restoreNavigationOrigin()) return;
    const trigger = clearTechnologyDetail();
    render();
    if (trigger) focusExplorerElement(trigger);
  }

  function selectView(id: string) {
    const view = views.find(({ element }) => element.id === id);
    if (!view || view === activeView) return;
    returnOrigin = undefined;
    clearTechnologyDetail();
    activeView = view;
    render();
  }

  for (const view of views) {
    function selectGroup(id: string) {
      if (view !== activeView || (view.selectedGroup === id && !query && !contextSelect?.value)) return;
      const group = view.groups.find(({ element }) => element.id === id);
      if (!group || (view.selectedGroup === id && !input?.value && !activeDetail)) return;
      returnOrigin = undefined;
      activateViewGroup(view, id);
      clearSearch();

      if (group.element.hidden || !group.items.some(({ element }) => !element.hidden)) return;
      const heading = group.element.querySelector<HTMLElement>(':scope > [data-return-header] > h3');
      if (!heading) return;
      const { top, bottom, height } = heading.getBoundingClientRect();
      const root = document.documentElement;
      const visibleTop = Number.parseFloat(getComputedStyle(root).scrollPaddingBlockStart) || 0;
      if (height > 0 && (top < visibleTop || bottom > root.clientHeight)) {
        group.element.scrollIntoView({ block: 'start', inline: 'nearest', behavior: 'auto' });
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

    const link = event.target.closest<HTMLAnchorElement>('a[data-technology-link], a[data-capability-link]');
    if (link) {
      if (
        event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey ||
        (link.target && link.target.toLowerCase() !== '_self') || link.hasAttribute('download')
      ) return;
      const href = link.getAttribute('href');
      if (!href?.startsWith('#')) return;
      const destinationId = href.slice(1);
      if (link.hasAttribute('data-capability-link')) {
        openCapability(destinationId, event, link);
      } else {
        openTechnologyDetail(destinationId, { event, link });
      }
      return;
    }

    const trigger = event.target.closest<HTMLButtonElement>('button[data-technology-trigger]');
    if (trigger && !activeDetail) {
      openTechnologyDetail(trigger.getAttribute('aria-controls') ?? '');
    } else if (
      activeDetail?.panel.contains(event.target) && event.target.closest('button[data-technology-return]')
    ) {
      returnFromTechnologyDetail();
    }
  });

  explorer.addEventListener('keydown', (event) => {
    const target = event.target;
    if (event.key !== 'Escape' || event.defaultPrevented || !(target instanceof Element) ||
      target.closest('[data-knowledge-explorer]') !== explorer) return;

    if (activeDetail?.panel.contains(target)) {
      event.preventDefault();
      event.stopPropagation();
      returnFromTechnologyDetail();
      return;
    }

    const destination = getCapabilityReturnTarget(getValidNavigationOrigin());
    if (destination && (destination.contains(target) || capabilityReturn?.contains(target))) {
      event.preventDefault();
      event.stopPropagation();
      restoreNavigationOrigin();
    }
  });

  capabilityReturn?.addEventListener('click', () => {
    if (getCapabilityReturnTarget(getValidNavigationOrigin())) restoreNavigationOrigin();
  });
  for (const button of explorer.querySelectorAll<HTMLButtonElement>('[data-technology-return]')) button.hidden = false;
  connectSelectionLinks(viewLinks, selectView);

  if (search && input) {
    input.addEventListener('input', () => updateSearch(input.value));
    search.hidden = false;
  }
  if (contextSelect) {
    contextSelect.addEventListener('change', () => {
      if (contextSelect.value === renderedCapabilityContext) return;
      returnOrigin = undefined;
      clearTechnologyDetail();
      render();
    });
    contextSelect.hidden = false;
  }

  let fragmentScroll: number | undefined;
  function applyFragment(): boolean {
    const hash = window.location.hash;
    const target = resolveFragment(hash);
    if (!target) return false;

    const { view, groupId, details, detail, element } = target;
    returnOrigin = undefined;
    clearTechnologyDetail();
    clearSearchQuery();
    if (contextSelect) contextSelect.value = '';
    if (groupId === undefined) activeView = view;
    else activateViewGroup(view, groupId);
    if (details && !details.open) details.open = true;
    if (detail) activateTechnologyDetail(detail);
    render();

    if (fragmentScroll !== undefined) cancelAnimationFrame(fragmentScroll);
    fragmentScroll = requestAnimationFrame(() => {
      fragmentScroll = undefined;
      if (window.location.hash !== hash || !element.getClientRects().length) return;
      const startOnly = element.matches('[data-knowledge-view], [data-knowledge-group]');
      scrollExplorerElementIntoView(element, startOnly);
    });
    return true;
  }

  window.addEventListener('hashchange', applyFragment);
  if (!applyFragment()) render();
}
