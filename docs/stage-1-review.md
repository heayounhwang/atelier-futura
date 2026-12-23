# HTML · CSS 1단계 검토

HOME, ABOUT, SKILLS, THE LAB, PROJECTS, SOLUTIONS, EDUCATION, CONTACT의 8개 section과 FOOTER를 구현했습니다. 확정 컬러와 기존 form-study.svg를 사용합니다. 원본은 보존하고 CSS grayscale 필터로 실버 톤을 맞췄습니다.

GitHub의 색상 비교 커밋 59de03c, 2b91436을 fast-forward로 동기화했습니다. 기존 비교 페이지, 원본 이미지, 로컬 이미지 후보, 미추적 design-preview/README.md는 보존했습니다. Think Lab과 다른 프로젝트는 수정하지 않았습니다.

## 실행한 검증

| 항목 | 결과 |
| --- | --- |
| 필수 섹션, h1 1개, ID 중복 검사 | 통과 |
| 앵커 대상, label/id, 이미지 alt, 로컬 리소스 경로 | 통과 |
| 루트 페이지 script·인라인 style 없음 | 통과 |
| 실제 브라우저 1440 × 1000 | 제목·조형물 좌우 배치, 이미지 로딩, 배경 #F7F7F4 확인 |
| 실제 브라우저 390 × 844 | 단일 열 배치, 메뉴 표시, 폼 비활성화 확인 |
| 320 / 768 / 1024px | 문서 너비와 화면 너비 비교, 가로 넘침 없음 |
| 모바일 메뉴 | HTML details 열기·닫기 확인, 링크 8개 |
| 브라우저 오류 로그 | 확인 시 오류 없음 |
| GitHub Pages 배포 | 커밋 2332975의 실행 51350570422 성공 |

증빙: [데스크톱](screenshots/stage-1-desktop.jpg), [모바일](screenshots/stage-1-mobile.jpg).

브라우저 뷰포트로 확인했으며 실제 휴대전화·태블릿 하드웨어 테스트는 하지 않았습니다. iframe 모바일 미리보기는 기기 에뮬레이터가 아닙니다.

## 현재 기능 상태

- 작동: 앵커, CSS 부드러운 스크롤, 기본 HTML 모바일 메뉴, hover/focus, 모션 감소 대응, GitHub 외부 링크, 푸터 상단 이동 앵커.
- 준비만 함: 다크 모드 CSS 변수. 전환과 localStorage는 없음.
- 승인 후 구현: JavaScript 메뉴, 스크롤 이벤트·상단 버튼, Intersection Observer, GitHub API와 상태별 렌더링, 폼 검증과 결과 안내.
- 문의: 전송·저장을 하지 않으며 disabled fieldset으로 차단. 필수 항목과 문의 유형 확장 영역만 구성.
- 프로필: 사진 자료가 없어 명시적 임시 영역 사용. 연락처와 미개설 SNS 주소는 만들지 않음.

## 수정·학습 안내

index.html은 콘텐츠의 의미와 순서를, css/style.css는 색상·글자·여백을 정합니다. CSS는 직접 수정하기 쉽게 줄바꿈했습니다. 색상과 간격은 맨 위 :root에서 바꿉니다. Flexbox는 메뉴와 나란한 항목, Grid는 섹션의 열 배치를 담당합니다. 기본 CSS는 모바일, 768px 이상은 태블릿, 1024px 이상은 데스크톱 규칙입니다.

승인 후 JavaScript로 사용자의 클릭·입력에 따른 상태 변경과 화면 갱신을 연결합니다. 미구현 기능을 이번 단계의 테스트 통과로 계산하지 않습니다.
