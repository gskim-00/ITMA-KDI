# [PLAN-20261204-02] 작업 로그

- 계획 문서: `DOCS/ACTIVE/PLAN-20261204-02_asset-list-layout.md` (완료 후 `DOCS/COMPLETE/`)

| 일시 | 구분 | 내용 | 관련 파일 |
|------|------|------|----------|
| 2026-12-04 12:32 | 시작 | 사용자 화면 피드백 4건 접수(제목 삭제·보기 버튼 아이콘화, 사업장 카드 맨 위, 툴바 아이콘·묶음, 조회/수정 모드·관리 열 맨 끝). 현재 코드 확인 후 계획 작성, 상태 계획. 코드 변경 없음 | `DOCS/ACTIVE/PLAN-20261204-02_asset-list-layout.md` |
| 2026-12-04 12:32 | 결정 | AGENTS.md UI 작업 원칙에 따라 ui-ux-pro-max 스킬 적용 — `--domain ux` 검색: Chip Collection Reflow·Compact Label Overflow·Active State·Deep Linking·Cancellable State Transitions·Table Handling·Touch Target Size/Spacing 일치, 아이콘 버튼·툴바 검색은 첫 결과가 무관해 좁혀 재검색(`icons`·`ux`)으로 ARIA Labels 확인. 스택은 기존 Bootstrap 5 유지(스킬의 다른 프레임워크·디자인 시스템 권장 미적용) | `.claude/skills/ui-ux-pro-max/` |
| 2026-12-04 12:39 | 검증 | 현행 목록 템플릿·핸들러·스타일과 자산 폼 권한 경로를 대조했다. 조회 모드의 선택 다운로드·기본 장비 정보 접근, 카테고리 혼합 선택 시 집계, 기존 컬럼 순서 저장과 이동 범위, 공유 CSS 참조 4곳을 확인했다. | `templates/ITMA/`, `static/js/itma-handler.js`, `static/js/itma-asset-form.js`, `static/css/itma.css`, `blueprints/ITMA.py` |
| 2026-12-04 12:39 | 결정 | 계획 기본값을 기준으로 기존 조회 경로 유지, 계정별 모드 우선순위, 카드 반응형·포커스, 컬럼 설정 호환, 혼합 권한 검증 항목을 추가했다. UI/UX 스킬의 포커스·대상 크기·반응형 기준을 기존 Bootstrap 구성에 적용했다. 계획 상태와 9절 사용자 결정 항목을 유지했다. | `DOCS/ACTIVE/PLAN-20261204-02_asset-list-layout.md` |
| 2026-12-04 12:43 | 시작 | 사용자 승인("문서 실행, 에이전트를 추가해 겹치지 않게 분할"). 9절 확인 사항 모두 기본값 확정. 상태 진행중 | `DOCS/ACTIVE/PLAN-20261204-02_asset-list-layout.md` |
| 2026-12-04 12:43 | 결정 | 파일 단위 분담: 에이전트 A(index.html·itma_page.html·itma.css), 에이전트 B(itma-handler.js), 메인(문서·버전·기타 템플릿 ?v=·통합 검증). DOM id·클래스·data 속성 규약을 계획 12절에 정의 | `DOCS/ACTIVE/PLAN-20261204-02_asset-list-layout.md` |
| 2026-12-04 12:43 | 결정 | 사업장 '+N개 더보기' 버튼을 그리드 마지막 칸이 아닌 그리드 아래에 배치 — 탭 목록(role=tablist) 안에 일반 버튼을 둘 수 없어서(ARIA 구조). 툴팁은 data-bs-toggle 대신 data-itma-tooltip(드롭다운 충돌 방지), 일괄 버튼은 disabled 대신 aria-disabled(비활성 사유 키보드 확인) | |
| 2026-12-04 12:44 | 시작 | 에이전트 A(구조·스타일)·B(동작) 병렬 착수 — 12절 파일 소유·DOM 규약 전달, 커밋·재시작·문서 수정 금지 지시 | |
| 2026-12-04 12:50 | 수정 | [에이전트 A 완료] index.html: 시각 제목·버튼 제거(visually-hidden h1 추가), 상세 모달에 #itmaDetailReadonlyNotice·#itmaDetailBaseInfoLink. itma_page.html: #itmaSiteSection(카드 영역, 목록 카드 위)·#itmaPageCard·툴바 6묶음(모드·보기·편집·파일·필터·컬럼, 기존 id 유지, 아이콘 버튼 aria-label·title·data-itma-tooltip). itma.css: v1.5.0 구역(사업장 카드 normal/compact·더보기, 툴바·아이콘 버튼·aria-disabled·배지·반응형, 조회 모드 편집 도구 숨김, 수정 모드 강조, 관리 열 sticky). Jinja 파싱 ok, BOM 없음 | `templates/ITMA/index.html`, `templates/ITMA/sections/itma_page.html`, `static/css/itma.css` |
| 2026-12-04 12:50 | 결정 | A 추가 사항: '자산 추가' btn-primary, 대시보드 드롭다운 왼쪽 정렬, 페이지당 행 수 라벨, 페이지네이션 줄바꿈. **기존 마크업 오류 수정**: itma-page 카드의 닫는 </div> 누락(모달이 카드 안에 있었음). 예전 .itma-site-tab CSS는 JS 전환 확인 후 정리 | |
| 2026-12-04 12:50 | 결정 | A가 보고한 JS 충돌 지점(필터·모두 선택 버튼 innerHTML 덮어쓰기, syncPermissionUI disabled, 배지 보존, Tooltip·Dropdown 공존)을 에이전트 B에 전달 | |
| 2026-12-04 12:56 | 수정 | [에이전트 B 완료] itma-handler.js(+651/−81): 사업장 카드(renderSiteTabs 재작성·밀도·roving 키보드·두 줄 기준 +N 더보기·리사이즈 재계산·펼침 저장), 조회/수정 모드(주소→저장값→조회, 권한 없으면 조회 고정·안내, replaceState, live 안내), 툴팁 초기화·정리, 일괄 버튼 aria-disabled·편집 가능 선택 배지·확인창 대상 일치(삭제 후 삭제 id만 선택 해제), 관리 열 맨 끝 고정(번호 앞·관리 뒤 경계, 저장 순서 보존)·아이콘화, 상세 모달 읽기 전용(applyAssetDetailEditability)·기본 정보 링크, 변경이력 복원은 수정 모드+권한. A의 충돌 지점 1~9 반영 | `static/js/itma-handler.js` |
| 2026-12-04 12:56 | 검증 | 통합 점검: 규약 id 17개 템플릿 모두 존재, JS가 찾는 id 중 템플릿에 없는 8개는 변경 전부터 없던 것(기존 코드, 옵셔널 체이닝) 확인. `node --check` 통과, Jinja 5종 파싱 통과, BOM 없음 | |
| 2026-12-04 12:56 | 수정 | 메인: 미사용 `.itma-site-tab*` CSS 6개 규칙 삭제(JS·템플릿 참조 0 확인). 이전 관리 열 규칙은 새 규칙이 같은 우선순위로 뒤에 있어 유지. `?v=20261204a`(itma.css 4곳, itma-handler.js), 웹 컨테이너 재시작·`/login` 200 | `static/css/itma.css`, `templates/ITMA/*.html` |
| 2026-12-04 12:56 | 이슈 | 브라우저 화면 확인 시 Chrome 인증서 경고(내부 인증서)로 진입 불가 → 사용자 확인 요청, 화면 검증 전 커밋 보류 | |
| 2026-12-04 13:12 | 검증 | 사용자 승인으로 Chrome(Claude 탭)에서 화면 확인 — 인증서 경고는 확장 프로그램이 조작할 수 없어 사용자가 직접 통과·로그인. 데이터 변경 없음(저장·삭제·업로드 미사용) | |
| 2026-12-04 13:12 | 이슈 | 관리 열 sticky 칸의 테두리 영역(1px)으로 아래를 지나가는 칸 내용이 비침 — border-collapse 표에서 background-clip: padding-box 때문 | `static/css/itma.css` |
| 2026-12-04 13:12 | 수정 | 관리 열 sticky 칸 background-clip: border-box + 테두리는 inset box-shadow로 표시 → 비침 없음 확인 | `static/css/itma.css` |
| 2026-12-04 13:12 | 검증 | 조회 모드: 제목 없음·사업장 카드 맨 위·편집 도구 숨김·관리 열 맨 끝 sticky 56px·눈 아이콘·상세 모달 읽기 전용(입력 0/7 편집 가능, 안내·기본 정보 링크 표시, 추가 버튼 숨김). 수정 모드: 카드 위쪽 강조선·편집 도구 표시·관리 열 96px 상세+수정 아이콘·live "수정 모드"·계정별 저장(itma_list_mode_v1)·하드웨어 자산 상세 모달 저장 버튼 표시·입력 편집 가능. 일괄 수정 포커스 시 "항목을 먼저 선택하세요". 변경이력 복원: 조회 0개·"수정 모드에서 복원" / 수정 46개. 반복 후 남은 툴팁 0 | |
| 2026-12-04 13:12 | 검증 | 사업장 카드: 클릭 필터(부산 1건)·aria-selected·표 aria-labelledby, 키보드 ←→·Home·End·선택 후 포커스 유지·Tab 정지점 1개. 탭 내부 fetch 가로채기(DB 변경 없음)로 사업장 8·16개 compact·비율 숨김·긴 이름 줄바꿈, 44개에서 2줄+"+14개 더보기"→펼침 3줄 "접기"→다시 2줄·포커스 복귀, 숨겨질 줄의 사업장 선택 후 접기 시 펼침 유지 | |
| 2026-12-04 13:12 | 이슈 | 사용자가 펼친 상태에서 숨겨질 줄의 사업장을 선택하고 '접기'를 누르면 자동 재펼침되지만 이유 안내가 없었음 | `static/js/itma-handler.js` |
| 2026-12-04 13:12 | 수정 | toggleSiteCardsExpanded: 접기 후 강제 펼침이면 "선택된 사업장이 접히는 영역에 있어 펼친 상태를 유지합니다." 안내. `node --check` 통과 | `static/js/itma-handler.js` |
| 2026-12-04 13:12 | 검증 | 반응형(같은 탭 iframe 폭 1200/900/560/320): 페이지 가로 스크롤 없음, 표 밖 넘침 0, 툴바 1/1/3/4줄, 사업장 카드 6/5/2/2열, 아이콘 버튼 36×36, 모드 스위치 첫 줄, 관리 열 sticky. 콘솔 오류 0 | |
| 2026-12-04 13:12 | 이슈 | (기존 문제, 이번 변경과 무관) 소프트웨어·라이선스 자산 상세 모달은 전용 저장 버튼(btnItmaAssetSoftwareSave·btnItmaAssetLicenseSave)이 템플릿에 없어 저장 버튼이 표시되지 않음 — 변경 전 커밋에도 없음 확인. 별도 계획 필요 | `templates/ITMA/index.html`, `static/js/itma-handler.js` |
| 2026-12-04 13:13 | 수정 | VERSION 1.5.0, CHANGELOG [1.5.0], AGENTS.md 자산 목록 화면 구성·조회/수정 모드 설명(v1.0.6) | `VERSION`, `CHANGELOG.md`, `AGENTS.md` |
| 2026-12-04 13:13 | 완료 | COMPLETE로 이동, v1.5.0. 남은 과제: 권한별·혼합 권한 화면 확인, 소프트웨어·라이선스 저장 버튼(기존 문제) | `DOCS/COMPLETE/PLAN-20261204-02_asset-list-layout.md` |
