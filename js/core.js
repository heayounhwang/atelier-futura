// 브라우저와 Node 테스트가 함께 사용하는 입력 검증·API 처리 함수입니다.
const AppCore = (() => {
  const validateField = (name, value) => {
    const text = value.trim();
    if (!text) return { name: '이름을 입력해 주세요.', email: '이메일을 입력해 주세요.', message: '문의 내용을 입력해 주세요.' }[name] || '';
    if (name === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text)) return '올바른 이메일 형식으로 입력해 주세요.';
    if (name === 'name' && text.length > 80) return '이름은 80자 이내로 입력해 주세요.';
    if (name === 'email' && text.length > 254) return '이메일은 254자 이내로 입력해 주세요.';
    if (name === 'message' && text.length > 5000) return '문의 내용은 5,000자 이내로 입력해 주세요.';
    return '';
  };

  const makeDraft = ({ name, email, type, message }) =>
    `ATELIER FUTURA 문의 초안\n\n이름: ${name.trim()}\n이메일: ${email.trim()}\n문의 유형: ${type || '기타'}\n\n${message.trim()}\n\n※ 이 초안은 웹사이트에서 발송되지 않았습니다.`;

  const loadRepositories = async (fetcher, username, signal) => {
    const response = await fetcher(`https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=100`, {
      signal,
      headers: { Accept: 'application/vnd.github+json' },
    });
    if (!response.ok) {
      const error = new Error(response.status === 403 || response.status === 429
        ? 'GitHub 요청이 제한되었습니다. 잠시 후 다시 시도하거나 GitHub에서 직접 확인해 주세요.'
        : response.status === 404 ? 'GitHub 계정을 찾을 수 없습니다.' : 'GitHub 저장소를 가져오지 못했습니다. 잠시 후 다시 시도해 주세요.');
      error.status = response.status;
      const reset = Number(response.headers.get('x-ratelimit-reset'));
      error.retryAt = reset > 0 && reset * 1000 > Date.now() ? reset * 1000 : null;
      throw error;
    }
    const data = await response.json();
    if (!Array.isArray(data)) throw new Error('GitHub 응답 형식이 올바르지 않습니다.');
    // 외부 URL을 그대로 신뢰하지 않고 GitHub 저장소 주소를 검증합니다.
    return data.filter((repo) => repo && !repo.private && typeof repo.name === 'string' && typeof repo.html_url === 'string')
      .filter((repo) => {
        try { const url = new URL(repo.html_url); return url.protocol === 'https:' && url.hostname === 'github.com' && !url.username && !url.password; }
        catch { return false; }
      })
      .map(({ name, description, html_url, language, updated_at, fork, archived }) => ({
        name, description: typeof description === 'string' ? description : '저장소에서 코드와 개발 기록을 확인할 수 있습니다.',
        url: html_url, language: typeof language === 'string' ? language : '언어 정보 없음',
        updatedAt: updated_at, fork: Boolean(fork), archived: Boolean(archived),
      }));
  };
  const filterRepositories = (repositories, language) =>
    repositories.filter((repository) => language === 'all' || repository.language === language);

  const isContactEndpoint = (endpoint) => {
    try {
      const url = new URL(endpoint);
      return url.protocol === 'https:' && url.hostname === 'formspree.io' &&
        /^\/f\/[a-zA-Z0-9]+$/.test(url.pathname) && !url.username && !url.password &&
        !url.port && !url.search && !url.hash;
    } catch { return false; }
  };

  const sendContact = async (fetcher, endpoint, values, signal) => {
    if (!isContactEndpoint(endpoint)) throw new Error('문의 전송 주소가 설정되지 않았습니다.');
    for (const name of ['name', 'email', 'message']) {
      const error = validateField(name, values[name] || '');
      if (error) throw new Error(error);
    }
    const response = await fetcher(endpoint, {
      method: 'POST', signal,
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: values.name.trim(), email: values.email.trim(),
        type: values.type || '기타', message: values.message.trim() }),
    });
    if (!response.ok) {
      const error = new Error(response.status === 429
        ? '문의 요청이 제한되었습니다. 잠시 후 다시 시도해 주세요.'
        : '전송을 완료하지 못했습니다. 입력 내용은 유지됩니다. 잠시 후 다시 시도해 주세요.');
      error.status = response.status;
      throw error;
    }
  };
  return { validateField, makeDraft, loadRepositories, filterRepositories, isContactEndpoint, sendContact };
})();
if (typeof module !== 'undefined' && module.exports) module.exports = AppCore;
