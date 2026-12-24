# ATELIER FUTURA

## 현재 검증 현황

핵심 자동 테스트 11개와 [브라우저 예외 상태 검사](https://heayounhwang.github.io/atelier-futura/qa/) 10개를 통과했습니다. [추가 검증 결과와 남은 항목](docs/stage-3-review.md)을 확인하세요. `qa/`는 운영 홈페이지와 분리된 검증 페이지이며 실제 앱 코드를 모의 응답 환경에서 실행합니다. 파일을 수정하면 qa/index.html의 runner.js 버전과 qa/runner.js의 mocks.js 버전을 함께 올려 캐시 혼합을 방지하세요.

## 기능 구현 2단계 — JavaScript

브라우저 검증과 증빙은 [2단계 검토 기록](docs/stage-2-review.md), 평가 항목별 현황은 [미션 체크리스트](docs/mission-checklist.md)에 있습니다. GitHub Actions도 배포 전에 JavaScript 문법과 핵심 동작 테스트를 실행합니다.

디자인 승인 후 다크 모드와 localStorage, 모바일 메뉴, 스크롤 상단 버튼, 60px 네비게이션 스타일, 300px 상단 버튼 표시, threshold 0.2의 Intersection Observer, GitHub API, 문의 초안 검증을 연결했습니다. 아래 1단계 문서는 당시의 기록입니다.

- `js/config.js`: GitHub 계정, 표시 수, 요청 시간 제한, 테마 저장 키.
- `js/core.js`: 입력 검증·초안 생성·GitHub 데이터 검사. Node 테스트에서도 사용합니다.
- `js/main.js`: 이벤트 → 상태 변경 → DOM 화면 갱신.
- `tests/core.test.cjs`: 입력 오류, API 정상/빈 목록/403/429/404/500/네트워크/형식/취소 및 URL 검사. `node --test tests/core.test.cjs`로 실행하며 외부 패키지가 필요 없습니다.

GitHub 요청은 인증키 없이 `https://api.github.com/users/heayounhwang/repos`를 사용합니다. 실패 시 다른 기능은 유지되며 재시도 버튼과 GitHub 직접 링크를 제공합니다. 외부 문자열은 textContent로 표시하고 GitHub 이외의 저장소 링크를 거릅니다. innerHTML은 데이터 없이 목록을 비우는 데만 사용합니다.

문의 폼은 입력 검증 후 복사 가능한 초안만 만듭니다. 이메일 발송·서버 저장·폼 데이터 localStorage 저장은 하지 않습니다. 성공 안내에도 실제로 발송되지 않았다고 명시합니다. 테마만 localStorage에 저장합니다.

JavaScript가 없으면 기본 HTML 모바일 메뉴와 앵커, 본문은 유지됩니다. 폼은 비활성화되고 GitHub 직접 링크를 사용할 수 있습니다.

## 본격 구현 1단계 — HTML · CSS

실제 화면 검증과 현재 기능 범위는 [1단계 검토 기록](docs/stage-1-review.md)에 정리했습니다.

루트 `index.html`은 확정된 화이트 × 실버 × 라임 디자인의 전체 웹사이트입니다. 배경 `#F7F7F4`, 실버 `#C4C8CE`, 라임 `#CDF34B`, 차콜 `#202020`을 사용합니다. 메인은 기존 `form-study.svg`를 참조하며, 원본을 변경하지 않고 CSS 흑백 처리로 실버 톤을 맞춥니다.

- 전체 화면: https://heayounhwang.github.io/atelier-futura/
- 390px 모바일 미리보기: https://heayounhwang.github.io/atelier-futura/preview-mobile.html
- 기존 비교 페이지: https://heayounhwang.github.io/atelier-futura/design-preview/

HOME · ABOUT · SKILLS · THE LAB · PROJECTS · SOLUTIONS · EDUCATION · CONTACT · FOOTER를 구성했습니다. 모바일 기본 스타일에 768px 태블릿, 1024px 데스크톱 규칙을 더했습니다. `preview-mobile.html`은 실제 페이지를 390px iframe 안에 표시하며 기기 에뮬레이터는 아닙니다.

### 이번 단계에서 수정하는 파일

- `index.html`: 시맨틱 섹션, 콘텐츠, 접근성 레이블, 폼 뼈대.
- `css/style.css`: 색상 변수, Flexbox·Grid, 반응형 배치, hover·focus·모션 감소.
- `preview-mobile.html`, `css/preview.css`: 좁은 화면 검토용 미리보기.
- `.github/workflows/pages.yml`: 루트 CSS와 미리보기 페이지의 배포 경로 추가.

HTML은 콘텐츠의 의미와 순서를, CSS는 화면의 모양과 크기별 배치를 정합니다. 모바일 메뉴는 현재 HTML `details` 기본 동작으로 열 수 있습니다. JavaScript 메뉴로의 전환은 다음 단계입니다.

### 아직 구현하지 않은 기능

루트 사이트에는 JavaScript를 연결하지 않았습니다. 다크 모드용 변수만 준비했으며 전환·저장, 스크롤 이벤트, Intersection Observer, GitHub API, 폼 검증 및 결과 메시지는 승인 후 구현합니다. 문의 폼은 `fieldset disabled`로 입력·전송을 막았습니다. API 영역은 정적인 준비 상태이며 실제 프로젝트는 확인된 이 저장소만 소개합니다. 프로필은 임시 영역이고, 연락처와 미개설 SNS 링크는 만들지 않았습니다.

기존 `design-preview/`의 JavaScript와 시안은 비교 목적으로 보존했습니다. 아래는 초기 비교 페이지 설명입니다.

Fashion × AI × Business 개인 브랜드 웹사이트의 메인 화면 디자인 시안입니다. 순수 HTML, CSS, JavaScript로 제작했습니다.

## 디자인 비교

`design-preview/index.html`을 브라우저에서 열거나 VS Code Live Server로 실행합니다. 상단 A / B / C 버튼으로 전환합니다.

- A — High Fashion Editorial: 아이보리 배경과 사용자 제공 드레스 콘셉트 이미지.
- B — Experimental Art Gallery: 전시 포스터 구성과 SVG 조형 그래픽.
- C — Future Design Lab: 어두운 격자 배경과 구조 레이어 탐색.

직접 링크는 `design-preview/?view=a`, `?view=b`, `?view=c`입니다.

## GitHub Pages 배포

저장소 Settings → Pages → Build and deployment → Source를 **GitHub Actions**로 설정합니다. `main` 브랜치에 업로드하면 `.github/workflows/pages.yml`이 세 시안을 배포합니다. 루트 주소는 디자인 비교 화면으로 연결됩니다.

공개 주소: https://heayounhwang.github.io/atelier-futura/

- A: https://heayounhwang.github.io/atelier-futura/design-preview/?view=a
- B: https://heayounhwang.github.io/atelier-futura/design-preview/?view=b
- C: https://heayounhwang.github.io/atelier-futura/design-preview/?view=c

## 구조와 수정

- `design-preview/index.html`: 콘텐츠 구조.
- `design-preview/css/style.css`: 공통 및 B·C 디자인.
- `design-preview/css/editorial.css`: A 디자인.
- `design-preview/js/config.js`: 브랜드명과 시안 문구.
- `design-preview/js/main.js`: 시안 전환, 모바일 메뉴, 구조 레이어 탐색.
- `design-preview/images/fashion-ai-dress.png`: 사용자 제공 AI 콘셉트 이미지.
- `design-preview/images/form-study.svg`: 직접 제작한 조형 콘셉트 그래픽.

이전 이미지 실험 후보는 로컬에 보존하며 `.gitignore`로 업로드에서 제외합니다. 콘셉트 이미지는 실제 사용자 작품·프로필·연구 성과를 나타내지 않습니다.

## 검증 및 남은 작업

JavaScript 문법 검사와 로컬 정적 파일 경로 검사를 통과했습니다. Chrome에서 A의 새 이미지 반영을 확인했습니다. 모바일 메뉴, C 슬라이더 및 전체 반응형 화면의 브라우저 검증은 아직 완료하지 않았습니다.

현재는 디자인 비교용 프로토타입입니다. 전체 사이트의 GitHub API, 문의 폼, 테마 저장 등 코디세이 필수 기능은 이후 구현 단계입니다.
