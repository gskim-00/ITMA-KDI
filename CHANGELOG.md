# CHANGELOG

ONE ITMA 변경 이력입니다. 버전 규칙과 작성 양식은 `AGENTS.md`의 "버전 관리 규칙"을 따릅니다.
최신 버전이 위에 오도록 작성합니다. 현재 버전은 `VERSION` 파일과 같아야 합니다.

## [Unreleased]
- (다음 변경 사항을 여기에 먼저 적고, 배포 시 버전 번호를 붙입니다)

## [1.5.0] - 2026-12-04 ([PLAN-20261204-02])
### 추가
- itma: 자산 목록 **조회/수정 모드** 스위치 — 조회(기본)는 편집 도구(자산 추가·모두 선택·일괄 수정·선택 삭제·업로드) 숨김, 상세정보 모달 읽기 전용(안내·'기본·장비 정보 보기' 링크), 변경이력 복원 숨김. 수정은 편집 권한이 있을 때만, 주소 `?mode=edit|view` → 계정별 저장값 → 조회 순 적용 (`static/js/itma-handler.js`, `templates/ITMA/sections/itma_page.html`)
- itma: 사업장 조회를 페이지 맨 위 **카드**로(아이콘·건수·비율·선택 체크) — 7개 이상 작은 카드, 13개 이상 실제 두 줄만 표시 + '+N개 더보기'(펼침 저장, 선택 카드가 가려지면 자동 펼침), 키보드 ←→·Home·End (`renderSiteTabs`, `static/css/itma.css`)
- itma: 일괄 수정·선택 삭제에 편집 가능한 선택 건수 배지, 대상·확인창을 편집 가능 자산으로 일치("수정 권한이 없는 N건 제외")
### 변경
- itma: 페이지 제목 "자산 관리" 삭제(화면 낭독기용 제목 유지), 대시보드·내구연한·변경이력을 아이콘 버튼으로 툴바 '보기' 묶음에 이동 (`templates/ITMA/index.html`)
- itma: 툴바를 아이콘 버튼 + 6묶음(모드·보기·편집·파일·필터·컬럼)으로 재구성 — 한국어 `aria-label`·툴팁(마우스·키보드), 36×36px, 비활성 버튼은 `aria-disabled`로 사유 안내, 좁은 화면 줄바꿈
- itma: 관리 열을 맨 오른쪽 고정(sticky)·아이콘화(조회: 상세정보 보기 / 수정: 상세정보·수정), 저장된 컬럼 순서 보존하며 관리 열만 맨 끝으로
- itma: 삭제 후 선택 해제는 삭제한 항목만(이전: 선택 전체 해제)
- `?v=`: `itma.css`·`itma-handler.js` 20261204a
### 수정
- itma: 목록 카드의 닫는 태그 누락으로 모달들이 카드 안에 있던 마크업 오류 (`templates/ITMA/sections/itma_page.html`)
### 삭제
- itma: 사업장 탭 스타일 `.itma-site-tab*` (`static/css/itma.css`)
### 검증
- `node --check`, Jinja 5종 파싱, 규약 id 대조(17/17)
- Chrome 화면 확인(데이터 변경 없음): 조회/수정 모드 전환·저장·안내, 상세 모달 읽기 전용/편집, 관리 열 sticky·아이콘, 사업장 카드 클릭·키보드·compact·'+N개 더보기'(탭 내부 가짜 데이터 8·16·44개), 툴팁·비활성 사유, 변경이력 복원 모드별, 폭 1200/900/560/320 가로 스크롤 없음, 콘솔 오류 0

## [1.4.2] - 2026-12-04 ([PLAN-20261204-01])
### 추가
- docs: UI/UX 가이드 스킬 `ui-ux-pro-max` 설치(프로젝트 범위, `npx skills add https://github.com/nextlevelbuilder/ui-ux-pro-max-skill --skill ui-ux-pro-max`, MIT 라이선스 파일 포함) — 설치 출처·해시 `skills-lock.json` (`.claude/skills/ui-ux-pro-max/`)
- docs: AGENTS.md "UI 작업 원칙" — 화면 작업 시 스킬 우선 적용, 우선순위(사용자 요청 > AGENTS.md > 기존 화면 규칙 > 스킬 권장), 기존 스택(Bootstrap 5·한국어 문구) 유지, 구조 표에 스킬 경로 추가 (`AGENTS.md`)
### 검증
- 설치 전 저장소 검토(외부 통신·시스템 명령 없음), 설치본과 검토본 내용 동일(줄바꿈 제외), 검색 도구 `scripts/search.py` 실행 정상, Claude Code 스킬 목록에 표시

## [1.4.1] - 2026-12-01 ([PLAN-20261201-01])
### 수정
- auth·admin: 비밀번호가 보안 정책에 맞지 않으면 작성 중인 화면을 벗어나던 문제 — 전송 전에 브라우저에서 같은 정책으로 검사해 화면을 유지하고 새 비밀번호 칸에 빨간 테두리·사유 표시(IP·MAC 오류 표시와 같은 방식). 신규 계정 등록, 사용자 정보 수정, 내 정보 변경, 프로필 비밀번호 변경, 강제 변경·초기 설정 화면 (`static/js/password-policy.js` 신규, `app.py`·`utils/helpers.py` `normalize_password_policy`, `templates/base.html`, `templates/force_change_password.html`, `templates/password_setup.html`, `static/js/user-manager.js`)
- admin: 신규 계정 등록 서버 검사 오류(비밀번호 정책·허용 IP) 시 관리자 첫 화면 대신 신규 계정 등록 화면으로 복귀 (`blueprints/admin.py` `add_user`)
- admin: 사용자 정보 수정 창에 [취소]·[저장] 버튼이 보이지 않던 문제 — 스크롤 창 안 `<form>` 레이아웃 보정으로 본문만 스크롤, 버튼 항상 표시 (`static/css/common.css`)
### 변경
- admin: 사용자 정보 수정의 비밀번호 '강도 약함' 자체 검사를 보안 정책 검사로 교체, 보안 설정 저장 시 검사 규칙 즉시 갱신 (`static/js/user-manager.js`, `static/js/security-settings.js`, `update_security_settings` 응답 `password_policy`)
- `?v=`: `password-policy.js`(신규)·`common.css`·`user-manager.js`·`security-settings.js` 20261201b
### 검증
- 브라우저 검사 단위 확인 8/8 PASS(길이·대문자·숫자·특수문자 거부, 통과, 빈 값 허용, 경고 해제, 정책 변경 반영 — Node, 가짜 DOM)
- 서버 확인 6/6 PASS(쓰기 롤백): 화면 정책 값·스크립트, 신규 계정 등록 오류 시 `#add-user` 복귀(정책·IP), 정책 저장 응답 규칙, 강제 변경 화면
- Python AST·`node --check` 통과

## [1.4.0] - 2026-12-01 ([PLAN-20261125-02])
### 추가
- admin: 사용자 현황 › 사용자 정보 수정에서 권한(사용자/매니저/관리자) 변경 — 본인 권한 낮추기·마지막 관리자 변경 차단, 다음 로그인부터 적용, 감사 로그에 이전 → 이후 기록 (`blueprints/admin.py` `update_user`, `templates/admin.html`, `templates/admin/sections/user_list.html`, `static/js/user-manager.js`)
- auth·admin: 비밀번호 입력란 아래 보안 정책 안내 — 신규 계정 등록(입력란·주의사항·일괄등록 팁), 사용자 정보 수정, 내 정보 변경, 프로필 비밀번호 변경, 강제 변경·초기 설정 화면. 정책 저장 시 관리자 화면 안내 즉시 갱신 (`utils/helpers.py` `describe_password_policy`, `app.py` context processor, `static/js/security-settings.js`, 템플릿 7종)
- itma: IP/Subnet `X.X.X.X/X`(각 자리 0~255, 서브넷 0~32)·Mac address 16진수 12자리 형식 — 입력 중 정리(MAC 하이픈 자동·대문자), 저장 시 검사(추가/수정 화면, 상세정보 모달, 서버 API 3종). 엑셀 업로드는 MAC 자동 정리, 형식이 틀린 IP·MAC은 비우고 건수 안내 (`blueprints/ITMA.py` `_validate_network_fields`, `static/js/itma-asset-form.js`, `static/js/itma-handler.js`)
- admin: 관리자 사이드바 그룹 접기/펼치기 — 처음에는 현재 메뉴 그룹만 펼침, 상태 기억, 드롭다운·주소 이동 시 해당 그룹 펼침, 키보드 동작 (`static/js/admin.js` `initializeSidebarGroups`, `static/css/admin.css`)
### 변경
- itma: **자산번호를 내부 자산 코드(ITMA-0000)와 통일, 등록 시 자동 부여** — 추가 화면은 다음 번호 미리보기·읽기 전용(저장 시 확정), 수정 화면 읽기 전용·중복 배지 제거, 엑셀 업로드는 행마다 자동 부여(입력값 무시·건수 안내), 단건/일괄 수정·이력 복원으로 자산번호 변경 불가 (`blueprints/ITMA.py` `save_asset_form`·`upload_assets`·`get_asset_form_options`, `static/js/itma-asset-form.js`, `templates/ITMA/asset_form.html`)
- itma: 엑셀 기본 형식 26개 → **24개**(수정 일시·수정자 제외, 기본 정보 15 / 장비 정보 6 / 장비 상세 3), 사용자 지정 다운로드에서도 두 컬럼 제외. 이전 26개 파일 업로드 시 두 컬럼은 안내 없이 무시 (`ITMA_UPLOAD_TEMPLATE_COLUMNS`, `_match_upload_extra_columns`)
- itma: 대시보드 집계에서 값이 빈 항목을 모든 분포(카테고리·제조사·보관 위치·사업장 등)에서 '미지정'으로 표시 (`_build_itma_dashboard_snapshot`)
- itma: 자산 추가/수정 화면 버튼 [취소][저장][저장 후 목록] → [저장][목록] — '목록'은 저장하지 않고 목록으로 이동(변경 내용이 있으면 확인)
- itma: 업로드 결과 문구에서 '자산번호 중복으로 미업로드' 제거(자동 부여로 발생하지 않음)
- `?v=`: `itma-asset-form.js`·`itma-handler.js`·`admin.js`·`admin.css`·`security-settings.js`·`user-manager.js` 20261201a
### DB
- 스키마 변경 없음. 데이터: 기존 자산의 `itma_assets.asset_id`를 `asset_code`로 통일 — `migrations/2026-12-01_asset_id_unify.sql`(2026-12-01 실행: 6건 갱신, 다른 값 1건 `JIN-0002` → `ITMA-0004`는 변경 이력에 기록) + `_ensure_itma_table()` 보정(재실행 안전). 실행 전 백업 `backups/backup_20261201_153835_before_asset_id_unify.sql`
### 검증
- 컨테이너 내부 통합 테스트 28/28 PASS(쓰기 전부 롤백, 잔존 0건): 대시보드 '미지정', 엑셀 24컬럼·사용자 지정 제외·이전 파일 업로드, 자산번호 자동 부여(추가·수정·업로드·단건 수정 차단), IP·MAC 거부/정리(화면 저장·상세 저장·상세 필드·업로드), 비밀번호 안내·정책 저장 응답, 권한 변경·잘못된 권한·본인 강등·마지막 관리자 차단
- Python AST 5종, `node --check` 5종 통과, BOM 없음

## [1.3.0] - 2026-11-25 ([PLAN-20261125-01])
### 추가
- itma: 엑셀 다운로드 안내창 — 다운로드 › 선택 항목/모든 항목 선택 후 안내창에서 **사용자 지정 항목**(자산 목록에 표시된 항목·순서 그대로, 관리 버튼 제외) 또는 **기본 항목**(기본 형식 26개) 선택, 들어갈 항목 목록 표시 (`static/js/itma-handler.js` `openExcelNotice`·`downloadAll`·`downloadSelected`, `templates/ITMA/sections/itma_page.html`, `static/css/itma.css`)
- itma: 엑셀 업로드 전 안내창 — 반영 규칙(기본 형식 + 현재 서버의 상세 스펙·사용자 정의 컬럼만, 삭제·알 수 없는 컬럼 무시) 안내 후 업로드 창 표시
- itma: 업로드 시 상세 스펙(자산 카테고리의 스펙 폼 항목만)·사용자 정의 컬럼(컬럼 관리 권한자만) 값 저장. 다운로드 파일의 숨김 시트 `_columns`(열 → 컬럼 키)로 같은 이름 컬럼 구분, 없으면 헤더 이름으로 매칭. 결과 메시지에 저장·제외·무시 건수 (`blueprints/ITMA.py` `_match_upload_extra_columns`, `upload_assets`)
### 변경
- itma: 엑셀 다운로드 컬럼을 고정 양식(기본 16 + 장비 상세 26 + `상세스펙_*`) → `columns`(사용자 지정) 또는 기본 형식 26개로 변경. 헤더·값 형식은 자산 목록과 같게, **번호는 엑셀 안에서 1부터** (`_resolve_excel_columns`, `_load_excel_asset_rows`, `_build_assets_workbook`, `_send_assets_excel`)
- itma: 상세 스펙 컬럼은 현재 활성 스펙 폼 항목만, 값은 폼 항목에 연결된 값만 — 이전 버전·삭제된 폼·직접 입력 스펙 행은 엑셀에 나오지 않음. 사용자 정의 컬럼도 현재 컬럼만
- itma: 업로드 템플릿을 기본 형식 26개로 고정 명시, 헤더 색상 공통화 (`download_template`)
- admin: 스펙 폼 삭제·항목 제거 저장 시 연결된 자산 값도 DB에서 함께 삭제, 확인 문구·결과 메시지에 삭제 건수, 감사 로그 기록 (`blueprints/ITMA.py` `_delete_spec_values_for_form_items`, `static/js/spec-forms-admin.js`)
- `?v=`: `itma-handler.js`·`itma.css`·`spec-forms-admin.js` 20261125b
### 삭제
- itma: 고정 다운로드 양식 함수 `_rows_to_dataframe`, `_load_export_spec_columns`, `_load_export_spec_values`, `_export_spec_header` (새 함수로 대체). 다운로드에서 목록에 없는 장비 상세 17개 항목(장비상태·납품업체·유지보수·구매일시·내구연한·인증 등) 제외
### DB
- 스키마 변경 없음. 데이터: 스펙 폼·항목 삭제 시 연결된 `itma_asset_spec_items` 행 삭제(앱 코드). 기존 연결 끊긴 값 0건 확인 → 마이그레이션 불필요
### 검증
- 컨테이너 내부 통합 테스트 23/23 PASS(전 과정 롤백): 기본 항목 26컬럼·번호 1..N·`_columns` 숨김 시트, 파라미터 없음 = 기본 항목, 사용자 지정 순서·이름(관리·모르는 키 제외), 연결 없는 스펙 행 제외, 사용자 정의 값, 유효 컬럼 없음 400, 다운로드 파일 재업로드(스펙 4·사용자 정의 1 저장, `상세스펙_*` 무시), 이전 양식 업로드, 템플릿 26컬럼, 항목 제거·폼 삭제 시 값 삭제·직접 입력 행 유지·삭제한 폼 컬럼 제외
- Python AST·`node --check`(itma-handler.js, spec-forms-admin.js) 통과

## [1.2.0] - 2026-11-25 ([PLAN-20261112-02], [PLAN-20261117-01], [PLAN-20261124-01], [PLAN-20261124-02], [PLAN-20261124-03])
> 진행 중이던 5개 계획을 사용자 요청에 따라 1.2.0 한 버전으로 묶어 확정 (계획별 예정 버전 1.2.0·1.2.1·1.2.2·1.3.0·1.3.1)
### 추가
- itma: 화면 구성 개편 — `/itma/` = 자산 현황 대시보드(권한 범위 집계, 운영상태·사업장 분포), `/itma/assets/page` = 자산 관리(목록), `/itma/assets/new`·`/itma/assets/<id>/edit` = 자산 추가/수정 전용 화면(저장 버튼으로만 저장). API `form-options`·`form-data`·`save`·`dashboard/summary` 추가 (`blueprints/ITMA.py`, `templates/ITMA/dashboard.html`, `templates/ITMA/asset_form.html`, `static/js/itma-dashboard.js`, `static/js/itma-asset-form.js`) [PLAN-20261112-02]
- itma: 자산 사업장(`site`) 항목 추가 — 목록 사업장 탭 조회, 추가/수정 화면, 엑셀 템플릿·업로드·다운로드, 일괄 수정, 삭제/복원 이력에 반영 [PLAN-20261112-02]
- itma: 자산 추가/수정 화면 `상세 스펙` 영역 — 카테고리의 스펙 폼 중 하나를 선택해 항목 값 입력(저장 값이 있는 폼 자동 선택, 폼이 1개면 자동 선택), 다른 폼으로 바꿔 저장하면 이전 폼 값 삭제·이력 기록. `form-data` 응답 `spec`, `/assets/save`의 `spec`·`spec_form_id` (`blueprints/ITMA.py` `_save_asset_form_spec_values`, `static/js/itma-asset-form.js`) [PLAN-20261124-02, PLAN-20261124-03]
### 변경
- itma: 자산 목록 읽기 전용(칸 직접 수정 제거), 번호 = 조회 결과 기준 순번, 행마다 '상세정보'·'수정/보기' 버튼, 선택형 필터 정확 일치, 대시보드 링크 조건(`?site`, `?status`). 일괄 수정·엑셀 업로드·선택 삭제는 유지, '행 추가' → '자산 추가' (`static/js/itma-handler.js`, `templates/ITMA/index.html`, `templates/ITMA/sections/itma_page.html`) [PLAN-20261112-02]
- itma: 운영상태 O/X → 정상/사용/미사용/교체/폐기 선택식, 장비상태와 같은 값 체계로 동기화 [PLAN-20261112-02]
- itma: 자산 목록 스펙 폼 컬럼명을 `카테고리 / 폼명 / 항목명` 대신 항목명(예: `CPU`)만 표시 (`_load_visible_spec_columns`) [PLAN-20261124-01]
- itma: 상단 메뉴 '자산 관리'를 드롭다운(대시보드/자산 목록/자산 추가)으로 변경, '메인화면' 버튼은 드롭다운으로 흡수하고 로고를 메인 링크로 변경 (`templates/base.html`, `static/css/common.css`) [PLAN-20261117-01]
- admin: 상단 메뉴 '관리화면'을 관리자 사이드바와 같은 그룹 구성의 드롭다운으로 변경, 관리 화면에서도 항상 표시, URL 해시 변경 시 해당 섹션으로 전환 (`templates/base.html`, `static/js/admin.js`) [PLAN-20261117-01]
- `?v=`: `common.css`·`admin.js` 20261117a, `itma-handler.js`·`itma-dashboard.js` 20261112a, `itma.css`·`itma-asset-form.js` 20261124b(`dashboard_live.html` 포함), `base_common.js` 20261125a(신규 부여)
### 수정
- auth: 세션 타임아웃 설정이 반영되지 않던 문제 — 화면 자동 호출(서버시간·시스템상태·세션목록·통계)이 활동시간을 갱신하던 것을 제외, 만료 시 API는 401 JSON·화면은 로그인 페이지로 이동 (`app.py`, `static/js/base_common.js`) [PLAN-20261112-02]
- itma: 삭제 이력 복원 시 자산번호가 다르게 표시·복원되던 문제 — `asset_code`·`asset_id`·입력일 보존(번호 사용 중이면 새 번호+안내), 이력 화면 '번호' → '자산번호' [PLAN-20261112-02]
- itma: user 권한 계정에 사용자 정의 컬럼 입력·삭제가 노출되던 문제 — 컬럼 관리 권한자만 표시·저장 [PLAN-20261112-02]
### DB
- `itma_assets.site VARCHAR(100)` 추가 (`ADD COLUMN IF NOT EXISTS`, 자동)
- `itma_assets.usage_status` VARCHAR(1) → VARCHAR(20), 기본값 '사용', 기존 O→사용·X→미사용 자동 변환 (기동 시 1회성, 재실행 안전)
### 검증
- PLAN-20261112-02: 임시 DB + Flask test client 38/39 PASS, jsdom 화면 점검 34/34 PASS, 사용자 화면 확인
- PLAN-20261117-01: Jinja 템플릿 파싱, 권한별 메뉴 렌더링, 사용자 화면 확인
- PLAN-20261124-01~03: Python·JS 문법 검사, 스펙 API 200, 스펙 저장 헬퍼 롤백 테스트(추가·수정·비우기·폼 변경 시 이전 값 삭제·이력)

## [1.1.0] - 2026-11-12 ([PLAN-20261112-01])
### 변경
- itma: 일괄등록 템플릿을 자산관리 화면 기본 표시 컬럼 25개와 같은 이름·순서로 변경 — 기본 정보 16 / 장비 정보 6 / 장비 상세 3, 그룹별 헤더 색상, 자동 입력 컬럼(번호·수정 일시·수정자) 회색 표시, `작성 안내` 시트 추가 (`blueprints/ITMA.py` `download_template`)
- itma: 업로드 컬럼을 헤더 이름으로만 인식(열 위치 추정 제거), 새 양식 헤더와 이전 양식 헤더(구분/자산ID/시리얼번호/사용여부/상세_*) 모두 인식 (`_normalize_columns`)
- itma: 시리얼 중복 검사 대상을 기본 정보 시리얼 + 장비 상세 Serial Number로 확대 (`upload_assets`)
### 추가
- itma: 업로드 시 장비 정보(그룹·사용자·직급·네트워크 구분·IP/Subnet·Mac address)와 장비 상세(장비명·OS/Version·Serial Number)를 `itma_asset_details`에 저장 (`upload_assets`)
### 수정
- itma: 숫자로 입력된 값(예: 시리얼 333)이 `333.0`으로 저장될 수 있던 문제 방지 (`_clean_excel_text`)
### 검증
- 템플릿 25컬럼·안내 시트, 빈 양식 오류 문구, 새 양식 기본·장비 정보 저장, 자동 입력 컬럼만 있는 행 건너뜀, 중복 3종 건수, 이전 양식 업로드 (모의 DB)

## [1.0.4] - 2026-11-11 ([PLAN-20261111-01])
### 변경
- itma: 엑셀 일괄등록 시 모든 항목 빈칸 허용 — 품명 필수 조건 제거, 모든 칸이 빈 행만 건너뜀 (`blueprints/ITMA.py`)
- itma: 업로드 결과를 "추가 N건 / 자산번호 중복으로 미업로드 N건 / 시리얼번호 중복으로 미업로드 N건"으로 구분 표시, 응답에 `skipped_asset_id_duplicates`·`skipped_serial_duplicates` 추가 (`blueprints/ITMA.py`, `static/js/itma-handler.js`)
- itma: 데이터 행이 없는 파일 메시지를 "업로드 파일에 데이터가 없습니다."로 변경 (`blueprints/ITMA.py`)
### 수정
- itma: 중복 팝업 표 머리글이 실제 컬럼과 다르던 문제 수정 — 행/중복 항목/중복 대상/값/품명 (`templates/ITMA/sections/itma_page.html`)
### 검증
- 품명·자산ID 빈칸 행 업로드, 완전 빈 행 건너뜀, DB·파일 내 자산번호 중복과 시리얼번호 중복 건수 분리, 빈 파일 메시지 (모의 DB)

## [1.0.3] - 2026-11-06 ([PLAN-20261106-02])
### 추가
- tools: `tools/cleanup/email_reset.bat` + `email_reset.sql`(SMTP 설정 초기화 후 web 재시작)
- tools: `tools/cleanup/docker_info.bat`(컨테이너·마운트 정보 조회), `restart_web.bat`(web·nginx 재시작), `README_사용안내.txt`(배치 파일 설명)
### DB (데이터만, 스키마 변경 없음)
- `email_settings` 초기화: 테스트 SMTP 설정(spamout.jininfra.com:25) 삭제 → web 재시작 시 기본값(서버·계정 빈 값, 포트 587, TLS 꺼짐)으로 재생성
- 초기화 전 백업: `backups/before_test_cleanup_20261106_095527.sql`
### 검증
- 재시작 후 `email_settings` 1행(기본값) 확인, Gunicorn 정상 기동, 로그 `Email settings loaded: :587`

## [1.0.2] - 2026-11-06 ([PLAN-20261106-01])
### 추가
- tools: 테스트 데이터 정리 스크립트 `tools/cleanup/` — `01_backup.bat`(DB 백업), `02_inspect.bat`+`inspect.sql`(읽기 전용 조회), `03_delete.bat`+`delete.sql`(단일 트랜잭션 삭제), `restore.bat`(백업 복원)
### DB (데이터만, 스키마 변경 없음)
- 테스트 데이터 삭제: admin 외 계정 7개, 권한 그룹 1개, 자산 4건(하위 데이터 포함), 자산 이력 293건, 스펙 양식 2개, 감사 로그 285건, 접속 로그 72건, 이메일 로그 3건
- 자산·이력·양식·그룹·로그 일련번호(ID) 초기화
- 유지: admin 계정, 카테고리 11개, 이메일 템플릿 5개, 이메일·보안·시스템 설정
- 정리 전 백업: `backups/before_test_cleanup_20261106_092251.sql`
### 검증
- 삭제 전/후 건수 비교(`tools/cleanup/output/delete.txt`), admin 계정 존재 확인

## [1.0.1] - 2026-11-04 ([PLAN-20261104-01])
### 추가
- docs: 작업 문서 관리 폴더 `DOCS/` 신설 — `ACTIVE/`(진행 계획), `COMPLETE/`(완료 계획), `LOGS/`(작업 로그), `TEMPLATES/`(양식), `README.md`(작업 목록)
- docs: 계획·로그 양식 `DOCS/TEMPLATES/PLAN_TEMPLATE.md`, `LOG_TEMPLATE.md`
### 변경
- docs: AGENTS.md에 "작업 문서화 규칙" 추가(계획 작성 → 실행 로그 → 완료 시 COMPLETE 이동), 체크리스트·금지사항·구조표 갱신
### 검증
- 폴더·파일 생성, UTF-8(BOM 없음) 확인, 계획 문서 COMPLETE 이동 확인

## [1.0.0] - 2026-11-04
기준선(Baseline) 버전. 이 시점의 코드를 1.0.0으로 지정하고 이후 변경부터 버전을 기록합니다.

### 현재 기능 구성
- auth: 로그인/로그아웃, 비밀번호 찾기·초기 설정·강제 변경, 프로필, 전역/계정별 IP 필터, 비밀번호 정책
- itma: 카테고리 관리(추가/정렬/삭제), 자산 CRUD·일괄수정, 자산 상세(납품·장비·보안·SW·라이선스 이력), 사용자 정의 컬럼, 카테고리별 스펙 양식, 엑셀 업로드/템플릿/다운로드, 변경 이력·복원, 토큰 기반 실시간 대시보드
- admin: 사용자·일괄등록, 권한 그룹(RBAC, 카테고리별 조회/편집), 보안·세션 정책, 접속/감사 로그, 이메일(SMTP·템플릿·주소록·발송), 웹서버·SSL·로그인 페이지 설정, DB 백업/복원, 시스템 상태·스토리지 관리
- infra: Docker Compose(PostgreSQL 15 + Gunicorn/Flask + Nginx), `TLS_MODE=internal` 내부 CA 자동 발급

### 정적 파일 버전(`?v=`) 현황
- `admin.css` 20261007b, `admin.js` 20261007a, `login-page-settings.js` 20260914a, `user-manager.js` 20260703b, `spec-forms-admin.js` 20261007f
- `itma.css` 20260914a(index) / 20260427a(dashboard_live), `itma-handler.js` 20261007b

### DB
- 마이그레이션: `migrations/2026-04-24_rbac_legacy_db_backfill.sql`

### 문서
- docs: AGENTS.md를 현재 구조 기준으로 갱신(존재하지 않는 `project.py`, `workcalendar.py` 제거, 기능 맵·DB·버전 규칙 추가)
- docs: `VERSION`, `CHANGELOG.md` 신설
- docs: 분석 중 발견한 주의 사항 7건을 AGENTS.md에 기록(코드 미수정)
