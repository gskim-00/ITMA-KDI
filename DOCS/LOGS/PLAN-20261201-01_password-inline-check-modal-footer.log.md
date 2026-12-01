# [PLAN-20261201-01] 작업 로그

- 계획 문서: `DOCS/ACTIVE/PLAN-20261201-01_password-inline-check-modal-footer.md` (완료 후 `DOCS/COMPLETE/`)

| 일시 | 구분 | 내용 | 관련 파일 |
|------|------|------|----------|
| 2026-12-01 15:55 | 시작 | 요청 2건 접수(비밀번호 정책 위반 시 화면 이탈, 사용자 정보 수정 창 버튼 없음). 원인: 서버 전용 정책 검사·신규 계정 등록 오류 시 관리자 첫 화면으로 이동 / 스크롤 창 안 `<form>` 래핑으로 하단 버튼이 창 밖으로 밀림(1.4.0 내용 추가 영향). 계획 작성, 상태 진행중 | `DOCS/ACTIVE/PLAN-20261201-01_password-inline-check-modal-footer.md` |
| 2026-12-01 16:00 | 수정 | 정책 값 정리 함수 `normalize_password_policy`, context processor에 `password_policy` 주입, 정책 저장 응답에 규칙 포함 | `utils/helpers.py`, `utils/__init__.py`, `app.py`, `blueprints/admin.py` |
| 2026-12-01 16:00 | 수정 | `static/js/password-policy.js`(신규): 정책 검사·입력란 경고(`is-invalid`·사유), 안내 문구가 붙은 비밀번호 칸의 폼 전송 차단. base.html·강제 변경·초기 설정 화면에서 로드 | `static/js/password-policy.js`, `templates/base.html`, `templates/force_change_password.html`, `templates/password_setup.html` |
| 2026-12-01 16:00 | 결정 | 사용자 정보 수정 창은 비동기 저장이라 `data-password-policy="manual"`로 자동 연결에서 제외하고 저장 함수에서 검사. 기존 '강도 약함' 검사(정책과 다른 규칙)는 정책 검사로 교체 | `templates/admin.html`, `static/js/user-manager.js` |
| 2026-12-01 16:00 | 수정 | 신규 계정 등록 정책·허용 IP 오류 시 `#add-user`로 복귀 | `blueprints/admin.py` |
| 2026-12-01 16:00 | 수정 | 스크롤 창 안 `<form>` 레이아웃 보정(본문 스크롤·버튼 고정) — 모든 화면 공통 `common.css`에 추가 | `static/css/common.css` |
| 2026-12-01 16:00 | 이슈 | 편집 스크립트 파일에서 빈 줄의 공백이 사라져 admin.py 일치 실패(파일 변경 없음) → Edit 도구로 해당 부분 수정 | `blueprints/admin.py` |
| 2026-12-01 16:00 | 검증 | Python AST·`node --check` 통과. 브라우저 검사 단위 확인 8/8, 서버 확인 6/6 PASS(쓰기 롤백, 잔존 0건) | |
| 2026-12-01 16:00 | 수정 | `?v=20261201b`, VERSION 1.4.1, CHANGELOG [1.4.1]. 웹 컨테이너 재시작, `/login` 200 | `VERSION`, `CHANGELOG.md`, `templates/base.html`, `templates/admin.html` |
| 2026-12-01 16:00 | 완료 | COMPLETE로 이동, v1.4.1 (화면 확인은 사용자 대기) | `DOCS/COMPLETE/PLAN-20261201-01_password-inline-check-modal-footer.md` |
