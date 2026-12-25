(() => {
  const frame = document.querySelector('#fixture');
  const results = document.querySelector('#results');
  const summary = document.querySelector('#summary');
  const button = document.querySelector('#run');
  const scenarios = ['success', 'empty', 'retry-403', '429', '500', 'network', 'abort', 'storage-blocked', 'reduced-motion', 'no-observer', 'language-filter', 'system-theme', 'stored-theme', 'typing', 'contact-success', 'contact-error', 'contact-network'];
  const labels = { success: '정상 렌더링·로딩·외부 문자열 안전 표시', empty: '빈 저장소 화면', 'retry-403': '403 오류 화면 → 재시도 → 정상 복구', '429': '429 요청 제한 화면', '500': '서버 오류 화면', network: '네트워크 오류 화면', abort: '요청 취소·시간초과 안내', 'storage-blocked': '저장소 접근 차단 시 테마와 폼 유지', 'reduced-motion': '모션 감소 JS 분기', 'no-observer': 'Observer 미지원 시 기본 기능 유지' };
  Object.assign(labels, { 'language-filter': '언어별 필터·전체 복귀·추가 API 호출 없음', 'system-theme': '저장값 없이 OS 다크 테마 적용', 'stored-theme': '저장한 라이트가 OS 다크보다 우선', typing: '타이핑 완료·접근성 원문 유지' });
  Object.assign(labels, { 'contact-success': '모의 문의 접수·동의 확인·중복 전송 방지', 'contact-error': '모의 문의 서버 오류·입력 보존·재시도', 'contact-network': '모의 문의 연결 실패·접수 불확실성 안내' });
  const check = (condition, message) => { if (!condition) throw new Error(message); };
  const waitFor = async (predicate) => {
    const deadline = Date.now() + 8000;
    while (Date.now() < deadline) { if (predicate()) return; await new Promise((resolve) => setTimeout(resolve, 30)); }
    throw new Error('검증 대기 시간 초과');
  };
  button.addEventListener('click', async () => {
    button.disabled = true;
    results.replaceChildren();
    summary.textContent = '실행 중…';
    let passed = 0;
    try {
      const response = await fetch('../index.html', { cache: 'no-store' });
      if (!response.ok) throw new Error('실제 HTML을 가져오지 못했습니다.');
      const source = await response.text();
      const configResponse = await fetch('../js/config.js', { cache: 'no-store' });
      if (!configResponse.ok) throw new Error('설정 소스를 가져오지 못했습니다.');
      const configSource = await configResponse.text();
      for (const scenario of scenarios) {
        const row = document.createElement('li');
        row.textContent = `${labels[scenario]} — 실행 중`;
        results.append(row);
        try {
          const configPattern = /contactEndpoint:\s*'[^']*'/;
          check(configPattern.test(configSource), '전송 설정 소스 확인');
          const testEndpoint = scenario.startsWith('contact-') ? 'https://formspree.io/f/qatest' : '';
          const fixtureSource = source.replace('<script src="js/config.js" defer></script>',
            `<script>${configSource.replace(configPattern, `contactEndpoint: '${testEndpoint}'`)}<\/script>`);
          frame.srcdoc = fixtureSource.replace('<html lang="ko">', `<html lang="ko" data-qa-scenario="${scenario}">`)
            .replace('<head>', '<head><base href="../"><script src="qa/mocks.js?v=5"><\/script>');
          await new Promise((resolve, reject) => {
            const timer = setTimeout(() => reject(new Error('iframe 로딩 시간 초과')), 8000);
            frame.onload = () => { clearTimeout(timer); resolve(); };
          });
          const doc = frame.contentDocument;
          check(doc.documentElement.dataset.qaScenario === scenario && doc.documentElement.dataset.qaMockReady === scenario, '모의 조건 전달·로딩 확인');
          await waitFor(() => ['success', 'empty', 'error'].includes(doc.querySelector('#repo-grid')?.dataset.state));
          check(doc.documentElement.dataset.qaLoadingObserved === 'true', '로딩 상태 관찰');
          const phase = doc.querySelector('#repo-grid').dataset.state;
          if (scenario === 'empty') {
            check(phase === 'empty' && doc.querySelectorAll('#repo-grid article').length === 0, '빈 목록 표시');
            check(doc.querySelector('#repo-status').textContent.includes('없습니다'), '빈 목록 안내');
          } else if (['retry-403', '429', '500', 'network', 'abort'].includes(scenario)) {
            check(phase === 'error' && !doc.querySelector('#repo-retry').hidden, '오류와 재시도 표시');
            if (['retry-403', '429'].includes(scenario)) check(doc.querySelector('#repo-status').textContent.includes('제한'), '제한 안내');
            check(!doc.querySelector('fieldset').disabled, 'API 오류가 폼을 중단하지 않음');
            const oldTheme = doc.documentElement.dataset.theme;
            doc.querySelector('#theme-toggle').click();
            check(oldTheme !== doc.documentElement.dataset.theme, 'API 오류 중 테마 변경');
            if (scenario === 'retry-403') {
              doc.querySelector('#repo-retry').click();
              check(doc.querySelector('#repo-grid').dataset.state === 'loading', '재시도 로딩');
              await waitFor(() => doc.querySelector('#repo-grid').dataset.state === 'success');
              check(doc.querySelector('#repo-retry').hidden, '복구 후 재시도 숨김');
            }
          } else {
            check(phase === 'success', '정상 결과');
            check(doc.querySelectorAll('#repo-grid article').length === (scenario === 'language-filter' ? 2 : 1), '실제 카드 생성');
            check(doc.querySelector('#repo-grid h3').textContent.startsWith('<img'), '외부 문자열 텍스트 유지');
            check(!doc.querySelector('#repo-grid img, #repo-grid script'), '외부 코드가 DOM으로 실행되지 않음');
          }
          if (scenario === 'storage-blocked') {
            const old = doc.documentElement.dataset.theme;
            doc.querySelector('#theme-toggle').click();
            check(old !== doc.documentElement.dataset.theme && !doc.querySelector('fieldset').disabled, '저장 차단 시 독립 동작');
          }
          if (['reduced-motion', 'no-observer'].includes(scenario)) {
            check(doc.querySelectorAll('.reveal').length === 0, '진입 효과 생략');
            doc.querySelector('.mobile-menu summary').click();
            check(doc.querySelector('.mobile-menu').open, '기본 메뉴 유지');
          }
          if (scenario === 'language-filter') {
            const filter = [...doc.querySelectorAll('#repo-filters button')].find((item) => item.textContent === 'Python');
            filter.click();
            check(doc.querySelectorAll('#repo-grid article').length === 1 && doc.querySelector('#repo-grid h3').textContent === 'python-lab', 'Python만 표시');
            check(doc.querySelector('#repo-filters button[aria-pressed="true"]').textContent === 'Python', '필터 상태 표시');
            doc.querySelector('#repo-filters button').click();
            check(doc.querySelectorAll('#repo-grid article').length === 2, '전체 복귀');
            check(doc.documentElement.dataset.qaApiCalls === '1', '필터는 추가 네트워크 요청 없음');
          }
          if (scenario === 'system-theme') check(doc.documentElement.dataset.theme === 'dark', 'OS 다크 감지');
          if (scenario === 'stored-theme') check(doc.documentElement.dataset.theme === 'light', '사용자 선택 우선');
          if (scenario === 'typing') {
            await waitFor(() => !doc.querySelector('#typing-line').classList.contains('is-typing'));
            check(doc.querySelector('#typing-line').textContent === '패션의 전문성, AI로 확장하다.', '타이핑 원문 완료');
            check(doc.querySelector('.hero-description .sr-only').textContent === '패션의 전문성, AI로 확장하다.', '스크린리더 원문');
          }
          if (scenario === 'reduced-motion') check(!doc.querySelector('#typing-line').classList.contains('is-typing'), '모션 감소 시 타이핑 생략');
          if (scenario.startsWith('contact-')) {
            check(!doc.querySelector('#contact-delivery').hidden, '모의 연결 시 전송 UI');
            const form = doc.querySelector('.contact-form');
            doc.querySelector('#name').value = 'QA 방문자';
            doc.querySelector('#email').value = 'qa@example.com';
            doc.querySelector('#message').value = '모의 전송 검사';
            form.requestSubmit();
            const send = doc.querySelector('#send-contact');
            send.click();
            check(doc.activeElement.id === 'send-consent' && !doc.documentElement.dataset.qaContactCalls, '동의 없으면 전송하지 않음');
            doc.querySelector('#send-consent').checked = true;
            send.click(); send.click();
            check(send.disabled && doc.querySelector('fieldset').disabled, '전송 중 중복 조작 차단');
            await waitFor(() => !doc.querySelector('fieldset').disabled);
            check(doc.documentElement.dataset.qaContactCalls === '1', '전송 1회');
            if (scenario === 'contact-success') {
              check(doc.querySelector('#form-result').textContent.includes('정상 접수') && send.disabled, '접수 안내·재전송 차단');
              check(doc.querySelector('#draft-preview').textContent.includes('Formspree에 접수되었습니다'), '접수 후 복사 내용의 상태 갱신');
              form.requestSubmit();
              check(doc.querySelector('#form-result').textContent.includes('이미 접수') && doc.documentElement.dataset.qaContactCalls === '1', '같은 초안의 중복 제출 방지');
            } else {
              check(!send.disabled && doc.querySelector('#message').value === '모의 전송 검사', '실패 후 재시도와 내용 보존');
              check(!doc.querySelector('#form-result').classList.contains('is-success'), '실패를 성공으로 표시하지 않음');
              if (scenario === 'contact-network') check(doc.querySelector('#form-result').textContent.includes('접수됐을 수'), '불확실성 안내');
            }
          } else check(doc.querySelector('#contact-delivery').hidden, '미연결 실제 전송 숨김');
          check(frame.contentWindow.__qaErrors.length === 0, '미처리 브라우저 오류 없음');
          row.className = 'pass'; row.textContent = `PASS — ${labels[scenario]}`; passed += 1;
        } catch (error) { row.className = 'fail'; row.textContent = `FAIL — ${labels[scenario]}: ${error.message}`; }
      }
      summary.textContent = `${passed}/${scenarios.length} 통과`;
      summary.dataset.complete = 'true'; summary.dataset.passed = String(passed);
    } catch (error) { summary.textContent = `검증 실패: ${error.message}`; }
    finally { button.disabled = false; }
  });
})();
