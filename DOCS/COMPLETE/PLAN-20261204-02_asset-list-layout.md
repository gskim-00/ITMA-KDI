# [PLAN-20261204-02] 자산 목록 화면 상단 재구성 — 사업장 카드·아이콘 툴바·조회/수정 모드·관리 열 이동

| 항목 | 내용 |
|------|------|
| 상태 | 완료 |
| 작성일 | 2026-12-04 12:32 |
| 완료일 | 2026-12-04 |
| 요청자 | 사용자 (화면 요소 지정 피드백 4건) |
| 대상 버전 | 현재 1.4.2 → 1.5.0 (MINOR, 화면 구성 변경 + 조회/수정 모드 추가) |
| 작업 로그 | `DOCS/LOGS/PLAN-20261204-02_asset-list-layout.log.md` |

## 1. 배경 및 목적
자산 목록(`/itma/assets/page`) 상단을 정리해 자주 쓰는 기능을 한눈에 찾고, 실수로 수정하는 일을 줄인다.

| 요청 | 현재 | 변경 |
|------|------|------|
| ① 페이지 제목 | 제목 "자산 관리" + 오른쪽에 [대시보드▾][내구연한][변경이력] 글자 버튼 (`index.html` `page_title`) | 제목 삭제, 세 버튼은 **아이콘 버튼**으로 줄여 목록 카드 안 툴바 맨 위로 이동 |
| ② 사업장 조회 | 목록 카드 안의 작은 탭(`#itmaSiteTabs`, `.itma-site-tab`) | **페이지 맨 위**로 올리고, 대시보드 운영상태 카드(`.itma-dash-status-card`) 스타일의 **카드**로. 사업장이 늘어날 때 크기 줄임 규칙 정의 |
| ③ 툴바 | 글자 버튼 위주, 그룹 구분 약함, 필터 버튼에 "▽" 문자 | **아이콘 버튼으로 바꾸고 성격별로 묶어** 정렬 |
| ④ 조회/수정 | 항상 같은 화면, 관리 열에 [상세정보][수정/보기] 글자 버튼 | **조회/수정 전환 스위치** 추가. 관리 열은 **맨 오른쪽**으로 옮기고 아이콘 버튼으로 |

## 2. UI/UX 기준 (ui-ux-pro-max 스킬 적용 결과)
AGENTS.md "UI 작업 원칙"에 따라 스킬 검색으로 확인한 기준이다. 스택은 기존 Bootstrap 5 + Bootstrap Icons를 그대로 쓴다.

| 스킬 규칙 (심각도) | 이 계획에서 적용 |
|------|------|
| ARIA Labels — 아이콘만 있는 버튼은 접근 가능한 이름 필요 (High) | 모든 아이콘 버튼에 `aria-label`(한국어) + 툴팁 |
| tooltip-keyboard — 툴팁은 마우스 올림뿐 아니라 키보드로도 보여야 함 | Bootstrap Tooltip을 `hover focus`로 설정, 아이콘에는 `aria-hidden="true"` |
| Touch Target Size / Touch Spacing (High/Medium) | 툴바 아이콘 버튼 최소 36×36px, 묶음 사이 간격 8px 이상. 관리 열에는 3-4의 별도 기준 적용 |
| Chip Collection Reflow — 필터 칩 묶음은 잘라내지 말고 줄바꿈하거나 "+N" 펼치기 (High) | 사업장 카드는 줄바꿈 그리드, 많아지면 "+N개 더보기" 펼치기(4-2) |
| Compact Label Overflow — 긴 라벨도 키보드·터치로 확인 가능 (High) | 사업장 이름은 기본 한 줄로 표시하고 긴 이름은 줄바꿈을 허용한다. 카드 높이는 콘텐츠에 맞춰 늘린다 |
| Active State — 현재 선택 상태를 화면에 표시 (Medium) | 선택된 사업장 카드·현재 모드를 테두리·배경·체크 아이콘으로 표시 |
| color-not-only — 색만으로 정보를 전달하지 않기 | 선택 상태는 색 + 체크 아이콘 + `aria-selected`/`aria-pressed` |
| Deep Linking — 화면 상태를 주소에 반영 (Medium) | 사업장 선택(`?site=`)은 현재처럼 유지, 모드는 `?mode=edit` 반영 |
| Cancellable State Transitions — 빠른 전환 시 최종 상태를 직접 지정 (High) | 모드 전환은 애니메이션 완료에 의존하지 않고 상태를 즉시 적용 |
| Table Handling — 넓은 표는 가로 스크롤 (Medium) | 관리 열을 맨 오른쪽에 **고정(sticky)** 해서 가로 스크롤 중에도 항상 보이게 |
| nav-label-icon — 아이콘만 있는 탐색은 찾기 어려움 | 주요 동작 '자산 추가'는 아이콘 + 글자 유지(9번 확인 3), 나머지는 아이콘 + 툴팁 |

**의도적으로 따르지 않은 권장**: 스킬은 다른 프레임워크·폰트·디자인 시스템을 제안할 수 있지만, AGENTS.md 우선순위대로 기존 Bootstrap 5 화면 규칙과 색상을 유지한다. 디자인 시스템(`--design-system`) 생성은 이번 범위가 아님(기존 화면 일부 정리).

## 3. 화면 구성안

### 3-1. 전체 배치 (데스크톱)
```
┌ 사업장 (페이지 맨 위, 카드) ───────────────────────────────────────────┐
│ [✓ 전체 사업장 6] [부산 1] [연구소 1] [인천 1] [평양 1] [미지정 2]      │
└────────────────────────────────────────────────────────────────────────┘
┌ 목록 카드 ─────────────────────────────────────────────────────────────┐
│ [전체 검색 ............................................][검색][초기화]  │  ← 카드 머리(현행 유지)
├────────────────────────────────────────────────────────────────────────┤
│ (조회|수정)   │ 📊▾ ⚠ 🕘 │ [+ 자산 추가] ☑ ✎ 🗑 │ ⬆ ⬇▾ │ ⏷ ⟲ ↻ │ ▥    │  ← 툴바 1줄
├────────────────────────────────────────────────────────────────────────┤
│ 번호 │ 카테고리 │ 사업장 │ 자산번호 │ … (가로 스크롤) …        │ 관리 │  ← 관리 열 오른쪽 고정
│  1   │ 하드웨어 │ 부산   │ ITMA-0001│ …                        │ 👁   │  (조회 모드)
│  2   │ PC       │ 인천   │ ITMA-0002│ …                        │ 👁 ✎ │  (수정 모드)
└────────────────────────────────────────────────────────────────────────┘
```

### 3-2. 툴바 묶음 (왼쪽 → 오른쪽)
| 묶음 | 버튼 (Bootstrap Icons) | 비고 |
|------|------|------|
| 모드 | [조회 \| 수정] 세그먼트 스위치 | 맨 왼쪽, 글자 표시 |
| 보기 | 대시보드 `bi-speedometer2` + ▾(모달로 보기·새 창), 내구연한 `bi-exclamation-diamond`, 변경이력 `bi-clock-history` | ①에서 이동, 기존 기능·드롭다운 그대로 |
| 편집 | 자산 추가 `bi-plus-lg`(글자 포함, 주요 버튼), 모두 선택 `bi-check2-square`, 일괄 수정 `bi-pencil-square`, 선택 삭제 `bi-trash` | 편집 가능한 선택 건수를 일괄 수정·선택 삭제 옆에 표시. 선택이 없으면 "항목을 먼저 선택하세요", 선택이 있으나 편집 대상이 없으면 "수정 가능한 항목을 선택하세요" 안내 |
| 파일 | 업로드 `bi-upload`, 다운로드 `bi-download` + ▾(선택 항목·모든 항목) | 기존 엑셀 안내창 흐름 유지 |
| 필터 | 필터 열기 `bi-funnel`(펼침 상태 표시), 필터 초기화 `bi-funnel` + `bi-x`, 새로고침 `bi-arrow-clockwise` | "▽" 문자 제거 |
| 컬럼 | 컬럼 설정 `bi-layout-three-columns` | 맨 오른쪽, 기존 패널 그대로 |
- 묶음은 Bootstrap `btn-group` + 묶음 사이 세로 구분선, 간격 8px 이상
- 992px 미만에서 툴바의 묶음을 줄바꿈한다. 576px 미만에서는 필요에 따라 묶음 안의 버튼도 여러 줄로 배치한다. 모드 스위치는 첫 줄에 두고 가로 스크롤은 표 안에서만 발생하도록 한다.
- 조회 모드에서는 편집 버튼과 업로드를 숨긴다(9번 확인 2). 편집 권한이 없는 사용자는 조회 모드로 고정하고, 수정 스위치 옆 안내 또는 포커스 가능한 안내 요소로 "수정 권한이 없습니다"를 제공한다. 비활성화한 버튼의 설명은 마우스와 키보드로 확인할 수 있게 한다.
- 헤더·행 체크박스는 조회 모드에도 유지해 선택 다운로드에 사용한다. 툴바의 '모두 선택'을 숨겨도 헤더의 현재 페이지 선택과 행별 선택은 가능해야 한다. 선택 개수 배지는 일괄 수정·삭제의 실제 대상인 편집 가능 자산을 세고, 다운로드 안내는 선택된 조회 가능 자산 전체를 센다. 일괄 작업 확인창과 요청의 대상도 배지와 일치시킨다.

### 3-3. 조회/수정 모드
| | 조회 모드 (기본) | 수정 모드 |
|------|------|------|
| 관리 열 | 상세정보 보기 `bi-eye` | 상세정보 `bi-card-list` + 수정 `bi-pencil-square` |
| 상세정보 모달 | **읽기 전용** (입력 잠금, 저장 버튼 숨김) | 지금처럼 편집·저장 가능 (카테고리 편집 권한이 있을 때) |
| 툴바 '편집' 묶음 | 숨김 (9번 확인 2) | 표시 |
| 표시 | 스위치 '조회' 선택 | 스위치 '수정' 선택 + 목록 위쪽 테두리 강조색, 화면 낭독기용 "수정 모드" 안내 |
- 기존 `makeUserStorageKey()`로 계정별 모드를 기억한다. 유효한 주소값(`mode=edit` 또는 `mode=view`) → 저장값 → 조회 순으로 적용한다. 권한 확인이 끝나기 전과 편집 권한이 없는 경우에는 조회 상태를 적용한다. 저장소를 사용할 수 없는 경우에도 주소와 화면 전환은 동작해야 한다.
- 모드를 직접 바꾸면 선택을 저장한다. 현재 주소에 유효한 `mode`가 있으면 `replaceState`로 해당 값도 맞추되 `site`, `status`와 해시는 유지한다. 모드 전환 자체로 검색·필터·정렬·페이지·체크박스 선택을 초기화하지 않는다.
- 수정 모드도 행마다 `canEditItem()`을 적용한다. 조회만 가능한 행은 보기 아이콘을 표시하고 상세정보 모달 안에서 기존 기본·장비 정보 읽기 전용 화면으로 이동할 수 있게 한다. 편집 가능 행은 수정 아이콘으로 기존 추가/수정 화면을 연다.
- 상세정보 모달 편집 조건은 수정 모드와 해당 카테고리 편집 권한을 모두 만족할 때다. 입력·스펙·이력 항목 추가/삭제·저장에 동일한 조건을 적용하고, 비동기 로딩과 항목 재렌더링 후에도 다시 적용한다. 탭 이동과 닫기는 계속 동작해야 한다.
- 조회 모드에서도 변경이력 조회와 컬럼 표시 설정을 사용할 수 있게 한다. 변경이력의 자산 복원은 수정 모드와 기존 권한을 모두 만족할 때 제공한다. 컬럼 관리 권한 및 서버의 RBAC·CSRF 검증은 기존 규칙을 적용한다.
- 수정 모드에서 '수정' 아이콘의 동작은 9번 확인 1
- 단축키 없음(요청 없음)

### 3-4. 관리 열
- 위치: **맨 오른쪽 고정**(`position: sticky; right: 0`, 왼쪽 그림자로 구분). 왼쪽의 선택 체크박스와 번호 열은 기존 순서를 유지한다.
- 컬럼 표시 설정에서 관리 열은 '고정'(숨김·이동 불가) 유지, 순서만 맨 끝으로
- `normalizeColumnOrder()`와 `moveColumnOrder()`·`moveColumnRelative()`가 왼쪽 번호/오른쪽 관리 열의 경계를 일관되게 적용하도록 수정한다. 저장된 사용자 설정은 일반·사용자 정의·스펙 컬럼의 순서와 표시 상태를 보존한 채 관리 열만 마지막으로 보낸다.
- 아이콘 버튼 32×32px 이상, 버튼 사이 4px 이상(같은 행 안), `aria-label` 예: "ITMA-0001 상세정보", "ITMA-0001 수정"
- 열 너비: 조회 모드 약 56px, 수정 모드 약 96px. `columnMinWidthMap`의 관리 열 설정과 기존 폭 저장값의 적용 경로를 확인한다. 헤더·필터 행·본문의 관리 열에 같은 폭과 불투명 배경을 적용하고, 겹침 순서와 키보드 포커스 가림을 확인한다.

## 4. 사업장 카드
### 4-1. 카드 모양 (대시보드 운영상태 카드 기준)
```
┌──────────────────┐   ┌──────────────────┐
│ ✓ 전체 사업장     │   │ 📍 부산           │
│   6     100%     │   │   1     16.7%    │
└──────────────────┘   └──────────────────┘
```
- 구성: 아이콘(`bi-buildings` 전체 / `bi-geo-alt` 사업장 / `bi-question-circle` 미지정) · 이름 · 건수 · 비율
- 선택된 카드: 테두리·배경 강조 + 체크 아이콘. 기존 `tablist`·`tab` 구조에 목록 패널 연결(`aria-controls` 및 `aria-labelledby`)과 선택 상태(`aria-selected`)를 적용한다.
- 현재 코드는 카드 클릭으로만 선택을 처리한다. 좌우 화살표로 포커스 이동, Enter/Space로 선택을 추가하고, 카드 재렌더링 후 포커스를 같은 사업장 카드 또는 더보기 버튼에 복원한다. 더보기·접기는 별도 버튼으로 두고 `aria-expanded`를 갱신한다.
- '미지정'은 항상 마지막, '전체 사업장'은 항상 처음
- 건수와 비율은 기존 `allItems` 기준이다. 분모는 서버가 반환한 조회 가능 자산 전체이며 카드 선택·검색·필터·페이지 변경으로 달라지지 않는다. 빈 목록에서는 전체 0건·0%를 표시한다.
- `?site=`·`?status=`로 들어오는 대시보드 링크를 유지한다. 기존 동작처럼 카드 클릭은 화면 필터에 반영한다. 링크로 지정된 사업장이 현재 조회 결과에 없으면 선택된 0건 카드와 빈 결과를 표시한다.

### 4-2. 사업장이 늘어날 때 크기 규칙
| 사업장 수(전체·미지정 제외) | 카드 크기 | 표시 |
|------|------|------|
| 0~6개 | 기본: 최소 폭 150px, 높이 약 64px, 이름·건수·비율 | 공간이 충분하면 한 줄, 부족하면 자동 줄바꿈 |
| 7~12개 | 작게: 최소 폭 120px, 높이 약 48px, 비율 숨김(건수만), 글자 0.8rem | 화면 폭에 맞춰 자동 줄바꿈, 모두 표시 |
| 13개 이상 | 작게 + **처음 2줄만 표시**, 마지막 칸에 "+N개 더보기" 버튼 | 펼치면 전체 표시·"접기", 펼침 상태 기억. 선택된 사업장이 숨겨진 줄에 있으면 자동으로 펼침 |
- 모바일(576px 미만)은 2열 그리드로 표시한다. 13개 이상이면 실제 컨테이너 너비에서 두 줄에 들어가는 칸을 계산해 마지막 칸을 더보기 버튼에 배정한다. `+N`은 숨겨진 카드 수로 계산하며 전체·미지정도 카드 칸 수에 포함한다. 컨테이너 폭이 변하면 수를 다시 계산한다.
- 선택 카드를 접으면 가려지는 경우 펼침 상태를 유지하고 이유를 안내한다. 접을 수 있는 상태에서 접기를 누르면 더보기 버튼에 포커스를 돌려준다.
- 건수 0인 일반 사업장은 선택된 링크 대상인 경우에만 표시한다. 미지정은 자산이 있거나 링크로 선택된 경우 마지막에 표시한다.

## 5. 영향 파일 (예상)
| 파일 | 변경 내용 |
|------|----------|
| `templates/ITMA/index.html` | 시각적 페이지 제목·보기 버튼 이동, 접근 가능한 페이지 제목 유지, 상세정보 모달의 보기 경로 추가, `?v=` 갱신 |
| `templates/ITMA/sections/itma_page.html` | 사업장 카드 영역을 목록 카드 위로 이동, 툴바 재구성(모드 스위치·묶음·아이콘·`aria-label`), 보기 묶음(대시보드·내구연한·변경이력) 추가 |
| `static/js/itma-handler.js` | `renderSiteTabs()` → 카드 렌더링·크기 단계·더보기, 모드 상태(저장·주소·적용), `renderActionCell()` 아이콘화·모드별 표시, 관리 열 순서 맨 끝 고정(`fixedColumnKeys`·`normalizeColumnOrder`), 상세정보 모달 읽기 전용 처리, 툴팁 초기화, 선택 개수 배지 |
| `static/css/itma.css` | 사업장 카드(기본·작게·더보기), 툴바 묶음·구분선, 아이콘 버튼 크기, 관리 열 sticky, 수정 모드 강조, 반응형 |
| `templates/ITMA/{dashboard,dashboard_live,asset_form}.html` | 공유 `itma.css`의 `?v=` 갱신 |
| `AGENTS.md` | ITMA 화면 설명에 조회/수정 모드 추가 |

## 6. 작업 단계
- [x] 1. 페이지 제목 제거, 보기 버튼 3종 아이콘화·툴바로 이동
- [x] 2. 사업장 카드(페이지 맨 위) + 크기 규칙·더보기
- [x] 3. 툴바 아이콘화·묶음 정렬·툴팁·선택 개수 배지·반응형
- [x] 4. 조회/수정 모드 스위치(저장·주소·권한), 모드별 관리 열·툴바·상세정보 모달
- [x] 5. 관리 열 맨 오른쪽 고정·아이콘화
- [x] 6. 문법 검사 (`node --check`), BOM 확인
- [x] 7. 검증(8번), 스킬 사전 점검(`references/pro-rules.md` 체크리스트 중 웹 해당 항목)
- [x] 8. VERSION / CHANGELOG / `?v=` / AGENTS.md 갱신

## 7. DB 변경
- 없음

## 8. 검증 방법
- [x] 제목 "자산 관리" 없음, 대시보드(▾ 모달/새 창)·내구연한·변경이력 아이콘이 툴바 맨 앞 묶음에서 기존과 같이 동작
- [x] 사업장 카드: 0/1/6/7/12/13/15개 경계, 집계 기준·정렬·미지정·0건 링크, `?site=`와 `?status=` 조합, 실제 두 줄 기준의 숨김 개수와 선택 시 자동 펼침. 격리된 테스트 데이터로 확인
- [x] 툴바와 카드: 992px·576px 전후와 320px에서 줄바꿈·긴 이름 표시·페이지 가로 스크롤 여부 확인. 마우스·Tab으로 툴팁과 비활성 사유를 확인하고, 검색·페이지 전환을 반복해 툴팁 중복이나 남은 표시가 없는지 확인
- [x] 조회 모드: 관리 열 보기 아이콘만, 상세정보 모달 읽기 전용, 편집 묶음과 업로드 숨김
- [x] 수정 모드: 주소값 우선순위, 새로고침·계정 전환·저장 차단 환경, 필터·페이지·선택 유지. 같은 모달을 조회 → 수정 → 조회 순서로 열고 입력·추가·삭제·저장 상태가 각 모드에 맞는지 확인
- [x] 관리 열: 오른쪽 고정과 헤더·필터·본문 정렬, 스크롤 중 가림 여부, 컬럼 설정에서 숨김·이동 불가. 기존 사용자 설정이 있을 때 드래그·기본값 복원·새로고침 후에도 사이 컬럼의 순서와 표시가 예상대로인지 확인
- [ ] 권한별: (미실행 — admin 계정으로만 확인. 편집 그룹·조회 전용·미배정 계정 화면 확인 필요) admin / 여러 카테고리 중 일부 편집 가능 / 조회 전용 / 그룹 미배정. 조회 전용 행의 상세 및 기본·장비 정보 조회, 수정 모드 진입 차단 안내, 변경이력 복원 권한과 서버 검증 확인
- [ ] 선택·엑셀: (일부 — 일괄 버튼 비활성 사유 확인. 혼합 권한 선택 배지·처리 건수, 엑셀 흐름은 화면 미확인) 조회 모드에서 행/현재 페이지 선택 후 다운로드, 수정 모드에서 혼합 권한 행 선택 후 배지·확인창·실제 처리 건수 일치, 기존 다운로드의 사용자 지정 순서·기본 항목·업로드 안내 흐름 유지
- [x] 키보드만으로 사업장 선택·모드 전환·관리 아이콘 사용 가능, 포커스 표시 보임

## 9. 착수 전 확인 사항 (사용자 결정 필요)
1. **수정 모드의 '수정' 동작** — (가) 관리 열 수정 아이콘 → 지금의 자산 추가/수정 화면으로 이동 + 상세정보 모달도 편집 가능 **(계획 기본값)** / (나) 목록 표 안에서 그 행의 칸을 바로 수정(인라인 편집 — 1.2.0에서 목록을 읽기 전용으로 바꾼 결정을 되돌리는 것이라 별도 검토 필요)
2. **조회 모드에서 편집 도구 숨김** — 자산 추가·모두 선택·일괄 수정·선택 삭제·업로드를 조회 모드에서는 숨기고 수정 모드에서만 표시 **(계획 기본값: 숨김, 다운로드·필터·컬럼은 항상 표시)** / 또는 항상 표시
3. **'자산 추가' 버튼 글자** — 주요 동작이라 아이콘 + "자산 추가" 글자 유지 **(계획 기본값)** / 아이콘만
4. **내구연한 버튼** — 앞서 논의한 '내구연한 제거 → 인증서 관리' 계획이 확정되면 이 버튼도 빠짐. 이번에는 아이콘으로만 바꿔 유지 **(계획 기본값)**

## 10. 위험 요소 및 복구 방법
- 툴바·관리 열 구조 변경으로 기존 버튼 이벤트(`id` 기반)가 끊길 수 있음 → 버튼 `id` 유지, 화면 점검
- 사업장·행 렌더링으로 요소가 교체되면 키보드 포커스나 툴팁이 소실될 수 있음 → 포커스 복원과 Bootstrap Tooltip 인스턴스 정리·재초기화를 구현 또는 위임 방식으로 처리
- 관리 열 sticky는 표 가로 스크롤 영역 안에서만 동작 → 표 감싸는 요소의 `overflow` 확인
- 조회 모드 기본값으로 바뀌면 지금처럼 바로 편집하던 사용자가 처음엔 수정 모드를 찾아야 함 → 스위치를 툴바 맨 왼쪽, 글자로 표시
- 복구: 이번 커밋 되돌림(`git revert`), DB 변경 없음

## 12. 작업 분담·연동 규약 (2026-12-04 12:42 실행 시 추가)
9절 확인 사항은 사용자 지시("문서 실행")에 따라 **모두 계획 기본값으로 확정**: 1-(가) 수정 아이콘 → 기존 추가/수정 화면, 2 조회 모드에서 편집 도구 숨김, 3 '자산 추가' 아이콘+글자, 4 내구연한 버튼 아이콘으로 유지.

### 12-1. 파일 소유 (겹치지 않게 — 자기 파일만 수정)
| 담당 | 파일 | 범위 |
|------|------|------|
| 에이전트 A (구조·스타일) | `templates/ITMA/index.html`, `templates/ITMA/sections/itma_page.html`, `static/css/itma.css` | 마크업·접근성 속성·스타일·반응형 (JS 로직 없음) |
| 에이전트 B (동작) | `static/js/itma-handler.js` | 렌더링·상태·이벤트·접근성 동적 속성 |
| 조정(메인) | 계획·로그·`DOCS/README.md`, `VERSION`, `CHANGELOG.md`, `AGENTS.md`, `templates/ITMA/{dashboard,dashboard_live,asset_form}.html`의 `?v=` | 통합 검증, 웹 컨테이너 재시작, 커밋 |
- 에이전트는 커밋·컨테이너 재시작·문서 수정을 하지 않는다. 다른 담당 파일이 필요하면 고치지 말고 보고한다.
- 편집은 Edit 도구로 한다(셸 sed·heredoc은 CRLF·역슬래시가 깨진 이력 있음). 저장 후 BOM 없음 확인.

### 12-2. DOM 규약 (A가 만들고 B가 사용)
**페이지 루트**
- 목록 카드 `div.content-card.itma-page`에 `id="itmaPageCard"` 추가. B가 `data-itma-mode="view|edit"`를 설정한다. A의 CSS는 `[data-itma-mode="view"] .itma-edit-only { display: none !important; }`와 수정 모드 강조(카드 위쪽 테두리 강조색)를 정의한다. 속성이 없을 때(초기)는 조회와 같게 취급한다.
- 시각적 제목은 삭제하되 `<h1 class="visually-hidden">자산 관리</h1>`를 남긴다(A, `index.html`).

**사업장 카드 (목록 카드 위, 페이지 맨 위)**
- `<section id="itmaSiteSection" class="itma-site-section" aria-label="사업장별 조회">` 안에 `<div id="itmaSiteTabs" class="itma-site-grid" role="tablist" aria-label="사업장별 조회"></div>`와 그 아래 `<button type="button" id="btnItmaSiteMore" class="itma-site-more" aria-controls="itmaSiteTabs" aria-expanded="false" hidden></button>`
- 더보기 버튼은 탭 목록(tablist) 안에 둘 수 없어(ARIA 구조) **그리드 바로 아래 오른쪽**에 둔다 → 4-2의 "마지막 칸" 대신 적용(로그 `결정`). 13개 이상일 때 숨김 수는 "실제 두 줄에 들어가는 카드 수" 기준.
- B가 렌더링하는 카드: `<button type="button" class="itma-site-card [is-all|is-none] [active]" role="tab" id="itmaSiteTab-<index>" data-site="..." aria-selected aria-controls="itmaTable" tabindex="0|-1" title="<전체 이름>">` 내부 `i.bi.itma-site-card-icon`(aria-hidden) · `span.itma-site-card-name` · `span.itma-site-card-count` · `span.itma-site-card-pct` · 선택 시 `i.bi.bi-check-circle-fill.itma-site-card-check`(aria-hidden). 숨김 카드는 `hidden` 속성.
- B가 `#itmaSiteTabs`에 `data-density="normal|compact"`(0~6 normal, 7개 이상 compact), `data-collapsed="true|false"` 설정. A의 CSS: normal = `minmax(150px,1fr)`·이름·건수·비율, compact = `minmax(120px,1fr)`·비율 숨김·글자 0.8rem, 576px 미만 2열, 긴 이름 줄바꿈 허용(카드 높이 자동). 선택 카드 = 테두리·배경 + 체크 아이콘, `:focus-visible` 표시.
- 목록 표 `#itmaTable`에 `aria-labelledby` 대상이 필요하면 B가 선택 카드 id로 설정.

**툴바 (목록 카드 본문 맨 위, `.itma-toolbar` 한 줄, 묶음 사이 구분선)**
| 묶음 | 요소 (기존 id 유지) |
|------|------|
| 모드 | `div#itmaModeSwitch.btn-group.itma-mode-switch[role=group][aria-label="화면 모드"]` 안에 `input.btn-check[type=radio][name=itmaMode]#itmaModeView[value=view]` + `label`("조회", `bi-eye`), `#itmaModeEdit[value=edit]` + `label`("수정", `bi-pencil`). 옆에 `span#itmaModeHint.itma-mode-hint[tabindex=0][hidden]`("수정 권한이 없습니다"), `span#itmaModeLive.visually-hidden[aria-live=polite]` |
| 보기 | 기존 대시보드 `btn-group`(링크 + 드롭다운 `.itma-dashboard-open-option` 그대로), `#btnOpenItmaDurability`, `#btnOpenItmaHistory` — `index.html`의 제목 영역에서 이동 |
| 편집 (`itma-edit-only`) | `#btnItmaAddRow`(아이콘+"자산 추가"), `#btnItmaSelectAll`, `#btnItmaBulkEdit` 안에 `span#itmaBulkEditCount.badge.itma-count-badge[hidden]`, `#btnItmaDeleteSelected` 안에 `span#itmaDeleteCount.badge.itma-count-badge[hidden]` |
| 파일 | `#btnOpenItmaUploadModal`(`itma-edit-only`), 다운로드 드롭다운(`#btnItmaDownloadSelected`, `#btnItmaDownloadAll`) |
| 필터 | `#btnItmaToggleFilters`(`aria-controls="itmaFilterRow"`, `aria-expanded`, "▽" 제거), `#btnItmaClearFilters`(`bi-funnel` + `bi-x`), `#btnItmaRefresh` |
| 컬럼 | 기존 `.itma-column-legend-wrap` 그대로 |
- 아이콘만 있는 버튼: 클래스 `itma-icon-btn`(최소 36×36px), `aria-label`(한국어) + `title` + `data-itma-tooltip`, 아이콘 `aria-hidden="true"`. **`data-bs-toggle="tooltip"`은 쓰지 않는다**(드롭다운 토글과 충돌) — B가 `[data-itma-tooltip]`에 Bootstrap Tooltip(`trigger: 'hover focus'`)을 초기화·정리한다.
- 일괄 수정·선택 삭제는 HTML `disabled`를 쓰지 않는다(비활성 사유를 키보드로 보여주기 위해). B가 `aria-disabled="true"` + `.disabled` 클래스 + 클릭 차단 + 툴팁 문구 변경으로 처리한다. A는 `.itma-icon-btn[aria-disabled="true"]` 흐림 스타일을 정의한다.
- 992px 미만 묶음 줄바꿈, 576px 미만 묶음 안 버튼도 줄바꿈, 모드 스위치는 첫 줄. 페이지 가로 스크롤 금지(표 안에서만).

**관리 열**
- B: `fixedColumnKeys`의 관리 열을 맨 끝 고정으로 처리하고 `renderActionCell()`이 아래를 렌더링한다. 기존 클릭 위임을 위해 클래스 유지.
  - 조회 가능 행: `button.btn.itma-row-icon-btn.itma-row-detail-btn[aria-label="<자산번호> 상세정보"]`(조회 모드 `bi-eye`, 수정 모드 `bi-card-list`)
  - 수정 모드 + 편집 가능 행: `a.btn.itma-row-icon-btn.itma-row-edit-btn[href="/itma/assets/<id>/edit"][aria-label="<자산번호> 수정"]`(`bi-pencil-square`)
- A의 CSS: `#itmaTable th[data-column="actions"], #itmaTable td[data-column="actions"], #itmaFilterRow th[data-column-key="actions"]`에 `position: sticky; right: 0;` 불투명 배경·왼쪽 그림자·`z-index`(헤더 > 본문), 너비 조회 약 56px / 수정 약 96px(`[data-itma-mode="edit"]`), `.itma-row-icon-btn` 32×32px 이상·간격 4px·`:focus-visible`.

**상세정보 모달 (`index.html`, A가 마크업 / B가 제어)**
- 본문 맨 위 `div#itmaDetailReadonlyNotice.alert.alert-secondary.py-2.small.d-none[role=status]`("조회 모드입니다. 수정하려면 목록 위의 '수정'을 선택하세요.")
- 하단(`modal-footer`) 저장 버튼 왼쪽에 `a#itmaDetailBaseInfoLink.btn.btn-sm.btn-outline-secondary.d-none`("기본·장비 정보 보기", `bi-box-arrow-up-right`) — B가 `href="/itma/assets/<id>/edit"`와 표시를 제어

## 11. 결과 (완료 시 작성)
- 실제 변경 파일: `templates/ITMA/index.html`, `templates/ITMA/sections/itma_page.html`, `static/css/itma.css`(에이전트 A), `static/js/itma-handler.js`(에이전트 B), `templates/ITMA/{asset_form,dashboard,dashboard_live}.html`(`?v=`), `AGENTS.md`, `VERSION`, `CHANGELOG.md`
- 작업 방식: 파일 단위로 에이전트 2개 병렬(12절 규약), 메인이 통합·검증·문서·커밋
- 계획 대비 달라진 점
  - '+N개 더보기'를 그리드 마지막 칸이 아닌 그리드 아래에 배치(ARIA tablist 구조)
  - 툴팁은 `data-itma-tooltip`(드롭다운 충돌 방지), 일괄 버튼은 `aria-disabled`(비활성 사유를 키보드로 확인)
  - 추가 수정: 목록 카드 닫는 태그 누락 오류, 미사용 `.itma-site-tab*` CSS 삭제, 관리 열 sticky 칸 테두리 비침(검증 중 발견), 강제 펼침 안내 누락(검증 중 발견), 삭제 후 삭제한 항목만 선택 해제
- 확정 버전: 1.5.0
- 남은 과제
  - 권한별 화면 확인(편집 그룹·조회 전용·미배정 계정), 혼합 권한 선택 시 배지·확인창·처리 건수 일치 화면 확인
  - (기존 문제) 소프트웨어·라이선스 자산 상세 모달에 저장 버튼이 없음(전용 저장 버튼이 템플릿에 없음) — 별도 계획
  - 내구연한 → 인증서 관리 전환 시 '내구연한' 아이콘 정리
