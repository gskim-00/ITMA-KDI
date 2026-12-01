# [PLAN-20261201-01] 비밀번호 정책 위반 시 화면 유지·입력란 경고 · 사용자 정보 수정 창 버튼 표시

| 항목 | 내용 |
|------|------|
| 상태 | 완료 |
| 작성일 | 2026-12-01 15:55 |
| 완료일 | 2026-12-01 16:00 |
| 요청자 | 사용자 |
| 대상 버전 | 현재 1.4.0 → 1.4.1 (PATCH, 버그 수정·입력 검사 화면 보완) |
| 작업 로그 | `DOCS/LOGS/PLAN-20261201-01_password-inline-check-modal-footer.log.md` |

## 1. 배경 및 목적
1. 비밀번호가 정책에 맞지 않으면 작성 중인 화면을 벗어남 → 화면을 유지하고 입력란 아래에 경고만 표시(장비 수정 창의 IP·MAC 오류 표시와 같은 방식)
2. 사용자 현황 › 사용자 정보 수정 창에 [취소]·[저장] 버튼이 보이지 않아 수정을 적용할 수 없음

## 2. 원인 분석
1. 비밀번호 정책 검사가 서버에서만 이루어짐
   - 신규 계정 등록(`/admin/add_user`, 일반 폼 전송): 정책 위반 시 `redirect(url_for('admin.settings'))` → 관리자 첫 화면으로 이동, 입력 내용 사라짐
   - 내 정보 변경(`/admin/update_admin`), 프로필 비밀번호 변경(`/profile/update`), 강제 변경·초기 설정 화면: 전송 후 서버에서 거부 → 페이지가 다시 열리며 입력 내용 사라짐
   - 사용자 정보 수정 창은 비동기 전송이라 창은 유지되지만 오류가 토스트로만 표시
2. 사용자 정보 수정 창은 `modal-dialog-scrollable`인데 `<form>`이 본문·하단 버튼을 감싸고 있어 Bootstrap 스크롤 레이아웃이 동작하지 않음 → 1.4.0에서 권한 선택·비밀번호 안내가 추가되어 내용이 길어지면서 하단 버튼 영역이 창 밖으로 밀려 보이지 않음 (PLAN-20261125-02 2-2·2-3의 부작용)

## 3. 작업 범위
### 포함
1. **브라우저 정책 검사(공통)**: `static/js/password-policy.js`(신규)
   - 서버 정책 값(최소 길이·대문자·소문자·숫자·특수문자)을 템플릿에 주입(`password_policy`, context processor)해 서버 `_validate_password_by_policy`와 같은 규칙으로 검사
   - 비밀번호 안내(`.password-policy-hint`)가 붙은 새 비밀번호 입력란이 있는 폼은 전송 전에 검사 → 위반 시 전송을 막고 입력란을 빨간 테두리(`is-invalid`)로 표시, 바로 아래에 위반 사유 표시, 해당 칸으로 이동. 다시 입력하면 경고 해제
   - 비워 둘 수 있는 칸(사용자 정보 수정·프로필의 새 비밀번호)은 빈 값이면 검사하지 않음
   - 적용 화면: 신규 계정 등록, 사용자 정보 수정 창, 내 정보 변경, 프로필(비밀번호 변경), 강제 변경, 초기 설정
   - 보안 설정에서 정책을 저장하면 검사 규칙도 즉시 갱신
2. **신규 계정 등록 서버 오류 시 화면 유지**: 정책·허용 IP 오류로 되돌아갈 때 관리자 첫 화면 대신 신규 계정 등록 화면(`#add-user`)으로 이동 (브라우저 검사를 우회한 경우 대비)
3. **사용자 정보 수정 창 버튼 표시**: 스크롤 창 안에서 `<form>`이 본문·하단 버튼을 감싸도 본문만 스크롤되고 버튼은 항상 보이도록 CSS 보정(같은 구조의 다른 창에도 적용)
### 제외
- 비밀번호 정책 규칙 자체 변경, 비밀번호 초기화 기본값

## 4. 영향 파일 (예상)
| 파일 | 변경 내용 |
|------|----------|
| `static/js/password-policy.js`(신규) | 정책 검사·입력란 경고 |
| `utils/helpers.py`, `utils/__init__.py`, `app.py` | 정책 값 정리 함수, 템플릿에 `password_policy` 주입 |
| `templates/base.html`, `templates/force_change_password.html`, `templates/password_setup.html` | 정책 값·스크립트 로드 |
| `static/js/user-manager.js` | 사용자 정보 수정 창 전송 전 정책 검사 |
| `blueprints/admin.py` | 신규 계정 등록 오류 시 `#add-user`로 이동, 정책 저장 응답에 정책 값 |
| `static/js/security-settings.js` | 정책 저장 후 검사 규칙 갱신 |
| `static/css/admin.css` | 스크롤 창 안 폼 레이아웃 보정 |
| `?v=` 위치 템플릿 | 갱신 |

## 5. 작업 단계
- [x] 1. 정책 값 주입 + `password-policy.js`
- [x] 2. 사용자 정보 수정 창 검사 연결, 정책 저장 시 규칙 갱신
- [x] 3. 신규 계정 등록 서버 오류 시 `#add-user` 유지
- [x] 4. 사용자 정보 수정 창 버튼 표시(CSS)
- [x] 5. 문법 검사 (`python -m py_compile`, `node --check`)
- [x] 6. 검증
- [x] 7. VERSION / CHANGELOG / `?v=` 갱신

## 6. DB 변경
- 없음

## 7. 위험 요소 및 복구 방법
- 브라우저 검사와 서버 검사 규칙이 어긋날 수 있음 → 같은 정책 값을 사용하고 서버 검사는 그대로 유지(최종 판단은 서버)
- CSS 보정이 다른 스크롤 창 배치에 영향 → `.modal-dialog-scrollable .modal-content > form`에만 적용
- 복구: 이번 커밋 되돌림(`git revert`)

## 8. 검증 방법
- [ ] 6개 화면: 정책 위반 비밀번호 입력 후 저장 → 화면 유지, 입력란 빨간 테두리·사유 표시, 다른 입력값 유지 (화면 확인 대기)
- [ ] 정책에 맞는 비밀번호는 지금처럼 저장 (화면 확인 대기)
- [x] 빈 값 허용 칸은 비워도 저장 (단위 확인)
- [x] 보안 정책 변경 후 새 규칙으로 검사 (단위 확인·서버 응답)
- [ ] 사용자 정보 수정 창: 화면이 낮아도 [취소]·[저장] 버튼 표시, 본문만 스크롤, 저장 동작 (화면 확인 대기)
- [x] 신규 계정 등록 서버 오류 시 신규 계정 등록 화면 유지 (서버 확인)

## 9. 결과 (완료 시 작성)
- 실제 변경 파일: `static/js/password-policy.js`(신규), `app.py`, `utils/helpers.py`, `utils/__init__.py`, `blueprints/admin.py`, `templates/base.html`, `templates/force_change_password.html`, `templates/password_setup.html`, `templates/admin.html`, `static/js/user-manager.js`, `static/js/security-settings.js`, `static/css/common.css`, `VERSION`, `CHANGELOG.md`
- 계획 대비 달라진 점
  - 스크롤 창 레이아웃 보정은 `admin.css` 대신 모든 화면에서 불러오는 `common.css`에 추가(같은 구조의 다른 창에도 적용)
  - 사용자 정보 수정의 기존 '강도 약함' 검사(정책과 다른 규칙)를 정책 검사로 교체
- 확정 버전: 1.4.1
- 남은 과제: 화면 확인(사용자) — 6개 화면 경고 표시, 사용자 정보 수정 창 버튼
