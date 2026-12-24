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
| CONTACT | 문의 내용 검증, 초안 생성과 복사. 실제 발송 기능 없음 |
| FOOTER | GitHub, 상단 이동, 기존 시안 비교 링크와 SNS 연동 예정 안내 |

## 주요 기능

- **반응형 레이아웃:** 모바일 기본 스타일에 768px 태블릿, 1024px 데스크톱 규칙을 적용했습니다. Flexbox와 Grid를 사용합니다.
- **모바일 메뉴:** 열기·닫기, 링크 선택 후 닫기, Escape 키와 포커스 복귀를 지원합니다. JavaScript가 없을 때는 HTML `details`의 기본 동작을 사용합니다.
- **라이트·다크 모드:** `data-theme`과 CSS 변수로 전환하며 선택을 `localStorage`에 저장합니다. 저장 접근이 차단되어도 현재 페이지에서 전환할 수 있습니다.
- **스크롤 인터랙션:** 부드러운 앵커 이동, 60px 초과 시 헤더 스타일 변경, 300px 초과 시 상단 이동 버튼 표시를 지원합니다.
- **진입 애니메이션:** `IntersectionObserver`의 threshold 0.2로 제목과 카드를 관찰합니다. 모션 감소 설정과 Observer 미지원 상황을 고려했습니다.
- **GitHub API:** `fetch`, `async/await`, `try/catch`로 로딩·성공·빈 목록·오류를 처리합니다. 403·429 요청 제한, 재시도 버튼과 GitHub 직접 링크를 제공합니다.
- **문의 초안:** 이름·이메일·문의 내용의 필수값과 이메일 형식을 검사하고 필드 근처에 오류를 표시합니다. 유효한 입력은 복사 가능한 초안으로 만들며, 수정하면 다시 확인하도록 안내합니다.
- **접근성과 안전한 표시:** 시맨틱 HTML, 이미지 alt, 연결된 label/id, 키보드 포커스, 상태 안내를 사용합니다. 외부 API 문자열은 `textContent`로 표시하고 링크의 HTTPS·GitHub 호스트를 검사합니다. `innerHTML`은 외부 데이터를 넣지 않고 목록을 비우는 용도로만 사용합니다.

- **업무 유형 선택:** 고객 유형별 예시를 탭으로 선택합니다. 방향키·Home·End를 지원하며, JavaScript가 꺼지면 모든 예시를 표시합니다.
- **실험 기록:** HTML `details`로 예정 기록을 펼쳐 봅니다. 패턴은 실제 수정 전후·판단 이유·재가봉 결과를 담을 준비 영역이며 온라인 자동 수정 도구는 제공하지 않습니다. 실제 자료와 결과는 아직 등록되지 않았습니다.

테마·메뉴·API·폼·스크롤·업무 선택 각각에 **사용자 이벤트 → 상태 변경 → 화면 업데이트** 흐름을 구현했습니다.

### 문의 기능의 범위

현재 문의 폼은 **입력 검증과 초안 작성·복사**만 지원합니다. 이메일을 보내거나 서버에 저장하지 않으며, 성공 메시지에도 실제 발송되지 않았다고 표시합니다. 폼 입력은 애플리케이션에서 `localStorage`에 저장하지 않고, 테마 설정만 저장합니다. JavaScript가 꺼져 있으면 폼은 비활성화됩니다.

실제 수신 연락처와 발송 서비스는 아직 연결하지 않았습니다. 확인되지 않은 연락처·SNS 주소·고객 후기·강의나 연구 성과는 작성하지 않았습니다.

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
| GitHub 사용자명·표시 수·요청 제한 시간 | `js/config.js` |
| 이벤트와 화면 동작 | `js/main.js` |
| 입력 검증·API 데이터 규칙 | `js/core.js` |

GitHub 사용자명은 확인된 `heayounhwang`이며 공개 저장소를 최대 6개 표시합니다. 요청 시간 제한은 12초입니다. 토큰이나 API 키를 프론트엔드에 넣지 않습니다.

```text
https://api.github.com/users/{사용자명}/repos?sort=updated&per_page=100
```

## 테스트 및 평가 증빙

고객별 업무 탭과 예정 실험 기록의 최신 변경·확인 범위는 [콘텐츠 보완 검증 기록](docs/content-update-review.md)을 참고하세요.

### 핵심 로직 자동 테스트

Node.js가 설치된 환경에서 실행합니다. 추가 패키지는 필요 없습니다.

```bash
node --test tests/core.test.cjs
```

기존 검증 기록 기준 **11개 통과**입니다. 필수값·이메일·길이 제한, 미발송 초안, API 정상·빈 목록·403/429/404/500·네트워크 오류·잘못된 응답·취소 신호와 위험 URL을 확인했습니다.

### 브라우저 검사

[기능 검증 페이지](https://heayounhwang.github.io/atelier-futura/qa/)에서 **검증 시작**을 누르면 실제 홈페이지 코드를 독립된 iframe에 불러와 검사합니다. 기존 검증 기록 기준 **10개 통과**입니다.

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
- 문의 수신 경로 확정 후 실제 발송 기능과 개인정보 안내 검토

### 장기 운영 방향

- 실제 AI 실험과 전문가의 수정·실패·발견을 축적하는 THE LAB 콘텐츠
- 공개 실험 글과 비공개 원본 연구 데이터를 구분하는 기록 체계
- 실제로 확보된 교육 프로그램, 자문과 업무 개선 사례 추가
- 개설한 블로그·유튜브·인스타그램 등 채널의 실제 주소 연결
- 향후 콘텐츠 검색·분류 및 운영 자동화

현재 회원가입, 결제, 실제 쇼핑몰, 실시간 AI 서비스, 대규모 데이터베이스나 복잡한 백엔드는 구현 범위에 포함하지 않습니다. 연구 데이터 저장 시스템, SNS 자동 발행과 뉴스레터 자동 발송도 향후 별도 과제입니다.
