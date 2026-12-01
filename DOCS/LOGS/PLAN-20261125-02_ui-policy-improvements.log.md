# [PLAN-20261125-02] 작업 로그

- 계획 문서: `DOCS/ACTIVE/PLAN-20261125-02_ui-policy-improvements.md` (완료 후 `DOCS/COMPLETE/`)

| 일시 | 구분 | 내용 | 관련 파일 |
|------|------|------|----------|
| 2026-11-25 16:46 | 시작 | 요청 9건 접수(엑셀 수정 일시·수정자 제외, 비밀번호 정책 안내, 사용자 권한 변경, 자산번호 ITMA-0000, IP·MAC 형식, '목록' 버튼, 대시보드 ??, '관리자 설정' 이름, 관리자 메뉴 접기). 항목별 현재 코드 분석 후 계획 문서 작성, 상태 계획. 착수 전 확인 5건 대기, 코드 변경 없음 | `DOCS/ACTIVE/PLAN-20261125-02_ui-policy-improvements.md` |
| 2026-11-25 16:46 | 결정 | 요청 9건을 한 계획·한 버전(1.4.0 예정)으로 묶음 — 사용자 요청 단위 관리, 항목별 체크로 구분 | |
| 2026-12-01 15:30 | 결정 | 사용자 수정 요청 반영: 2-4 자산번호를 내부 자산 코드(ITMA-0000)와 통일·등록 시 자동 입력으로 확정(기존 자산 보정 마이그레이션 추가, DB 조회: asset_id 빈칸 5건·다른 값 1건), 2-7 모든 분포의 빈 값을 '미지정'으로 명확화, 2-8 요청 삭제. 확인 사항 1을 기존 다른 자산번호 처리로 교체. 코드 변경 없음 | `DOCS/ACTIVE/PLAN-20261125-02_ui-policy-improvements.md` |
| 2026-12-01 15:35 | 시작 | 사용자 승인("바로 작업"). 확인 사항 1~4 계획 기본값으로 확정, 5 비밀번호 초기화 기본값 123456 유지. 상태 진행중 | `DOCS/ACTIVE/PLAN-20261125-02_ui-policy-improvements.md` |
| 2026-12-01 15:46 | 수정 | [2-7] 대시보드 빈 값 '미지정'(`normalize` 기본값, 사업장 개별 치환 제거) | `blueprints/ITMA.py` |
| 2026-12-01 15:46 | 수정 | [2-1] 엑셀 기본 형식 24개(수정 일시·수정자 제외), 이전 파일 두 컬럼 무시, 안내창 목록·문구 | `blueprints/ITMA.py`, `static/js/itma-handler.js`, `templates/ITMA/sections/itma_page.html` |
| 2026-12-01 15:46 | 수정 | [2-2] `describe_password_policy`, context processor `password_policy_hint`, 템플릿 7종 안내, 정책 저장 응답·화면 즉시 갱신 | `utils/helpers.py`, `app.py`, `blueprints/admin.py`, `static/js/security-settings.js`, 템플릿 |
| 2026-12-01 15:46 | 수정 | [2-3] 사용자 수정 창 권한 선택, `update_user` 권한 변경·본인 강등/마지막 관리자 차단·감사 로그 | `blueprints/admin.py`, `templates/admin.html`, `templates/admin/sections/user_list.html`, `static/js/user-manager.js` |
| 2026-12-01 15:46 | 수정 | [2-4] DB 백업(`backups/backup_20261201_153835_before_asset_id_unify.sql`) 후 마이그레이션 실행: 6건 asset_id=asset_code, `JIN-0002`→`ITMA-0004` 변경 이력 기록, 불일치 0건. 저장·업로드·행 추가·이력 복원 경로 자동 부여, 단건/일괄 수정 차단, 추가 화면 미리보기·읽기 전용 | `migrations/2026-12-01_asset_id_unify.sql`, `blueprints/ITMA.py`, `static/js/itma-asset-form.js`, `templates/ITMA/asset_form.html` |
| 2026-12-01 15:46 | 결정 | [2-5] 저장된 IP·MAC 0건 확인 → 기존 값 정리 불필요, 모든 저장 경로에 형식 검사 적용 | |
| 2026-12-01 15:46 | 수정 | [2-5] IP·MAC 서버 검사(`_validate_network_fields`: 화면 저장·상세 저장·상세 필드), 업로드 MAC 정리·틀린 값 비움, 화면 입력 중 정리·저장 전 검사(추가/수정 화면, 상세정보 모달) | `blueprints/ITMA.py`, `static/js/itma-asset-form.js`, `static/js/itma-handler.js`, `templates/ITMA/asset_form.html`, `templates/ITMA/index.html` |
| 2026-12-01 15:46 | 수정 | [2-6] [취소][저장 후 목록] → [목록](저장 없이 이동, 변경 시 확인) | `templates/ITMA/asset_form.html`, `static/js/itma-asset-form.js` |
| 2026-12-01 15:46 | 수정 | [2-9] 사이드바 그룹 접기/펼치기·상태 기억·이동 시 펼침·키보드, 모바일은 항상 표시 | `static/js/admin.js`, `static/css/admin.css` |
| 2026-12-01 15:46 | 이슈 | 셸 heredoc에서 역슬래시(\\)가 하나로 줄어드는 현상 재확인 → 정규식이 들어간 편집은 스크립트 파일로 작성해 실행 | |
| 2026-12-01 15:46 | 검증 | Python AST 5종·`node --check` 5종 통과, BOM 없음. 컨테이너 내부 통합 테스트 28/28 PASS(쓰기 전부 롤백, 잔존 0건). 업로드 결과 문구의 '자산번호 중복' 문구 제거 | |
| 2026-12-01 15:46 | 수정 | `?v=20261201a`, VERSION 1.4.0, CHANGELOG [1.4.0], AGENTS.md 기능 맵. 웹 컨테이너 재시작, `/login` 200, asset_id 불일치 0건 | `VERSION`, `CHANGELOG.md`, `AGENTS.md`, `templates/admin.html`, `templates/ITMA/asset_form.html`, `templates/ITMA/index.html` |
| 2026-12-01 15:46 | 완료 | COMPLETE로 이동, v1.4.0 (화면 확인은 사용자 대기) | `DOCS/COMPLETE/PLAN-20261125-02_ui-policy-improvements.md` |
