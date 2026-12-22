const buttons = document.querySelectorAll('[data-view]');
const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('nav');
const controls = document.querySelector('.lab-controls');
const changeView = (view) => {
  const { label, eyebrow, title, description, cta, caption } = DESIGN_STUDIES[view];
  document.body.dataset.view = view;
  buttons.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.view === view)));
  const heading = document.querySelector('h1');
  heading.replaceChildren(...title.map((line, index) => {
    const element = document.createElement(index === 1 ? 'em' : 'span');
    element.textContent = line;
    return element;
  }));
  document.querySelector('#eyebrow').textContent = eyebrow;
  document.querySelector('#hero-description').textContent = description;
  document.querySelector('#cta-label').textContent = cta;
  document.querySelector('#concept-label').textContent = label;
  document.querySelector('#art-caption').textContent = caption;
  const image = document.querySelector('.hero-art img');
  image.src = view === 'a' ? 'images/fashion-ai-dress.png' : 'images/form-study.svg';
  image.alt = view === 'a' ? '드레스의 입체적인 주름이 코발트 와이어프레임과 디지털 입자로 이어지는 콘셉트 이미지' : '옷의 드레이핑과 입체 패턴을 재해석한 은빛 조형 콘셉트 그래픽';
  document.querySelector('figcaption > span:last-child').textContent = view === 'a' ? 'AI 생성 이미지 · 실제 작품 아님' : '오리지널 SVG · 시각 콘셉트';
  controls.hidden = view !== 'c';
  document.querySelector('.view-announcement').textContent = `${label} 시안을 표시합니다.`;
  const url = new URL(location.href);
  url.searchParams.set('view', view);
  history.replaceState(null, '', url);
};
buttons.forEach((button) => button.addEventListener('click', () => changeView(button.dataset.view)));
document.querySelectorAll('[data-brand]').forEach((element) => { element.textContent = BRAND.name; });
document.querySelector('#year').textContent = new Date().getFullYear();
menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('is-open', open);
});
nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', 'false');
  nav.classList.remove('is-open');
}));
document.querySelector('#structure').addEventListener('input', (event) => {
  document.querySelector('.wire-overlay').classList.toggle('strong', Number(event.target.value) > 65);
  document.querySelector('.wire-overlay').classList.toggle('faint', Number(event.target.value) < 30);
});
const initial = new URLSearchParams(location.search).get('view');
changeView(Object.hasOwn(DESIGN_STUDIES, initial) ? initial : 'a');
