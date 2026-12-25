const { test } = require('node:test');
const assert = require('node:assert/strict');
const { validateField, makeDraft, loadRepositories, filterRepositories, isContactEndpoint, sendContact } = require('../js/core.js');

const response = (status, body, headers = {}) => ({
  ok: status >= 200 && status < 300,
  status,
  json: async () => body,
  headers: { get: (name) => headers[name] ?? null },
});

test('required input, whitespace, invalid email and length limits', () => {
  ['name', 'email', 'message'].forEach((field) => assert.ok(validateField(field, '   ')));
  ['x', 'a@b', 'a b@example.com', 'a@@b.com'].forEach((email) => assert.ok(validateField('email', email)));
  assert.equal(validateField('email', '  person+lab@example.com  '), '');
  assert.equal(validateField('name', '패션 연구자'), '');
  assert.ok(validateField('name', '가'.repeat(81)));
  assert.ok(validateField('message', '가'.repeat(5001)));
});

test('draft keeps text intact and explicitly says it was not sent', () => {
  const draft = makeDraft({ name: ' 방문자 ', email: 'a@b.com', message: '<img src=x onerror=alert(1)>', type: '' });
  assert.ok(draft.includes('이름: 방문자'));
  assert.ok(draft.includes('<img src=x onerror=alert(1)>'));
  assert.ok(draft.includes('발송되지 않았습니다'));
});

test('GitHub fetch uses verified account endpoint and maps actual repository data', async () => {
  let requested;
  const repos = await loadRepositories(async (url) => {
    requested = url;
    return response(200, [{ name: 'real-repo', html_url: 'https://github.com/person/real-repo', description: '<script>bad</script>', language: 'JavaScript', updated_at: '2026-12-21T00:00:00Z' }]);
  }, 'person');
  assert.match(requested, /^https:\/\/api.github.com\/users\/person\/repos\?/);
  assert.equal(repos[0].name, 'real-repo');
  assert.equal(repos[0].description, '<script>bad</script>');
});

test('malicious URL, malformed repository and private repository are filtered', async () => {
  const items = [
    { name: 'bad', html_url: 'javascript:alert(1)' },
    { name: 'bad', html_url: 'https://github.com.attacker.test/x' },
    { name: 'bad', html_url: 'https://attacker@github.com/x' },
    { name: 'private', private: true, html_url: 'https://github.com/p/x' },
    null, { name: 'bad' },
  ];
  assert.deepEqual(await loadRepositories(async () => response(200, items), 'person'), []);
});

test('empty list is a valid distinct result', async () => {
  assert.deepEqual(await loadRepositories(async () => response(200, []), 'person'), []);
});

for (const status of [403, 429, 404, 500]) {
  test(`HTTP ${status} is surfaced with correct context`, async () => {
    const reset = Math.floor(Date.now() / 1000) + 60;
    await assert.rejects(loadRepositories(async () => response(status, {}, { 'x-ratelimit-reset': String(reset) }), 'person'), (error) => {
      assert.equal(error.status, status);
      if ([403, 429].includes(status)) assert.match(error.message, /제한/);
      if (status === 404) assert.match(error.message, /계정/);
      assert.equal(error.retryAt, reset * 1000);
      return true;
    });
  });
}

test('network error and malformed successful response remain errors', async () => {
  await assert.rejects(loadRepositories(async () => { throw new TypeError('offline'); }, 'person'), /offline/);
  await assert.rejects(loadRepositories(async () => response(200, {}), 'person'), /형식/);
});

test('abort signal is forwarded so caller can enforce request timeout', async () => {
  const controller = new AbortController();
  controller.abort();
  await assert.rejects(loadRepositories(async (url, { signal }) => {
    assert.equal(signal, controller.signal);
    signal.throwIfAborted();
  }, 'person', controller.signal), { name: 'AbortError' });
});

test('language filters preserve the source and include missing-language repositories', () => {
  const items = [{ name: 'a', language: 'JavaScript' }, { name: 'b', language: 'Python' }, { name: 'c', language: '언어 정보 없음' }];
  assert.equal(filterRepositories(items, 'all').length, 3);
  assert.deepEqual(filterRepositories(items, 'Python').map(({ name }) => name), ['b']);
  assert.equal(filterRepositories(items, 'Rust').length, 0);
  assert.equal(filterRepositories(items, '언어 정보 없음')[0].name, 'c');
  assert.equal(items.length, 3);
});

test('contact endpoint only allows clean HTTPS Formspree form URLs', () => {
  assert.equal(isContactEndpoint('https://formspree.io/f/testform'), true);
  ['', 'https://example.com/f/test', 'https://formspree.io.attacker.test/f/test', 'http://formspree.io/f/test', 'https://person@formspree.io/f/test', 'https://formspree.io/f/test?key=x'].forEach((url) => assert.equal(isContactEndpoint(url), false));
});

test('missing endpoint and invalid input never start a contact request', async () => {
  let calls = 0;
  const fetcher = async () => { calls++; return response(200, {}); };
  const values = { name: '방문자', email: 'test@example.com', message: '내용' };
  await assert.rejects(sendContact(fetcher, '', values));
  await assert.rejects(sendContact(fetcher, 'https://formspree.io/f/testform', { ...values, email: 'invalid' }));
  assert.equal(calls, 0);
});

test('contact request uses POST JSON, trimmed fields and the timeout signal', async () => {
  const signal = new AbortController().signal;
  await sendContact(async (url, options) => {
    assert.equal(url, 'https://formspree.io/f/testform');
    assert.equal(options.method, 'POST');
    assert.equal(options.headers.Accept, 'application/json');
    assert.equal(options.signal, signal);
    assert.deepEqual(JSON.parse(options.body), { name: '방문자', email: 'test@example.com', type: '기타', message: '문의' });
    return response(200, {});
  }, 'https://formspree.io/f/testform', { name: ' 방문자 ', email: ' test@example.com ', message: ' 문의 ' }, signal);
});

for (const status of [422, 429, 500]) {
  test(`contact HTTP ${status} is never reported as success`, async () => {
    await assert.rejects(sendContact(async () => response(status, {}), 'https://formspree.io/f/testform', { name: '방문자', email: 'test@example.com', message: '문의' }), (error) => error.status === status);
  });
}

test('contact connection failures and cancellation remain failures', async () => {
  const values = { name: '방문자', email: 'test@example.com', message: '문의' };
  await assert.rejects(sendContact(async () => { throw new TypeError('offline'); }, 'https://formspree.io/f/testform', values), /offline/);
  const controller = new AbortController(); controller.abort();
  await assert.rejects(sendContact(async (url, { signal }) => { signal.throwIfAborted(); }, 'https://formspree.io/f/testform', values, controller.signal), { name: 'AbortError' });
});
