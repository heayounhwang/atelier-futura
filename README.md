# ATELIER FUTURA

**DESIGNING NEW POSSIBILITIES**

Fashion × AI × Business — 패션 전문성과 창의성을 바탕으로 AI를 실험하고 새로운 비즈니스의 가능성을 탐구하는 개인 브랜드 웹사이트입니다.

[웹사이트](https://heayounhwang.github.io/atelier-futura/) · [모바일 미리보기](https://heayounhwang.github.io/atelier-futura/preview-mobile.html) · [브라우저 기능 검증](https://heayounhwang.github.io/atelier-futura/qa/) · [기존 디자인 비교](https://heayounhwang.github.io/atelier-futura/design-preview/)

## 프로젝트 목적

20년 이상의 패션 실무 경험과 15년 이상의 대학 강의 경험을 기반으로, AI와 코딩을 학습하고 실제 업무에 적용하는 과정을 기록합니다. 완성된 AI 전문가나 검증된 서비스 성과로 과장하지 않고, 보유한 전문성·학습 중인 기술·향후 탐구 분야를 구분합니다.

- 패션디자인, 패턴, 드레이핑, 봉제와 교육 분야의 전문성을 소개합니다.
- 1인 창업가, 쇼핑몰 운영자, 소규모 패션 브랜드에 유용한 AI 활용 가능성을 탐색합니다.
- 기업교육, 외부 강의, 자문, 업무 개선과 연구·기술 협업의 연결점을 만듭니다.
- 실험의 과정과 오류, 전문가의 수정, 발견을 축적해 향후 패션과 AI 융합 연구 및 박사논문 연구로 발전시키고자 합니다.
- 장기적으로 블로그·유튜브·인스타그램 등 콘텐츠 채널과 연결할 기반을 마련합니다.

대전코디세이 AI 올인원 교육과정의 개인 웹사이트 미션을 수행하면서, 과제 제출 이후에도 운영할 수 있는 구조를 목표로 제작했습니다. 현재 사이트는 소개·탐구 방향과 실제 개발 저장소를 제공하며, 아직 수행하지 않은 실험은 예정 상태로 표시합니다.

## 보너스 과제 구현 현황

미션 안내의 선택 과제 4개에 대응합니다. **네 가지 모두 구현했으며 실제 Formspree 접수도 확인했습니다. 테스트 문의는 서비스 스팸함에 분류됐고, Gmail 수신은 별도 확인이 필요합니다**입니다. 네이토 사전평가를 실행하지 않았습니다.

| 과제 | 구현·근거 | 현재 상태 |
| --- | --- | --- |
| 언어별 프로젝트 필터 | `AppCore.filterRepositories()`의 `array.filter()`, `initProjects()`의 언어 버튼·선택 상태·재렌더링 | 구현·브라우저 확인 |
| Hero 타이핑 | `initTyping()`에서 한글을 한 글자씩 표시. 약 1.3초 후 완료, 반복 없음. 스크린리더 원문 유지, 모션 감소 시 즉시 전체 표시 | 구현·브라우저 확인 |
| 폼 실제 전송 | `sendContact()`의 Formspree POST와 `initContact()`의 동의·전송 중·접수·오류 처리 | **주소 연결·실제 접수 확인. 테스트는 Formspree 스팸함에서 확인, Gmail 수신 미확인** |
| 시스템 다크 모드 | `initTheme()`의 `matchMedia('(prefers-color-scheme: dark)')`, 저장 선택 우선 | 기존 구현·모의 OS 조건 재검증 |

### 실제 이메일 연결과 수신 확인

1. [Formspree](https://formspree.io/)에서 본인 계정으로 폼을 만들고 수신 이메일을 확인합니다.
2. 본인 폼의 `https://formspree.io/f/…` 주소를 `js/config.js`의 `contactEndpoint`에 입력합니다. 공개 폼 주소만 사용하며 비밀번호·비밀 API 키는 넣지 않습니다.
3. 현재 본인 폼 `https://formspree.io/f/xgayrogd`를 연결했습니다. 테스트 문의 AF-CONTACT-01의 실제 접수와 관리자 스팸함 기록을 확인했습니다. Gmail 수신함 도착과 정상 문의의 스팸 분류 여부는 본인이 추가 확인해야 합니다.

라이브러리 없이 브라우저 `fetch`를 사용합니다. [Formspree 공식 안내](https://formspree.io/blog/formspree-ajax/)의 POST·JSON 응답 방식에 맞춰 `Accept: application/json`을 지정합니다. 429는 대기 안내, 서버 오류는 입력 보존, 네트워크 실패·시간초과는 접수 여부가 불확실하다고 안내합니다. [보너스 구현·검증 기록](docs/bonus-review.md)에 상세 범위를 기록했습니다.
## 웹사이트 구성

| 영역 | 내용 |
| --- | --- |
| HOME | 브랜드 메시지와 메인 조형 그래픽, 탐색 CTA |
| ABOUT | 패션 실무·대학 강의 경험과 AI 탐구 방향. 프로필 사진은 임시 영역 |
| SKILLS | 보유한 패션·교육 역량과 학습 중인 AI·디지털 기술 구분 |
| THE LAB | 탐구 질문, 펼쳐 보는 실험 기록, 실제 패턴 수정 전후 사례 준비 영역 |
| PROJECTS | GitHub API에서 가져온 실제 공개 저장소 |
| SOLUTIONS | 1인 창업가·쇼핑몰·소규모 브랜드별 AI 탐색 업무와 사람의 판단 구분 |
| EDUCATION | 패션 교육, 향후 AI 활용 교육, 공동 연구·자문·협업 방향 |
| CONTACT | 입력 검증·초안 확인·전송 동의·Formspree 실제 전송·결과 안내 |
| FOOTER | GitHub, 상단 이동, 기존 시안 비교 링크와 SNS 연동 예정 안내 |

## 주요 기능

- **반응형 레이아웃:** 모바일 기본 스타일에 768px 태블릿, 1024px 데스크톱 규칙을 적용했습니다. Flexbox와 Grid를 사용합니다.
- **모바일 메뉴:** 열기·닫기, 링크 선택 후 닫기, Escape 키와 포커스 복귀를 지원합니다. JavaScript가 없을 때는 HTML `details`의 기본 동작을 사용합니다.
- **라이트·다크 모드:** `data-theme`과 CSS 변수로 전환하며 선택을 `localStorage`에 저장합니다. 저장 접근이 차단되어도 현재 페이지에서 전환할 수 있습니다.
- **스크롤 인터랙션:** 부드러운 앵커 이동, 60px 초과 시 헤더 스타일 변경, 300px 초과 시 상단 이동 버튼 표시를 지원합니다.
- **진입 애니메이션:** `IntersectionObserver`의 threshold 0.2로 제목과 카드를 관찰합니다. 모션 감소 설정과 Observer 미지원 상황을 고려했습니다.
- **GitHub API:** `fetch`, `async/await`, `try/catch`로 로딩·성공·빈 목록·오류를 처리합니다. 403·429 요청 제한, 재시도 버튼과 GitHub 직접 링크를 제공합니다.
- **언어별 필터:** 전체·실제 저장소 언어 버튼으로 목록을 좁힙니다. 필터 선택을 상태에 저장하고 추가 API 요청 없이 재렌더링합니다.
- **타이핑 효과:** Hero 소개 문구를 한 번만 타이핑합니다. 모션 감소 설정에서는 원문을 즉시 표시합니다.
- **문의 초안:** 이름·이메일·문의 내용의 필수값과 이메일 형식을 검사하고 필드 근처에 오류를 표시합니다. 유효한 입력은 복사 가능한 초안으로 만들며, 수정하면 다시 확인하도록 안내합니다.
- **접근성과 안전한 표시:** 시맨틱 HTML, 이미지 alt, 연결된 label/id, 키보드 포커스, 상태 안내를 사용합니다. 외부 API 문자열은 `textContent`로 표시하고 링크의 HTTPS·GitHub 호스트를 검사합니다. `innerHTML`은 외부 데이터를 넣지 않고 목록을 비우는 용도로만 사용합니다.

- **업무 유형 선택:** 고객 유형별 예시를 탭으로 선택합니다. 방향키·Home·End를 지원하며, JavaScript가 꺼지면 모든 예시를 표시합니다.
- **실험 기록:** HTML `details`로 예정 기록을 펼쳐 봅니다. 패턴은 실제 수정 전후·판단 이유·재가봉 결과를 담을 준비 영역이며 온라인 자동 수정 도구는 제공하지 않습니다. 실제 자료와 결과는 아직 등록되지 않았습니다.

테마·메뉴·API·폼·스크롤·업무 선택 각각에 **사용자 이벤트 → 상태 변경 → 화면 업데이트** 흐름을 구현했습니다.

### 문의 기능의 범위

현재 **입력 검증·초안 확인·복사·전송 동의·Formspree 실제 전송**을 제공합니다. 초안 확인만으로는 전송하지 않으며, 동의 후 ‘문의 보내기’를 직접 눌러야 전송합니다. 서비스 접수 전에는 미발송, 접수 후에는 접수 상태를 초안과 복사 안내에도 반영합니다. 실제 서비스 접수는 확인했고 Gmail 수신은 별도 확인이 필요합니다. 폼 입력은 애플리케이션에서 `localStorage`에 저장하지 않고, 테마 설정만 저장합니다. JavaScript가 꺼져 있으면 폼은 비활성화됩니다.

초안 확인 → 전송 동의 → 문의 보내기 순서로 사용합니다. 전송 중 중복 요청을 막고 접수·서버 오류·연결 실패를 구분합니다. 서비스 접수 성공은 수신함 도착 보장과 다르다고 안내합니다. 사용자가 제공한 Formspree 폼 주소를 연결했으며, 수신 이메일 주소 자체는 코드에 공개하지 않습니다. 확인되지 않은 연락처·SNS 주소·고객 후기·강의나 연구 성과는 작성하지 않았습니다.

## 디자인과 사용 기술

미니멀하고 미래지향적인 **화이트 × 실버 × 라임** 디자인을 사용합니다.

| 용도 | 색상 |
| --- | --- |
| 배경 | `#F7F7F4` |
| 실버 | `#C4C8CE` |
| 라임 포인트 | `#CDF34B` |
| 차콜 | `#202020` |

다크 모드는 블랙 계열 배경과 라임을 사용합니다. 메인 이미지는 기존에 직접 제작한 `design-preview/images/form-study.svg`이며, 원본을 보존하고 CSS로 실버 톤을 적용합니다. 실제 제작 의상이나 연구 결과를 나타내는 이미지는 아닙니다. 운영 홈페이지에는 코발트 블루나 외부 패션 화보를 사용하지 않습니다. 이전 시안과 이미지 후보는 보존합니다.

- HTML5, CSS3, 순수 JavaScript
- GitHub REST API, GitHub Pages, GitHub Actions
- Node.js 내장 테스트 실행기 — 개발·검증용이며 사이트 실행에는 필요하지 않음
- React, Vue, jQuery, Bootstrap, Tailwind 등 외부 프레임워크·라이브러리 미사용

## 기술 선택 이유 및 설계 의도

아래 번호는 이번에 전달받은 **「나를 소개하는 웹페이지 처음부터 만들기」 15개 평가 항목**에 대응합니다. 구현의 존재뿐 아니라 선택 이유와 데이터 흐름을 설명합니다. 소스 링크와 짧은 코드 인용은 현재 운영 코드 기준입니다. PASS/FAIL은 네이토의 판단이며 이 대응표 자체가 평가 결과는 아닙니다.

### 15개 평가 항목별 대응표

| 번호 | 평가 항목 | 실제 구현 근거와 설명 |
| --- | --- | --- |
| #1 | 반응형·브레이크포인트 | [설명 #1](#criterion-1), `css/style.css`의 768px·1024px 미디어 쿼리 |
| #2 | 테마·저장 우선순위 | [설명 #2](#criterion-2), `initTheme()`, `SITE_CONFIG.themeStorageKey` |
| #3 | 메뉴·스크롤·접근성 | [설명 #3](#criterion-3), `initMenu()`, `initScroll()` |
| #4 | GitHub 오류·재시도 | [설명 #4](#criterion-4), `loadRepositories()`, `initProjects()`의 `request()` |
| #5 | 폼 검증·포커스 | [설명 #5](#criterion-5), `validateField()`, `initContact()`의 `showError()` |
| #6 | 파일 책임 분리 | [설명 #6](#criterion-6), `index.html`의 CSS 연결과 세 개의 defer 스크립트 |
| #7 | 시맨틱 HTML | [설명 #7](#criterion-7), `index.html`의 의미 있는 태그와 동적 `article` |
| #8 | CSS 변수 | [설명 #8](#criterion-8), `:root`, `[data-theme="dark"]` |
| #9 | 이벤트 처리·위임 | [설명 #9](#criterion-9), `addEventListener`, 폼 상위의 `input` 리스너 |
| #10 | 이벤트 → 상태 → 화면 | [설명 #10](#criterion-10), 테마·메뉴·API·폼·스크롤·업무 탭 |
| #11 | 비동기 처리 | [설명 #11](#criterion-11), `fetch`, `async/await`, `try/catch/finally` |
| #12 | 배열 처리·카드 생성 | [설명 #12](#criterion-12), `filter`, `map`, `forEach`, `grid.append(...cards)` |
| #13 | Flexbox·Grid 선택 | [설명 #13](#criterion-13), 내비게이션 Flexbox, 섹션·프로젝트 Grid |
| #14 | STATE·렌더링 설계 | [설명 #14](#criterion-14), `{ phase, repositories, error, language }`, `render()` |
| #15 | 모바일 퍼스트 | [설명 #15](#criterion-15), 기본 단일 열 → min-width 단계적 확장 |

<a id="criterion-1"></a>

### #1 — 768px·1024px 브레이크포인트를 선택한 이유

근거: [css/style.css](css/style.css#L811)의 `@media(min-width:768px)`와 `@media(min-width:1024px)`, [index.html](index.html#L5)의 viewport 설정입니다. 768px부터는 제목과 이미지·본문을 나란히 배치하고 데스크톱 메뉴를 표시합니다. 1024px부터는 바깥 여백을 56px, 섹션 간격을 115px로 늘리고 Hero의 열 비율과 카드 간격을 조정합니다. 좁은 화면에 두 열을 강제로 넣지 않으면서 넓은 화면의 여백을 활용하려는 기준입니다. 768px은 태블릿, 1024px은 데스크톱 구성의 출발점이지 모든 기기의 종류를 판별하는 값은 아닙니다. 이 두 경계값을 이번 브라우저 너비 검사에도 포함했습니다.

<a id="criterion-2"></a>

### #2 — 저장한 선택을 OS 시스템 테마보다 우선하는 이유

근거: [js/main.js](js/main.js)의 `initTheme()`, [js/config.js](js/config.js)의 `themeStorageKey: 'atelier-futura-theme'`입니다.

```js
let theme = ['light', 'dark'].includes(preference) ? preference : systemTheme.matches ? 'dark' : 'light';
```

우선순위는 **유효한 저장값 `light`/`dark` → OS의 다크 선호 → 라이트**입니다. 방문자가 직접 고른 설정을 새로고침 이후에도 존중하려는 선택입니다. 저장값이 없거나 잘못됐으면 시스템 설정을 따릅니다. 버튼 클릭은 `theme`과 `preference`를 바꾸고 저장을 시도한 뒤 `render()`로 `data-theme`, 버튼 글자·`aria-pressed`·접근성 이름·브라우저 테마색을 함께 갱신합니다. OS 테마가 바뀔 때는 명시적 선택이 없는 경우에만 반영합니다. 저장 읽기·쓰기를 `try/catch`로 감싸 저장 차단 환경에서도 현재 페이지의 전환은 유지합니다. 문의 내용은 저장하지 않습니다.

<a id="criterion-3"></a>

### #3 — 메뉴·스크롤·상단 이동의 접근성과 모션 감소

근거: [js/main.js](js/main.js)의 `initMenu()`, `initScroll()`, [css/style.css](css/style.css#L51)의 `:focus-visible`과 `prefers-reduced-motion` 규칙입니다.

- 모바일 메뉴는 HTML `details/summary`를 기반으로 하며 `setOpen(open)`에서 `menu.open`, `aria-expanded`, CSS 클래스를 함께 갱신합니다. 링크 선택·바깥 클릭·Escape·768px 이상 전환 시 닫힙니다. Escape로 닫으면 summary로 포커스를 돌려 키보드 사용자가 위치를 잃지 않게 합니다. 모든 닫기 경로가 강제로 포커스를 옮기는 것은 아닙니다.
- 앵커 클릭 시 기본 이동을 `preventDefault()`로 제어하고 목적지에 `tabindex="-1"`을 설정해 포커스도 이동합니다. 화면만 움직이고 키보드 위치가 남는 문제를 줄이려는 설계입니다. 주소의 해시도 갱신합니다.
- `scrollY > 60`이면 헤더 스타일을 바꾸고, `scrollY > 300`일 때만 이름이 있는 상단 이동 버튼을 표시합니다. 버튼은 실제 `button`이므로 키보드로 조작할 수 있으며 실행 후 브랜드 링크로 포커스를 이동합니다. 스크롤 이벤트는 passive 리스너와 `requestAnimationFrame`으로 화면 갱신을 묶습니다.
- 모션 감소 설정에서는 이동을 `instant`로 처리하고 진입 Observer 효과를 생략합니다. CSS도 애니메이션·transition·부드러운 스크롤을 줄입니다. Observer threshold는 0.2이며 지원하지 않아도 본문이 숨지 않습니다. OS의 실제 모션 감소 설정 검증과 QA의 모의 JS 분기 검증은 구분합니다.

<a id="criterion-4"></a>

### #4 — API 오류별 안내와 재시도 기준

근거: [js/core.js](js/core.js)의 `loadRepositories()`, [js/main.js](js/main.js)의 `initProjects()` 안 `request()`·`render()`입니다. 화면 안내를 통해 사용자가 기다릴지, 연결이나 계정을 확인할지, 직접 GitHub로 이동할지 선택할 수 있게 합니다.

| 조건 | 실제 처리·안내 | 다음 행동 |
| --- | --- | --- |
| HTTP 403·429 | 요청 제한 안내. 유효한 미래 `x-ratelimit-reset`이 있으면 제한 해제 예정 시각 추가 | 기다린 후 수동 재시도 또는 GitHub 직접 보기 |
| HTTP 404 | GitHub 계정을 찾을 수 없다는 안내 | 설정의 계정명 확인 후 재시도 |
| 그 밖의 HTTP 실패, 예: 500 | 저장소를 가져오지 못했다는 일반 안내 | 잠시 후 수동 재시도 |
| 네트워크 실패 등 상태 코드 없는 예외 | 인터넷 연결 확인 안내 | 연결 확인 후 수동 재시도 |
| `AbortError` | 요청 시간 초과 안내 | 연결 확인 후 재시도 |
| 정상 응답이나 빈 배열 | 오류가 아닌 `empty` 안내 | GitHub 직접 확인, 필요하면 페이지 다시 열기 |

오류일 때만 재시도 버튼을 표시하고 요청 중에는 중복 호출을 막습니다. 자동 반복 요청이나 제한 해제 시각까지 버튼을 잠그는 기능은 없습니다. 인증키 없는 공개 API만 사용하며 계정·토큰 입력을 요구하지 않습니다. 모든 403의 원인을 세부 판별하는 것은 아니고 현재 코드가 403·429를 같은 제한 안내로 묶습니다. 응답 형식이 잘못된 경우에도 예외를 던지지만, 상태 코드 없는 예외는 현재 화면에서 네트워크 안내로 통합됩니다.

<a id="criterion-5"></a>

### #5 — 오류를 입력칸 옆에 표시하고 첫 오류로 이동하는 이유

근거: [js/core.js](js/core.js)의 `validateField()`, [js/main.js](js/main.js)의 `initContact()`와 `showError()`, [index.html](index.html)의 `.contact-form`입니다. 이름·이메일·내용은 공백을 제거한 뒤 필수값을 검사합니다. 이메일은 형식을, 이름·이메일·내용은 각각 80·254·5,000자 제한을 검사합니다.

```js
fields.find((field) => field.getAttribute('aria-invalid') === 'true').focus();
```

`showError()`는 필드별 오류 문구, `aria-invalid`, 테두리 클래스를 같은 검증 결과로 갱신합니다. `label/for`, 입력의 `id`, `aria-describedby`로 이름과 오류를 연결해 수정 위치를 명확히 합니다. 제출 때 모든 오류를 표시하고 **이름 → 이메일 → 내용 중 첫 오류**로 포커스를 보냅니다. 처음부터 타이핑을 방해하지 않도록 blur한 필드를 `touched`에 기록하고, 이후 입력할 때 그 필드의 오류를 갱신합니다. 입력 중에는 강제로 포커스를 옮기지 않습니다. 유효하면 미발송 초안을 보여 주며, 수정하면 이전 초안·복사 버튼을 숨겨 오래된 내용을 복사하지 않게 합니다. JavaScript가 없으면 fieldset이 비활성 상태여서 폼의 기본 제출로 개인정보가 전송되지 않습니다.

<a id="criterion-6"></a>

### #6 — HTML·CSS·JavaScript 파일의 책임과 연결

| 파일 | 책임·연결 관계 | 분리한 이유 |
| --- | --- | --- |
| [index.html](index.html) | 의미·콘텐츠·폼·기본 접근성. `link`로 외부 CSS 연결 | 문구를 수정할 때 동작 코드를 건드리지 않기 위해 |
| [css/style.css](css/style.css) | 색상·간격·Flexbox/Grid·반응형·상태별 모양 | 같은 HTML 구조로 테마와 화면 크기를 바꾸기 위해 |
| [js/config.js](js/config.js) | `SITE_CONFIG`: 확인된 계정, 표시 수 6, 제한 12초, 저장 키와 선택적 전송 주소 | 운영 설정을 한 곳에서 바꾸고 오타·중복을 줄이기 위해 |
| [js/core.js](js/core.js) | `AppCore`: 입력 검증·초안 생성·API 응답 검사 | DOM에 의존하지 않는 규칙을 브라우저와 Node 테스트가 공유하기 위해 |
| [js/main.js](js/main.js) | 이벤트 등록·영역별 상태·DOM 렌더링 | 규칙과 실제 화면 조작을 분리해 고장 위치를 찾기 위해 |

HTML에 `config.js → core.js → main.js` 순서로 `defer`를 지정했습니다. HTML 파싱을 막지 않고 DOM 구성이 끝난 뒤 순서대로 실행하므로 `main.js`가 설정·공용 함수·요소를 사용할 수 있습니다. Node는 검증 도구이며 방문자의 사이트 실행에는 필요하지 않습니다. 직접 운영하는 백엔드는 없습니다. 실제 문의는 연결한 Formspree 외부 서비스가 처리합니다. QA는 운영 주소를 사용하지 않는 격리된 모의 전송입니다.

<a id="criterion-7"></a>

### #7 — 시맨틱 HTML의 실제 적용 위치와 선택 이유

근거: [index.html](index.html), 동적 프로젝트는 [js/main.js](js/main.js)의 `node('article', '', 'project')`입니다. 단순히 모양이 같은 div를 반복하기보다 콘텐츠의 역할을 브라우저·보조기술·유지보수하는 사람이 이해하도록 구분했습니다.

| 태그 | 실제 적용 위치 | 선택 이유 |
| --- | --- | --- |
| `header` | `.site-header`: 브랜드·주 메뉴·테마 도구 | 사이트 전체에 공통인 머리글과 탐색 수단을 묶음 |
| `nav` | `.desktop-nav`, `#mobile-navigation` | 주요 이동 링크임을 선언하고 각각 `aria-label`로 구별 |
| `main` | `#main`: Hero부터 Contact까지 | 페이지 고유의 주 콘텐츠 영역 하나를 표시. 본문 건너뛰기 링크의 목적지 |
| `section` | `#home`, `#about`, `#skills`, `#lab`, `#projects`, `#solutions`, `#education`, `#contact`와 고객별 업무 영역 | 제목을 가진 주제별 구획. `aria-labelledby`로 제목을 연결하며 앵커 이동의 기준 제공 |
| `article` | Skills의 역량 묶음, Lab의 개별 질문, Education의 개별 주제, JS가 생성하는 개별 저장소 카드 | 각각 독립해서 읽을 수 있는 내용·프로젝트 단위 |
| `footer` | `.site-footer`: 저작권·GitHub·기존 시안·상단 이동 | 주 콘텐츠 뒤 사이트 공통 정보와 보조 탐색 제공 |

배치만을 위한 `.shell`, `.tools` 등은 div로 유지합니다. 모든 상자를 의미 있는 태그로 바꾸는 것이 아니라 **내용의 역할에 따라 태그를 선택**했습니다. 시각용 장식은 `aria-hidden`으로 구분하고, 실제 이미지에는 alt를 둡니다. About 프로필은 실제 사진이 없어 임시 `role="img"` 영역이며 실제 사진을 등록했다고 주장하지 않습니다.

<a id="criterion-8"></a>

### #8 — CSS 변수의 설계와 재사용

근거: [css/style.css](css/style.css#L4)의 `:root`와 `[data-theme="dark"]`입니다. `--bg`, `--surface`, `--ink`, `--muted`, `--line`은 시각적 역할을, `--silver`, `--lime`은 브랜드색을, `--font`, `--gutter`, `--section-space`, `--max`는 글꼴·배치 기준을 나타냅니다. 예를 들어 `.shell`은 `--gutter`와 `--max`, `.section-pad`는 `--section-space`, 버튼과 강조선은 `--lime`을 재사용합니다. 같은 값을 여러 곳에서 고치지 않아도 되어 브랜드 변경과 유지보수가 쉽습니다. 다크 모드는 동일한 변수의 배경·글자·선 색을 덮어쓰므로 컴포넌트 구조를 복제하지 않습니다. 768px·1024px에서도 여백 변수를 갱신해 페이지 전체의 간격을 일관되게 확장합니다.

<a id="criterion-9"></a>

### #9 — addEventListener와 이벤트 위임의 적용 범위

근거: [js/main.js](js/main.js)의 테마 click, `initMenu()`·`initScroll()`·`initContact()`·`initAudience()`의 이벤트 등록입니다. HTML의 `onclick="..."` 같은 인라인 이벤트 대신 JS에서 `addEventListener()`로 연결했습니다. HTML은 콘텐츠에 집중하고 동작을 함수별로 찾을 수 있어 수정·검증하기 쉽습니다. `onclick` 속성 하나를 덮어쓰는 방식과 달리 여러 리스너를 등록할 수 있고, `event`와 DOM 참조를 직접 전달받아 처리할 수 있습니다.

```js
form.addEventListener('input', (event) => {
  if (fields.includes(event.target) && touched.has(event.target.name)) showError(event.target);
```

위 코드는 `initContact()`에서 **자식 입력 요소의 input 이벤트가 상위 form으로 전파되는 성질을 이용한 이벤트 위임**입니다. 상위 한 곳에서 입력 대상을 판별해 오류를 갱신하고, 문의 유형을 포함한 폼 입력이 바뀌면 기존 초안을 무효화합니다. 반면 blur는 각 필드에 직접 등록하고, 메뉴 링크·업무 탭도 개수가 작고 고정돼 개별 리스너를 사용합니다. 언어 필터는 상위 `#repo-filters`에 click 리스너 하나를 두고 `closest()`로 버튼을 찾는 이벤트 위임을 추가했습니다. 동적 저장소 카드는 기본 링크로 이동하므로 별도 카드 클릭 위임이 필요하지 않습니다. 모든 이벤트를 위임했다고 설명하지 않습니다. submit의 `preventDefault()`는 페이지 재로딩·기본 전송을 막고 로컬 검증과 초안 작성을 수행하려는 선택입니다.

<a id="criterion-10"></a>

### #10 — 실제 이벤트 → 상태 변경 → 화면 갱신 사례

근거는 모두 [js/main.js](js/main.js)이며 아래 함수에서 흐름을 추적할 수 있습니다.

| 함수·이벤트 | 상태 변경 | 화면 갱신 |
| --- | --- | --- |
| `initTheme()` / 테마 click | `theme`, `preference` 변경·저장 시도 | `render()`가 data-theme·버튼 문구·aria-pressed 변경 |
| `initMenu()` / summary click·Escape | `setOpen()`에서 `menu.open` 변경 | 메뉴 표시·aria-expanded·클래스 변경, Escape 시 포커스 복귀 |
| `initProjects()` / 초기 요청·재시도 click | `state.phase`: loading → success / empty / error | `render()`가 안내·카드·재시도 버튼·aria-busy 변경 |
| `initProjects()` / 언어 필터 click | `state.language` 변경 | `filterRepositories()`로 필터 후 선택 버튼·카드·개수 안내 갱신 |
| `initContact()` / blur·input·submit | `touched`, 검증 결과, `draft` 변경 | 필드 오류·첫 오류 포커스·초안·복사 버튼 표시 갱신 |
| `initScroll()` / scroll | 현재 scrollY의 기준 초과 여부와 `scheduled` 갱신 예약 상태 | 헤더 클래스와 상단 버튼 hidden 변경 |
| `initAudience()` / click·방향키 | `select(index)`의 선택 인덱스를 탭 속성에 반영 | aria-selected·tabIndex·패널 hidden 갱신 |

API의 상태 객체, 폼의 Set·문자열, 메뉴의 DOM open 속성 등 실제 저장 방식은 영역마다 다릅니다. 모든 상태가 하나의 전역 객체에 있다고 가정하지 않고 각 영역의 변경 함수가 관련 표시를 함께 갱신합니다.

<a id="criterion-11"></a>

### #11 — 비동기 API 처리와 성공·오류 분기를 나눈 이유

근거: [js/core.js](js/core.js)의 `loadRepositories(fetcher, username, signal)`와 [js/main.js](js/main.js)의 `request()`입니다. 네트워크 응답은 즉시 오지 않으므로 `async/await`로 기다리는 동안에도 메뉴·테마·폼을 사용할 수 있게 합니다. `fetch`는 HTTP 오류만으로 자동 reject되지 않으므로 `response.ok`를 먼저 확인하고, JSON과 배열 여부·저장소 URL을 검사한 뒤 UI에 전달합니다. fetch 함수를 인자로 받도록 해 실제 API에 장애를 만들지 않고 테스트에서 응답을 바꿀 수 있습니다.

`request()`는 시작할 때 loading 상태를 렌더링하고, `await` 결과를 최대 6개로 제한한 뒤 내용이 있으면 success, 없으면 empty로 바꿉니다. `catch`는 실패를 error 상태와 사용자 안내로 바꾸고, `finally`는 타이머를 정리하고 마지막 상태를 렌더링합니다. `AbortController`에 설정값 12초를 연결해 무한 대기를 피합니다. 요청 중 다시 요청하면 즉시 반환해 중복을 막습니다. 초기화 함수들도 각각 `try/catch`로 실행해 한 영역의 동기 초기화 실패가 다른 영역을 중단시키지 않게 했습니다. 이는 네트워크 요청 자체의 `try/catch`와 별도의 보호 범위입니다.

<a id="criterion-12"></a>

### #12 — 배열 처리와 프로젝트 카드 렌더링 과정

근거: [js/core.js](js/core.js)의 필터·변환, [js/main.js](js/main.js)의 카드 생성입니다.

1. `filter()`로 비공개·잘못된 항목을 제외하고, 다음 `filter()`에서 HTTPS·정확한 github.com 호스트·인증정보 없는 URL만 통과시킵니다. 외부 링크를 무조건 신뢰하지 않기 위해서입니다.
2. `map()`과 구조분해 할당으로 API의 `html_url`, `updated_at` 등을 내부의 `url`, `updatedAt` 필드로 변환합니다. 설명·언어가 없으면 대체 문구를 넣어 화면 처리를 단순하게 만듭니다.
3. `request()`가 `slice(0, SITE_CONFIG.githubLimit)`로 표시 수를 제한합니다. 서버에는 updated 순서를 요청하며 별도 클라이언트 정렬은 하지 않습니다.
4. `render()`는 `filterRepositories(state.repositories, state.language)`로 선택 언어를 거른 후 `visible.map(...)`으로 저장소 하나당 `article`, 제목, 설명, 링크, 날짜를 만들고 카드 배열을 반환합니다. 필터는 이미 가져온 최대 6개 저장소에 적용하며 추가 API 요청은 하지 않습니다. `grid.append(...cards)`가 실제 DOM에 추가합니다. 문자열은 `node()`의 `textContent`로 넣으며, `innerHTML = ''`은 목록 비우기에만 사용합니다.
5. `forEach()`는 반환 배열이 필요 없는 작업에 사용합니다. 예: 메뉴 링크의 이벤트 등록, Observer 요소 관찰, 폼 touched 설정, 업무 탭의 속성 갱신입니다. 폼에서는 `fields.map(showError).every(Boolean)`로 모든 필드에 오류를 표시한 뒤 전체 유효성을 판단합니다.

<a id="criterion-13"></a>

### #13 — Flexbox와 Grid의 차이와 섹션별 선택 이유

근거: [css/style.css](css/style.css)입니다. **Flexbox는 한 방향의 흐름·정렬**, **Grid는 열과 행의 기준을 가진 배치**에 적합해 함께 사용합니다. 둘 중 하나로 모든 화면을 구성하지 않습니다.

| 실제 선택자·영역 | 방식 | 선택 이유 |
| --- | --- | --- |
| `.site-header`, `.desktop-nav`, `.tools` | Flexbox | 로고·메뉴·도구를 가로로 정렬하고 간격 조정. 메뉴는 768px부터 flex |
| `.section-heading`, `.footer-top` | Flexbox | 작은 화면에서는 세로, 넓으면 가로로 흐름을 바꾸기 쉬움 |
| `.hero`, `.about-grid` | Grid | 제목·이미지 또는 프로필·본문의 두 열 비율 제어 |
| `.skills-grid`, `.lab-grid` | Grid | 역량 묶음 2열·Lab 질문 3열 등 정렬된 콘텐츠 배치 |
| `.projects-grid` | Grid | API 결과 개수가 달라도 가능한 열 수를 자동 배치 |
| `.project`, `.project-footer` | Flexbox | 카드 내부를 세로로 쌓고 링크 영역을 아래로, 링크와 언어는 가로로 정렬 |
| `.education-grid`, `.contact-grid`, `.field-row` | Grid | 교육·문의의 두 열과 이름·이메일 필드 정렬 |
| `.audience-tabs` | Flexbox + wrap | 버튼이 좁은 화면에서 자연스럽게 다음 줄로 흐름 |
| `.task-list > div`, `.comparison-plan` | Grid | 업무·AI·사람의 판단, 수정 전후를 넓은 화면에서 나란히 비교 |

```css
.projects-grid{
  display:grid;
  grid-template-columns:repeat(auto-fit,minmax(min(100%,290px),1fr));
  gap:22px
}
```

`auto-fit`은 가용 너비에 맞는 열 수를 만들고 `minmax`는 카드 너비를 정합니다. `min(100%,290px)`로 최소 너비가 좁은 화면보다 커지지 않게 하며, `1fr`로 남는 공간을 나눕니다. 따라서 API 결과 수와 화면 폭이 달라져도 카드마다 수동 너비를 지정하지 않아도 됩니다.

<a id="criterion-14"></a>

### #14 — STATE 객체의 구조·중앙화 범위·예측 가능한 렌더링

근거: [js/main.js](js/main.js)의 `initProjects()` 안 `state`, `request()`, `render()`입니다.

```js
let state = { phase: 'idle', repositories: [], error: '', language: 'all' };
// request()의 요청 시작과 성공 결과에서 사용하는 실제 대입
state = { phase: 'loading', repositories: [], error: '', language: 'all' }; render();
state = { phase: repositories.length ? 'success' : 'empty', repositories, error: '', language: 'all' };
```

`phase`는 idle·loading·success·empty·error 중 현재 단계, `repositories`는 검증·가공된 저장소 배열, `error`는 사용자에게 표시할 오류 문구, `language`는 선택한 언어 또는 전체를 뜻하는 `all`입니다. **GitHub 영역의 연관 상태를 하나의 객체에 모으는 중앙화**로 목록·안내·버튼이 서로 다른 성공/오류 상태를 표시하는 일을 줄입니다. 사이트 전체를 관리하는 전역 `STATE` 객체나 별도 상태 관리 라이브러리는 사용하지 않습니다. 테마 등 독립 기능은 각 초기화 함수의 지역 상태로 분리합니다.

변경 흐름은 `이벤트/요청 완료 → state 대입 → render()`입니다. UI 코드를 요청 분기마다 반복하지 않고 `render()`가 상태를 읽어 `data-state`, `aria-busy`, 안내, 카드, 재시도 버튼을 결정합니다. 예를 들어 오류는 항상 카드 없이 오류 안내·재시도 버튼을, 성공은 저장소 카드와 개수 안내를 표시합니다. 새 요청은 이전 목록과 오류를 비우고 loading으로 시작합니다. 이처럼 같은 상태에서 같은 표시 규칙을 사용하면 동작을 예측하고 모의 응답으로 각 분기를 검증하기 쉽습니다. 자동 반응형 프레임워크가 아니므로 state 변경 뒤에는 명시적으로 `render()`를 호출합니다.

<a id="criterion-15"></a>

### #15 — 모바일 우선 설계와 점진적 확장

근거: [css/style.css](css/style.css#L367)의 기본 `.about-grid`, `.skills-grid`, `.lab-grid`, `.contact-grid`와 768px·1024px 규칙, [index.html](index.html#L5)의 viewport입니다. 기본 CSS에서 본문을 단일 열로 읽게 하고 모바일 메뉴를 제공합니다. 제목은 `clamp()`로 조절하고 이미지·입력은 화면 너비를 사용합니다. 작은 화면의 읽기 순서와 조작 공간을 먼저 확보한 뒤 넓은 화면의 다열 배치를 추가하면, 데스크톱 구성을 좁은 화면에 억지로 축소하는 문제를 줄일 수 있습니다.

768px 이상에서는 Hero·About·Skills·Contact를 두 열, Lab을 세 열로 확장하고 데스크톱 메뉴를 표시합니다. 1024px 이상에서는 비율·간격·제목 크기를 더 조정합니다. 기본 여백 22px → 36px → 56px도 같은 단계입니다. 추가 실험 기록과 업무 예시도 기본은 세로, 768px부터 비교 가능한 열로 확장합니다. `max-width:767px` 규칙은 작은 화면의 헤더 글자·버튼 간격에 대한 국소 보정이며, 주요 배치가 기본 모바일 + min-width 확장이라는 원칙을 바꾸지는 않습니다. 이는 가독성과 유지보수를 위한 선택이지 작은 화면에 이미지 파일을 자동으로 덜 내려받게 하는 기능은 아닙니다.

검증의 최신 실행 결과와 이력 비교·남은 한계는 [최종 문서 보완 검증](docs/final-evaluation-review.md)에 텍스트로 기록합니다. 스크린샷이나 PDF를 읽지 않아도 위 표와 각 설명에서 핵심 근거를 확인할 수 있습니다.

## 폴더 구조

```text
atelier-futura/
├─ index.html                 # 운영 홈페이지
├─ css/
│  ├─ style.css               # 디자인·반응형·상태별 스타일
│  └─ preview.css             # 모바일 미리보기 화면
├─ js/
│  ├─ config.js               # GitHub 계정·표시 수·테마 저장 키·요청 제한 시간
│  ├─ core.js                 # 검증·초안·API 데이터 처리
│  └─ main.js                 # 이벤트·상태 관리·DOM 갱신
├─ preview-mobile.html        # 390px iframe 미리보기
├─ design-preview/            # 기존 A·B·C 비교 페이지와 원본 이미지
├─ qa/                        # 별도 브라우저 검증 페이지·모의 환경
├─ tests/core.test.cjs        # 핵심 로직 자동 테스트
├─ docs/                      # 단계별 검증 기록·체크리스트·스크린샷
├─ .github/workflows/pages.yml
├─ .gitignore
└─ README.md
```

이전 이미지 실험 후보는 로컬에 보존하며 `.gitignore`로 업로드에서 제외합니다. GitHub에는 필요한 이미지와 별도로 추가된 색상 비교 자료가 있습니다.

## 로컬 실행 및 수정

1. 저장소를 내려받습니다.

   ```bash
   git clone https://github.com/heayounhwang/atelier-futura.git
   cd atelier-futura
   ```

2. VS Code에서 폴더를 열고 Live Server로 **루트 `index.html`**을 실행합니다. 빌드나 패키지 설치는 필요 없습니다. GitHub 저장소 목록을 가져오려면 인터넷 연결이 필요합니다.
3. `preview-mobile.html`에서 좁은 화면 구성을 확인할 수 있습니다. 390px iframe은 실제 모바일 기기 에뮬레이터는 아닙니다.

| 바꿀 내용 | 파일 |
| --- | --- |
| 소개 문구·섹션·실제 프로필 정보 | `index.html` |
| 색상·간격·글자·반응형 배치 | `css/style.css`의 `:root` 및 미디어 쿼리 |
| GitHub 사용자명·표시 수·요청 제한 시간·Formspree 주소 | `js/config.js` |
| 이벤트와 화면 동작 | `js/main.js` |
| 입력 검증·API 데이터 규칙 | `js/core.js` |

GitHub 사용자명은 확인된 `heayounhwang`이며 공개 저장소를 최대 6개 표시합니다. 요청 시간 제한은 12초입니다. 토큰이나 API 키를 프론트엔드에 넣지 않습니다.

```text
https://api.github.com/users/{사용자명}/repos?sort=updated&per_page=100
```

## 테스트 및 평가 증빙

이전 문서 보완 시점에는 JavaScript 문법 검사 5개, 핵심 로직 11개, 프로젝트 내부 브라우저 시나리오 10개를 재실행해 통과했습니다. 15개 항목의 설명·코드 인용과 Markdown 내 로컬 링크·증빙 경로 60개도 대조했습니다. 네이토 사전평가는 실행하지 않았습니다. 세부 검증과 남은 한계는 위 「기술 선택 이유 및 설계 의도」 마지막의 최종 검증 문서에 정리했습니다.

고객별 업무 탭과 예정 실험 기록의 최신 변경·확인 범위는 [콘텐츠 보완 검증 기록](docs/content-update-review.md)을 참고하세요.

### 핵심 로직 자동 테스트

Node.js가 설치된 환경에서 실행합니다. 추가 패키지는 필요 없습니다.

```bash
node --test tests/core.test.cjs
```

보너스 보완 후 최신 실행에서 **19개 통과**입니다. 필수값·이메일·길이 제한, 미발송 초안, API 정상·빈 목록·403/429/404/500·네트워크 오류·잘못된 응답·취소 신호와 위험 URL을 확인했습니다.

### 브라우저 검사

[기능 검증 페이지](https://heayounhwang.github.io/atelier-futura/qa/)에서 **검증 시작**을 누르면 실제 홈페이지 코드를 독립된 iframe에 불러와 검사합니다. 보너스 보완 후 최신 실행에서 **17개 통과**입니다. 기존 10개에 언어 필터·시스템 테마 우선순위·타이핑·문의 전송 모의 검사 7개를 추가했습니다.

- 정상·로딩·빈 목록·서버 및 네트워크 오류 화면
- 403 오류 → 재시도 → 정상 복구, 429 요청 제한 안내
- 외부 문자열의 안전한 표시
- 저장소 접근 차단, 모션 감소의 JS 분기, Observer 미지원 상황

`qa/`의 모의 응답은 운영 홈페이지에서 사용하지 않습니다. 실제 GitHub 장애를 만들거나 문의를 전송하지 않습니다. 테스트 파일을 변경하면 `qa/index.html`의 runner.js 버전과 `qa/runner.js`의 mocks.js 버전을 함께 조정해 이전 캐시와 섞이지 않도록 합니다.

실제 브라우저에서는 다크 모드와 새로고침 후 유지, 모바일 메뉴·Escape, 상단 이동, 폼 오류·초안·복사, 실제 공개 저장소 렌더링을 확인했습니다. 320·390·768·1024·1440px에서 가로 넘침을 검사했습니다.

모의 환경 통과는 실제 OS 설정·휴대전화 테스트를 대신하지 않습니다. 시간초과 안내는 모의 `AbortError` 분기 검사이며 실제 12초 대기 시간 실측은 아닙니다. 공식 평가 점수나 모든 기기에서의 동작을 보장하는 결과도 아닙니다.

- [HTML·CSS 1단계 검토](docs/stage-1-review.md)
- [JavaScript 2단계 검토](docs/stage-2-review.md)
- [추가 브라우저 검증 및 수정 기록](docs/stage-3-review.md)
- [브라우저 검사 결과 원문](docs/browser-check-results.txt)
- [코디세이 요구사항 체크리스트](docs/mission-checklist.md)

### 화면 스크린샷

#### 최신 모바일 화면

현재 공개 사이트를 **390 × 844px 브라우저 뷰포트**에서 세로로 촬영했습니다. 저장된 JPG 파일은 촬영 도구의 출력 기준 **375 × 811px**입니다. 왼쪽은 첫 화면, 오른쪽은 SOLUTIONS에서 ‘쇼핑몰 운영자’를 선택한 상태입니다. 실제 휴대전화 촬영이 아닌 브라우저의 모바일 너비 검증 화면입니다. 홈페이지 디자인·기능 변경 없이 증빙 이미지만 추가했습니다.

| 모바일 첫 화면 | 모바일 고객별 업무 안내 |
| --- | --- |
| ![390px 모바일 너비에서 촬영한 ATELIER FUTURA 첫 화면](docs/screenshots/final-mobile-home.jpg) | ![390px 모바일 너비에서 쇼핑몰 운영자 탭을 선택한 업무 안내](docs/screenshots/final-mobile-solutions.jpg) |

#### 기존 데스크톱·다크 모드 증빙

보너스 추가 후 모바일 언어 필터 화면입니다. Python 선택 시 실제 공개 저장소 5개 중 2개를 표시한 상태를 촬영했습니다.

![모바일 Python 프로젝트 필터](docs/screenshots/bonus-project-filter-mobile.jpg)

| 라이트 데스크톱 | 다크 데스크톱 |
| --- | --- |
| ![라이트 데스크톱](docs/screenshots/stage-2-light-desktop.jpg) | ![다크 데스크톱](docs/screenshots/stage-2-dark-desktop.jpg) |

[라이트 모바일](docs/screenshots/stage-2-light-mobile.jpg) · [다크 모바일 프로젝트](docs/screenshots/stage-2-dark-mobile-projects.jpg) · [브라우저 검사 10개 통과 화면](docs/screenshots/stage-3-browser-checks.jpg)

## GitHub Pages 배포

배포 주소: **https://heayounhwang.github.io/atelier-futura/**

저장소의 Pages Source는 **GitHub Actions**를 사용합니다. `main`에 push하면 `.github/workflows/pages.yml`이 JavaScript 문법과 핵심 자동 테스트를 실행한 뒤 정적 파일을 배포합니다. 같은 워크플로를 수동으로 실행할 수도 있습니다. 루트 주소는 운영 홈페이지이며, 기존 비교 페이지는 `design-preview/`에 남아 있습니다.

배포 이력과 결과는 [Actions](https://github.com/heayounhwang/atelier-futura/actions)에서 확인할 수 있습니다.

## 남은 작업과 향후 확장

### 실제 자료·환경 확인이 필요한 항목

- 공개 이름·프로필 사진·문의 이메일 확정 및 반영
- 독립 설치 Chrome, 실제 휴대전화·태블릿에서 최종 확인
- OS 모션 감소 및 실제 저장 정책 제한 환경에서 추가 확인
- 실제 Gmail 수신·스팸 분류, 운영에 맞는 개인정보 안내 확인

### 장기 운영 방향

- 실제 AI 실험과 전문가의 수정·실패·발견을 축적하는 THE LAB 콘텐츠
- 공개 실험 글과 비공개 원본 연구 데이터를 구분하는 기록 체계
- 실제로 확보된 교육 프로그램, 자문과 업무 개선 사례 추가
- 개설한 블로그·유튜브·인스타그램 등 채널의 실제 주소 연결
- 향후 콘텐츠 검색·분류 및 운영 자동화

현재 회원가입, 결제, 실제 쇼핑몰, 실시간 AI 서비스, 대규모 데이터베이스나 복잡한 백엔드는 구현 범위에 포함하지 않습니다. 연구 데이터 저장 시스템, SNS 자동 발행과 뉴스레터 자동 발송도 향후 별도 과제입니다.
