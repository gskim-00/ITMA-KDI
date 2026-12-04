# [PLAN-20261204-01] UI/UX 스킬(ui-ux-pro-max) 설치 및 AGENTS.md 적용

| 항목 | 내용 |
|------|------|
| 상태 | 완료 |
| 작성일 | 2026-12-04 12:17 |
| 완료일 | 2026-12-04 |
| 요청자 | 사용자 |
| 대상 버전 | 현재 1.4.1 → 1.4.2 (PATCH, 개발 문서·도구 추가 — 프로그램 동작 변경 없음) |
| 작업 로그 | `DOCS/LOGS/PLAN-20261204-01_uiux-skill.log.md` |

## 1. 배경 및 목적
- 사용자 요청: `npx skills add https://github.com/nextlevelbuilder/ui-ux-pro-max-skill --skill ui-ux-pro-max` 설치 후, 이후 UI 작업 시 자동으로 사용하도록 AGENTS.md에 반영
- 화면(템플릿·CSS·JS) 작업 때 접근성·반응형·폼·색상 대비 등 UI/UX 기준을 일관되게 적용

## 2. 사전 검토 (2026-12-04)
| 항목 | 결과 |
|------|------|
| 출처 | GitHub `nextlevelbuilder/ui-ux-pro-max-skill` (커밋 `eceaaca`, 2026-12-03), MIT 라이선스 |
| 구성 | `SKILL.md`(가이드), `references/`(규칙 문서), `data/`(CSV·JSON 검색 데이터), `scripts/`(Python 표준 라이브러리만 사용하는 검색 도구) — 약 3.9MB |
| 위험 점검 | 스크립트에 외부 네트워크 호출·시스템 명령 실행 없음(Google Fonts 주소는 미리보기 HTML 문자열). SKILL.md에 "패키지 설치·OS 변경 안 함, 검색 결과가 사용자·저장소 규칙보다 우선하지 않음" 명시 |
| 설치 환경 | 이 PC에 Node.js·npx 없음 → Docker의 `node` 이미지로 같은 명령 실행(프로젝트 폴더 마운트), 실패 시 저장소의 스킬 폴더를 같은 위치에 직접 복사 |

## 3. 작업 범위
- 포함
  - 프로젝트 범위 설치: `.claude/skills/ui-ux-pro-max/` (이 저장소에서 Claude Code가 자동 인식). MIT 라이선스 파일 함께 보관
  - AGENTS.md "에이전트 작업 원칙"에 UI 작업 시 스킬 사용 규칙 추가(다른 에이전트도 `SKILL.md`를 읽도록 경로 명시), 프로젝트 구조 표에 `.claude/skills/` 추가
  - 적용 원칙: 스킬 권장은 **참고 기준**이며 AGENTS.md·기존 화면 규칙(Bootstrap 5, 기존 CSS 변수·색상, 한국어 문구)이 우선. 전면 디자인 개편은 요청이 있을 때만
- 제외
  - 함께 들어 있는 다른 스킬(banner-design, brand, design, design-system, slides, ui-styling) 설치
  - 스킬 권장에 따른 기존 화면 수정(후속 UI 작업 때 적용)

## 4. 영향 파일
| 파일 | 변경 |
|------|------|
| `.claude/skills/ui-ux-pro-max/` | 신규(서드파티 스킬, MIT) |
| `AGENTS.md` | UI 작업 원칙·구조 표 추가, 문서 버전·최종 갱신일 |
| `VERSION`, `CHANGELOG.md` | 1.4.2 |

## 5. 작업 단계
- [x] 1. 스킬 설치(`.claude/skills/ui-ux-pro-max/`), 파일 확인, 검색 스크립트 실행 확인
- [x] 2. AGENTS.md 반영
- [x] 3. VERSION / CHANGELOG 갱신

## 6. DB 변경
- 없음

## 7. 위험 요소 및 복구 방법
- 서드파티 지시문이 이후 작업에 영향 → AGENTS.md에 "저장소 규칙 우선" 명시, 스킬 업데이트는 검토 후에만
- 저장소가 공개 상태 → MIT 라이선스 파일 포함
- 복구: `.claude/skills/ui-ux-pro-max/` 삭제, AGENTS.md 해당 줄 삭제(커밋 되돌림)

## 8. 검증 방법
- [x] `.claude/skills/ui-ux-pro-max/SKILL.md` 존재, `python scripts/search.py "admin dashboard" --domain ux` 실행 결과 출력
- [x] Claude Code 스킬 목록에 `ui-ux-pro-max` 표시 (설치 직후 현재 세션에서 확인)

## 9. 결과 (완료 시 작성)
- 실제 변경 파일: `.claude/skills/ui-ux-pro-max/`(신규, `LICENSE` 추가), `skills-lock.json`(신규, 설치 CLI가 생성), `AGENTS.md`, `VERSION`, `CHANGELOG.md`
- 계획 대비 달라진 점: Node 컨테이너에서 사용자 명령 그대로 실행 성공(직접 복사 불필요). CLI가 설치 출처·해시를 담은 `skills-lock.json`을 프로젝트 루트에 생성 → 업데이트 추적용으로 유지
- 확정 버전: 1.4.2
- 남은 과제: 다음 UI 작업(예: 인증서 관리 화면)부터 'UI 작업 원칙'대로 적용
