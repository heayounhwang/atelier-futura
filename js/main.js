(() => {
  'use strict';
  const { validateField, makeDraft, loadRepositories, filterRepositories, isContactEndpoint, sendContact } = AppCore;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const initTheme = () => {
    const toggle = document.querySelector('#theme-toggle');
    const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
    let preference = null;
    try { preference = localStorage.getItem(SITE_CONFIG.themeStorageKey); } catch { /* 저장 차단 환경에서도 전환은 작동합니다. */ }
    let theme = ['light', 'dark'].includes(preference) ? preference : systemTheme.matches ? 'dark' : 'light';
    const render = () => {
      document.documentElement.dataset.theme = theme;
      toggle.setAttribute('aria-pressed', String(theme === 'dark'));
      toggle.setAttribute('aria-label', theme === 'dark' ? '라이트 모드로 전환' : '다크 모드로 전환');
      toggle.textContent = theme === 'dark' ? 'LIGHT ◐' : 'DARK ◑';
      document.querySelector('meta[name="theme-color"]').setAttribute('content', theme === 'dark' ? '#111310' : '#F7F7F4');
    };
    toggle.hidden = false;
    toggle.addEventListener('click', () => {
      theme = theme === 'dark' ? 'light' : 'dark';
      preference = theme;
      try { localStorage.setItem(SITE_CONFIG.themeStorageKey, theme); } catch { /* 세션 내 상태는 유지합니다. */ }
      render();
    });
    systemTheme.addEventListener('change', () => {
      if (!['light', 'dark'].includes(preference)) { theme = systemTheme.matches ? 'dark' : 'light'; render(); }
    });
    render();
  };

  const initMenu = () => {
    const menu = document.querySelector('.mobile-menu');
    const summary = menu.querySelector('summary');
    const setOpen = (open) => {
      menu.open = open;
      summary.setAttribute('aria-expanded', String(open));
      menu.classList.toggle('is-open', open);
    };
    summary.setAttribute('aria-controls', 'mobile-navigation');
    summary.setAttribute('aria-expanded', 'false');
    summary.addEventListener('click', (event) => { event.preventDefault(); setOpen(!menu.open); });
    menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setOpen(false)));
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && menu.open) { setOpen(false); summary.focus(); }
    });
    document.addEventListener('click', (event) => { if (menu.open && !menu.contains(event.target)) setOpen(false); });
    window.matchMedia('(min-width: 768px)').addEventListener('change', (event) => { if (event.matches) setOpen(false); });
  };

  const initScroll = () => {
    const header = document.querySelector('.site-header');
    const topButton = document.querySelector('#scroll-top');
    let scheduled = false;
    const renderScroll = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 60);
      topButton.hidden = window.scrollY <= 300;
      scheduled = false;
    };
    window.addEventListener('scroll', () => {
      if (!scheduled) { scheduled = true; window.requestAnimationFrame(renderScroll); }
    }, { passive: true });
    topButton.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: reducedMotion.matches ? 'instant' : 'smooth' });
      document.querySelector('.wordmark').focus({ preventScroll: true });
    });
    document.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener('click', (event) => {
        const target = document.getElementById(link.getAttribute('href').slice(1));
        if (!target) return;
        event.preventDefault();
        target.scrollIntoView({ behavior: reducedMotion.matches ? 'instant' : 'smooth', block: 'start' });
        target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
        history.replaceState(null, '', link.getAttribute('href'));
      });
    });
    renderScroll();
    if (!('IntersectionObserver' in window) || reducedMotion.matches) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ isIntersecting, target }) => {
        if (isIntersecting) { target.classList.add('is-revealed'); observer.unobserve(target); }
      });
    }, { threshold: 0.2 });
    // 긴 섹션 전체가 아닌, 화면에 들어오는 제목과 카드 단위로 관찰합니다.
    document.querySelectorAll('.section-heading, .about-copy, .lab-grid article, .project, .education-topics article').forEach((element) => {
      element.classList.add('reveal'); observer.observe(element);
    });
    reducedMotion.addEventListener('change', (event) => {
      if (event.matches) { observer.disconnect(); document.querySelectorAll('.reveal').forEach((element) => element.classList.add('is-revealed')); }
    });
  };

  const initProjects = () => {
    const grid = document.querySelector('#repo-grid');
    const status = document.querySelector('#repo-status');
    const retry = document.querySelector('#repo-retry');
    const filters = document.querySelector('#repo-filters');
    let state = { phase: 'idle', repositories: [], error: '', language: 'all' };
    const node = (tag, text, className) => {
      const element = document.createElement(tag);
      element.textContent = text;
      if (className) element.className = className;
      return element;
    };
    const render = () => {
      grid.dataset.state = state.phase;
      grid.setAttribute('aria-busy', String(state.phase === 'loading'));
      // innerHTML은 외부 데이터 없이, 기존 항목을 비우는 용도로만 사용합니다.
      grid.innerHTML = '';
      filters.replaceChildren();
      filters.hidden = state.phase !== 'success';
      retry.hidden = state.phase !== 'error';
      retry.disabled = state.phase === 'loading';
      if (state.phase === 'loading') status.textContent = 'GitHub 저장소를 불러오고 있습니다…';
      if (state.phase === 'empty') status.textContent = '표시할 공개 저장소가 없습니다. 새 저장소가 생기면 이곳에 표시됩니다.';
      if (state.phase === 'error') status.textContent = state.error;
      if (state.phase !== 'success') return;
      ['all', ...new Set(state.repositories.map(({ language }) => language))].forEach((language) => {
        const button = node('button', language === 'all' ? '전체' : language);
        button.type = 'button';
        button.dataset.language = language;
        button.setAttribute('aria-pressed', String(state.language === language));
        button.setAttribute('aria-controls', 'repo-grid');
        filters.append(button);
      });
      const visible = filterRepositories(state.repositories, state.language);
      status.textContent = `실제 공개 저장소 ${state.repositories.length}개 중 ${visible.length}개를 표시합니다. 개발 진행 상태는 각 저장소에서 확인해 주세요.`;
      const cards = visible.map(({ name, description, url, language, updatedAt, fork, archived }) => {
        const article = node('article', '', 'project');
        const date = new Date(updatedAt);
        article.append(node('span', archived ? '보관된 저장소' : fork ? 'Fork 저장소' : '공개 저장소', 'tag outline'), node('h3', name), node('p', description));
        const footer = node('div', '', 'project-footer');
        const info = node('span', language, 'micro');
        const anchor = node('a', '저장소 보기 ↗', 'text-link');
        anchor.href = url; anchor.target = '_blank'; anchor.rel = 'noopener noreferrer';
        anchor.setAttribute('aria-label', `${name} GitHub 저장소 보기 (새 탭)`);
        footer.append(info, anchor); article.append(footer);
        if (!Number.isNaN(date.getTime())) {
          const time = node('time', `최근 갱신 ${date.toLocaleDateString('ko-KR')}`, 'small muted repo-date');
          time.dateTime = date.toISOString(); article.append(time);
        }
        return article;
      });
      grid.append(...cards);
    };
    const request = async () => {
      if (state.phase === 'loading') return;
      state = { phase: 'loading', repositories: [], error: '', language: 'all' }; render();
      const controller = new AbortController();
      const timeout = window.setTimeout(() => controller.abort(), SITE_CONFIG.requestTimeout);
      try {
        const repositories = (await loadRepositories(window.fetch.bind(window), SITE_CONFIG.githubUser, controller.signal)).slice(0, SITE_CONFIG.githubLimit);
        state = { phase: repositories.length ? 'success' : 'empty', repositories, error: '', language: 'all' };
      } catch (error) {
        const errorText = error.name === 'AbortError' ? '요청 시간이 초과되었습니다. 연결을 확인하고 다시 시도해 주세요.' : error.status ? error.message : 'GitHub에 연결하지 못했습니다. 인터넷 연결을 확인한 뒤 다시 시도해 주세요.';
        const retryAt = error.retryAt ? ` 제한 해제 예정: ${new Date(error.retryAt).toLocaleString('ko-KR')}.` : '';
        state = { phase: 'error', repositories: [], error: errorText + retryAt, language: 'all' };
      } finally { window.clearTimeout(timeout); render(); }
    };
    retry.addEventListener('click', request);
    filters.addEventListener('click', (event) => {
      const button = event.target.closest('button[data-language]');
      if (!button || !filters.contains(button) || state.phase !== 'success') return;
      const language = button.dataset.language;
      state = { ...state, language }; render();
      [...filters.querySelectorAll('button')].find((item) => item.dataset.language === language)?.focus();
    });
    request();
  };

  const initContact = () => {
    const form = document.querySelector('.contact-form');
    const fields = ['name', 'email', 'message'].map((name) => form.elements.namedItem(name));
    const result = document.querySelector('#form-result');
    const preview = document.querySelector('#draft-preview');
    const copy = document.querySelector('#copy-draft');
    const send = document.querySelector('#send-contact');
    const consent = document.querySelector('#send-consent');
    const connected = isContactEndpoint(SITE_CONFIG.contactEndpoint);
    document.querySelector('#contact-delivery').hidden = !connected;
    if (connected) {
      document.querySelector('#form-note').textContent = '초안을 확인한 후 전송 동의와 문의 보내기를 선택하면 Formspree로 전달합니다.';
      document.querySelector('#contact-scope').textContent = '초안은 브라우저에서 작성합니다. 동의 후 직접 전송할 때만 이름·이메일·문의 유형·내용을 Formspree에 전달합니다.';
    }
    const touched = new Set();
    let draft = '';
    let sending = false;
    let sent = false;
    form.noValidate = true;
    form.querySelector('fieldset').disabled = false;
    const showError = (field) => {
      const error = validateField(field.name, field.value);
      document.querySelector(`#${field.id}-error`).textContent = error;
      field.setAttribute('aria-invalid', String(Boolean(error)));
      field.classList.toggle('has-error', Boolean(error));
      return !error;
    };
    fields.forEach((field) => {
      field.addEventListener('blur', () => { touched.add(field.name); showError(field); });
    });
    form.addEventListener('input', (event) => {
      if (sending) return;
      if (event.target === consent) return;
      sent = false; consent.checked = false;
      send.disabled = true;
      if (fields.includes(event.target) && touched.has(event.target.name)) showError(event.target);
      if (draft) { draft = ''; preview.hidden = true; copy.hidden = true; result.classList.remove('is-success'); result.textContent = '내용이 변경되었습니다. 다시 확인해 주세요.'; }
    });
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (sending) return;
      if (sent) {
        result.textContent = '이미 접수된 문의입니다. 새로운 문의는 입력 내용을 수정한 뒤 다시 확인해 주세요.';
        return;
      }
      fields.forEach((field) => touched.add(field.name));
      const valid = fields.map(showError).every(Boolean);
      if (!valid) {
        result.classList.remove('is-success');
        result.textContent = '입력 내용을 확인해 주세요. 오류가 있는 항목을 안내했습니다.';
        fields.find((field) => field.getAttribute('aria-invalid') === 'true').focus();
        return;
      }
      draft = makeDraft({ name: fields[0].value, email: fields[1].value, type: form.elements.namedItem('type').value, message: fields[2].value });
      preview.textContent = draft; preview.hidden = false; copy.hidden = false;
      send.disabled = !connected || sent;
      consent.checked = false;
      result.classList.add('is-success');
      result.textContent = '입력 확인이 완료되었습니다. 실제 문의는 발송되지 않았습니다. 아래 초안을 복사해 보관할 수 있습니다.';
    });
    copy.addEventListener('click', async () => {
      if (!draft) return;
      try { await navigator.clipboard.writeText(draft); result.textContent = sent ? '접수된 문의 내용을 복사했습니다. 추가 전송은 하지 않았습니다.' : '문의 초안을 복사했습니다. 실제 발송은 되지 않았습니다.'; }
      catch { result.textContent = '자동 복사를 사용할 수 없습니다. 아래 초안을 직접 선택해 복사해 주세요.'; preview.focus(); }
    });
    send.addEventListener('click', async () => {
      if (!connected || !draft || sending || sent) return;
      if (!consent.checked) {
        result.textContent = '전송할 정보와 수신 서비스를 확인한 뒤 전송 동의를 선택해 주세요.';
        consent.focus(); return;
      }
      const values = { name: fields[0].value, email: fields[1].value,
        type: form.elements.namedItem('type').value, message: fields[2].value };
      sending = true;
      form.querySelector('fieldset').disabled = true;
      send.disabled = true; consent.disabled = true;
      result.classList.remove('is-success');
      result.textContent = '문의 전송 중입니다. 다시 누르지 말고 기다려 주세요.';
      const controller = new AbortController();
      const timeout = window.setTimeout(() => controller.abort(), SITE_CONFIG.requestTimeout);
      try {
        await sendContact(window.fetch.bind(window), SITE_CONFIG.contactEndpoint, values, controller.signal);
        sent = true;
        draft = makeDraft(values).replace('※ 이 초안은 웹사이트에서 발송되지 않았습니다.', '※ 이 문의는 Formspree에 접수되었습니다. 수신함 도착 여부는 별도 확인이 필요합니다.');
        preview.textContent = draft;
        result.classList.add('is-success');
        result.textContent = 'Formspree가 문의를 정상 접수했습니다. 수신함 도착 여부는 별도 확인이 필요합니다.';
      } catch (error) {
        result.textContent = error.status ? error.message : '전송 결과를 확인하지 못했습니다. 접수됐을 수 있으니 중복 전송에 유의해 주세요. 입력 내용은 유지됩니다.';
      } finally {
        window.clearTimeout(timeout); sending = false;
        form.querySelector('fieldset').disabled = false;
        consent.disabled = false; send.disabled = sent;
      }
    });
  };

  // HTML에는 모든 예시를 남겨 두고, JS가 켜진 경우 선택한 패널만 보여 줍니다.
  const initAudience = () => {
    const list = document.querySelector('.audience-tabs');
    const tabs = [...list.querySelectorAll('button')];
    const panels = tabs.map((tab) => document.getElementById(tab.getAttribute('aria-controls')));
    const select = (index, focus = false) => {
      tabs.forEach((tab, position) => {
        const active = index === position;
        tab.setAttribute('aria-selected', String(active));
        tab.tabIndex = active ? 0 : -1;
        panels[position].hidden = !active;
      });
      if (focus) tabs[index].focus();
    };
    list.setAttribute('role', 'tablist');
    tabs.forEach((tab, index) => {
      tab.setAttribute('role', 'tab');
      panels[index].setAttribute('role', 'tabpanel');
      panels[index].setAttribute('aria-labelledby', tab.id);
      panels[index].tabIndex = 0;
      tab.addEventListener('click', () => select(index));
      tab.addEventListener('keydown', (event) => {
        const next = { ArrowRight: (index + 1) % tabs.length, ArrowLeft: (index + tabs.length - 1) % tabs.length, Home: 0, End: tabs.length - 1 }[event.key];
        if (next !== undefined) { event.preventDefault(); select(next, true); }
      });
    });
    select(0);
    list.hidden = false;
  };

  const initTyping = () => {
    const line = document.querySelector('#typing-line');
    const characters = Array.from(line.textContent);
    if (reducedMotion.matches) return;
    let count = 0;
    let timer;
    const finish = () => {
      window.clearTimeout(timer); line.textContent = characters.join('');
      line.classList.remove('is-typing');
    };
    const tick = () => {
      line.textContent = characters.slice(0, ++count).join('');
      if (count < characters.length) timer = window.setTimeout(tick, 70);
      else finish();
    };
    line.classList.add('is-typing'); tick();
    reducedMotion.addEventListener('change', (event) => { if (event.matches) finish(); });
    document.addEventListener('visibilitychange', () => { if (document.hidden) finish(); });
  };

  // 한 영역의 실패가 나머지 기능 초기화를 중단시키지 않게 분리합니다.
  [initTheme, initMenu, initScroll, initContact, initProjects, initAudience, initTyping].forEach((initialize) => {
    try { initialize(); } catch (error) { console.error('영역 초기화 실패:', error); }
  });
})();
