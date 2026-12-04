# DOCS — 작업 문서 관리

모든 개발 작업은 **계획 → 실행(로그) → 완료** 순서로 이 폴더에 기록합니다. 상세 규칙은 루트 `AGENTS.md`의 "작업 문서화 규칙"을 따릅니다.

| 폴더 | 용도 |
|------|------|
| `ACTIVE/` | 작성됐지만 아직 끝나지 않은 계획 문서 (상태: 계획·진행중) |
| `COMPLETE/` | 실행이 끝난 계획 문서 (상태: 완료·취소) |
| `LOGS/` | 작업별 실행 로그 (계획 문서와 같은 ID) |
| `TEMPLATES/` | 계획·로그 양식 |

## 파일 이름
- 계획: `PLAN-YYYYMMDD-NN_slug.md` (예: `PLAN-20261104-01_docs-structure.md`)
- 로그: `PLAN-YYYYMMDD-NN_slug.log.md`
- `NN`은 같은 날 두 자리 순번, `slug`는 영문 소문자·하이픈

## 작업 목록
| ID | 제목 | 상태 | 버전 | 계획 문서 |
|----|------|------|------|----------|
| PLAN-20261104-01 | 작업 문서 관리 체계(DOCS) 도입 | 완료 | 1.0.1 | [COMPLETE/PLAN-20261104-01_docs-structure.md](COMPLETE/PLAN-20261104-01_docs-structure.md) |
| PLAN-20261106-01 | 테스트 데이터 정리 | 완료 | 1.0.2 | [COMPLETE/PLAN-20261106-01_test-data-cleanup.md](COMPLETE/PLAN-20261106-01_test-data-cleanup.md) |
| PLAN-20261106-02 | 이메일 SMTP 설정 초기화 | 완료 | 1.0.3 | [COMPLETE/PLAN-20261106-02_smtp-settings-reset.md](COMPLETE/PLAN-20261106-02_smtp-settings-reset.md) |
| PLAN-20261111-01 | 자산 엑셀 일괄등록 규칙 변경 (빈칸 허용, 중복 건수 구분) | 완료 | 1.0.4 | [COMPLETE/PLAN-20261111-01_asset-upload-rules.md](COMPLETE/PLAN-20261111-01_asset-upload-rules.md) |
| PLAN-20261112-01 | 엑셀 일괄등록 양식을 자산관리 화면 컬럼과 동일하게 변경 | 완료 | 1.1.0 | [COMPLETE/PLAN-20261112-01_upload-template-columns.md](COMPLETE/PLAN-20261112-01_upload-template-columns.md) |
| PLAN-20261112-02 | 화면 구성 개편·추가/수정 페이지·사업장 조회·버그 수정 | 완료 | 1.2.0 | [COMPLETE/PLAN-20261112-02_ui-restructure-and-fixes.md](COMPLETE/PLAN-20261112-02_ui-restructure-and-fixes.md) |
| PLAN-20261117-01 | 상단 메뉴 '자산 관리'·'관리화면' 드롭다운 전환 | 완료 | 1.2.0 | [COMPLETE/PLAN-20261117-01_navbar-dropdown.md](COMPLETE/PLAN-20261117-01_navbar-dropdown.md) |
| PLAN-20261124-01 | 자산 목록 스펙 폼 컬럼명을 항목명만 표시 | 완료 | 1.2.0 | [COMPLETE/PLAN-20261124-01_spec-column-label.md](COMPLETE/PLAN-20261124-01_spec-column-label.md) |
| PLAN-20261124-02 | 자산 추가/수정 화면에서 상세 스펙 폼 입력 | 완료 | 1.2.0 | [COMPLETE/PLAN-20261124-02_asset-form-spec-fields.md](COMPLETE/PLAN-20261124-02_asset-form-spec-fields.md) |
| PLAN-20261124-03 | 자산 추가/수정 화면 상세 스펙 폼 선택 | 완료 | 1.2.0 | [COMPLETE/PLAN-20261124-03_spec-form-select.md](COMPLETE/PLAN-20261124-03_spec-form-select.md) |
| PLAN-20261125-01 | 엑셀 다운로드 항목 선택(사용자 지정/기본)·스펙/사용자 정의 컬럼 정리·업로드 안내 | 완료 | 1.3.0 | [COMPLETE/PLAN-20261125-01_excel-visible-columns.md](COMPLETE/PLAN-20261125-01_excel-visible-columns.md) |
| PLAN-20261125-02 | 엑셀 자동 입력 컬럼 제외·비밀번호 정책 안내·사용자 권한 변경·자산번호 통일·입력 형식·화면 개선 | 완료 | 1.4.0 | [COMPLETE/PLAN-20261125-02_ui-policy-improvements.md](COMPLETE/PLAN-20261125-02_ui-policy-improvements.md) |
| PLAN-20261201-01 | 비밀번호 정책 위반 시 화면 유지·입력란 경고, 사용자 정보 수정 창 버튼 표시 | 완료 | 1.4.1 | [COMPLETE/PLAN-20261201-01_password-inline-check-modal-footer.md](COMPLETE/PLAN-20261201-01_password-inline-check-modal-footer.md) |
| PLAN-20261203-01 | WSL2 mirrored 네트워크 + Docker Engine으로 실제 접속 IP 인식 테스트 | 완료 | - | [COMPLETE/PLAN-20261203-01_wsl-mirrored-client-ip.md](COMPLETE/PLAN-20261203-01_wsl-mirrored-client-ip.md) |
| PLAN-20261204-01 | UI/UX 스킬(ui-ux-pro-max) 설치 및 AGENTS.md 적용 | 완료 | 1.4.2 | [COMPLETE/PLAN-20261204-01_uiux-skill.md](COMPLETE/PLAN-20261204-01_uiux-skill.md) |
| PLAN-20261204-02 | 자산 목록 화면 상단 재구성(사업장 카드·아이콘 툴바·조회/수정 모드·관리 열 이동) | 계획 | (1.5.0 예정) | [ACTIVE/PLAN-20261204-02_asset-list-layout.md](ACTIVE/PLAN-20261204-02_asset-list-layout.md) |
