# ATELIER FUTURA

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
