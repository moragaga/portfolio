export function initializeCopyLinks(explorer: HTMLElement): void {
  const status = explorer.querySelector<HTMLElement>('[data-copy-link-status]');
  const requests = new WeakMap<HTMLButtonElement, { timeout?: number }>();
  let latestRequest: object | undefined;
  const errorMessage = 'Could not copy the link. Please try again.';

  for (const button of explorer.querySelectorAll<HTMLButtonElement>('button[data-copy-link]')) {
    button.hidden = false;
  }

  explorer.addEventListener('click', async (event) => {
    if (event.defaultPrevented || !(event.target instanceof Element)) return;
    const button = event.target.closest<HTMLButtonElement>('button[data-copy-link]:not([hidden])');
    if (!button || button.closest('[data-knowledge-explorer]') !== explorer) return;
    const destination = button.closest<HTMLElement>('[data-capability-card], [data-technology-detail], [data-knowledge-group]');
    if (!destination?.id) return;

    const previousTimeout = requests.get(button)?.timeout;
    if (previousTimeout !== undefined) window.clearTimeout(previousTimeout);
    const request: { timeout?: number } = {};
    requests.set(button, request);
    latestRequest = request;

    const error = destination.querySelector<HTMLElement>('[data-copy-link-error]');
    if (error) error.hidden = true;
    if (status) status.textContent = '';
    button.removeAttribute('data-copy-state');

    try {
      const url = new URL(window.location.href);
      url.hash = destination.id;
      const clipboard = navigator.clipboard;
      if (!clipboard) throw new Error(errorMessage);
      await clipboard.writeText(url.href);
    } catch {
      if (requests.get(button) !== request) return;
      if (error) {
        error.textContent = errorMessage;
        error.hidden = false;
      }
      if (status && latestRequest === request) {
        status.lang = 'en';
        status.textContent = errorMessage;
      }
      return;
    }

    if (requests.get(button) !== request) return;
    button.setAttribute('data-copy-state', 'copied');
    if (status && latestRequest === request) {
      status.lang = 'es';
      status.textContent = 'Enlace copiado';
    }
    request.timeout = window.setTimeout(() => {
      if (requests.get(button) !== request) return;
      button.removeAttribute('data-copy-state');
      requests.delete(button);
      if (status && latestRequest === request) status.textContent = '';
    }, 2000);
  });
}
