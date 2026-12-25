# 코디세이 기능 체크리스트

최종 공식 평가 결과가 아닌 구현·검증 현황입니다. 실제 자료가 필요한 부분과 미검증 환경을 구분했습니다.

이번 15개 평가 항목별 설계 근거는 [README 대응표](../README.md#기술-선택-이유-및-설계-의도), 최신 재실행 결과·이력 비교·한계는 [최종 문서 보완 검증](final-evaluation-review.md)을 참고하세요. 네이토 사전평가를 실행한 결과가 아닙니다.

보너스 추가 이후 최신 검증은 [보너스 구현·검증](bonus-review.md)을 참고하세요. 핵심 검사 19개·브라우저 17개 통과이며 Formspree 주소 연결과 실제 접수는 확인했고 Gmail 수신은 별도 확인이 필요합니다. 아래 단계별 수치는 당시 기록입니다.

| 요구사항 | 상태 및 근거 |
| --- | --- |
| 순수 HTML·CSS·JS, 파일 분리, defer | 구현. 외부 프레임워크 없음 |
| header/nav/main/section/article/footer | 구현 |
| Hero·About·Skills·Projects·Contact | 구현 |
| 프로필 이미지 | 실제 사진 미제공으로 임시 영역. 실제 사진 교체 필요 |
| alt, label/id, 키보드 focus | 구현. 폼 오류 포커스·모바일 Escape 확인 |
| Flexbox·Grid·auto-fit/minmax, 반응형 | 구현. 320~1440px 가로 넘침 검사 |
| :root·다크 변수·data-theme | 구현. 테마 전환·새로고침 유지 확인 |
| 모바일 햄버거 | JS 상태와 HTML 기본 대체 동작 구현 |
| 부드러운 스크롤·상단 버튼·네비게이션 스타일 | 구현. 60px/300px 기준 |
| Intersection Observer | threshold 0.2 구현. 진입 클래스 확인 |
| 모션 감소 | CSS·JS 대응 구현. QA의 모의 matchMedia 조건에서 JS 분기 통과. OS 설정 변경·실기기 실측은 미완료 |
| 문의 필수값·이메일·필드 오류·제출 안내 | 브라우저 검증. 실제 발송 없이 초안 생성 |
| GitHub fetch·async/await·try/catch | 실제 저장소 5개 렌더링 확인 |
| 로딩·정상·빈 목록·오류·403/429·재시도 | 실제 API 정상 확인 + QA 브라우저 모의 오류/빈 목록/403 후 재시도 복구 확인. stage-3-review 참조 |
| 3개 이상 상태 흐름 | 테마·메뉴·API·폼·스크롤 |
| 요구된 JS 문법과 DOM 메서드 | const/let, 화살표, 템플릿, 구조분해, map/forEach, querySelector/All, textContent, innerHTML, classList add/remove/toggle, click/submit/scroll/input, preventDefault |
| 외부 데이터 안전 표시 | textContent 사용. innerHTML은 정적 빈 문자열만 사용. 링크는 https GitHub 호스트 검증 |
| GitHub Pages | 기존 저장소에 자동 배포 |
| README·검증·스크린샷 | README와 stage-1/2-review, screenshots에 저장 |
| 실제 연락처·SNS·연구/강의 성과 | 확인되지 않은 항목은 생성하지 않음 |
| Chrome 및 실제 기기 | Chromium 기반 내장 브라우저 검증. 독립 설치 Chrome·실제 모바일 최종 확인 필요 |

실행: `node --test tests/core.test.cjs` (추가 패키지 없음).

추가 브라우저 검증: `/qa/`에서 10개 시나리오 실행. localStorage 차단과 Observer 미지원 시 기본 기능 유지도 통과했습니다. [추가 검증 기록](stage-3-review.md).
