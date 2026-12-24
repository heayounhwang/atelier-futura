// 이 파일은 qa 페이지의 iframe에만 삽입됩니다. 실제 홈페이지는 불러오지 않습니다.
(() => {
  const scenario = document.documentElement.dataset.qaScenario;
  document.documentElement.dataset.qaMockReady = scenario;
  new MutationObserver(() => {
    if (document.querySelector('#repo-grid')?.dataset.state === 'loading') {
      document.documentElement.dataset.qaLoadingObserved = 'true';
    }
  }).observe(document.documentElement, { subtree: true, attributes: true, attributeFilter: ['data-state'] });
  window.__qaErrors = [];
  window.addEventListener('error', (event) => window.__qaErrors.push(event.message));
  window.addEventListener('unhandledrejection', (event) => window.__qaErrors.push(String(event.reason)));
  if (scenario === 'storage-blocked') {
    Object.defineProperty(window, 'localStorage', { get() { throw new DOMException('QA storage blocked', 'SecurityError'); } });
  } else {
    const memory = new Map();
    Object.defineProperty(window, 'localStorage', { value: {
      getItem: (key) => memory.get(key) ?? null,
      setItem: (key, value) => memory.set(key, String(value)),
    } });
  }
  if (scenario === 'reduced-motion') {
    const original = window.matchMedia.bind(window);
    window.matchMedia = (query) => query === '(prefers-reduced-motion: reduce)'
      ? { matches: true, addEventListener() {} } : original(query);
  }
  if (scenario === 'no-observer') window.IntersectionObserver = undefined;
  const originalFetch = window.fetch.bind(window);
  let attempts = 0;
  const repositories = [{ name: '<img src=x onerror=alert(1)>', description: '<script>unsafe</script>', html_url: 'https://github.com/heayounhwang/atelier-futura', language: 'JavaScript', updated_at: '2026-12-21T00:00:00Z' }];
  window.fetch = async (url, options) => {
    if (!String(url).startsWith('https://api.github.com/users/')) return originalFetch(url, options);
    attempts += 1;
    // 진짜 로딩 화면을 확인할 시간을 둡니다.
    await new Promise((resolve) => setTimeout(resolve, 180));
    if (scenario === 'network') throw new TypeError('QA offline');
    if (scenario === 'abort') throw new DOMException('QA request aborted', 'AbortError');
    const status = scenario === '429' ? 429 : scenario === '500' ? 500 : scenario === 'retry-403' && attempts === 1 ? 403 : 200;
    return new Response(JSON.stringify(scenario === 'empty' ? [] : repositories), {
      status, headers: { 'Content-Type': 'application/json', 'x-ratelimit-reset': String(Math.floor(Date.now() / 1000) + 90) },
    });
  };
})();
