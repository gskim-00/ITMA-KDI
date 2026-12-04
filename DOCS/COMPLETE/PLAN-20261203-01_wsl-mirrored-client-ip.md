# [PLAN-20261203-01] WSL2 mirrored 네트워크 + Docker Engine으로 실제 접속 IP 인식 테스트

| 항목 | 내용 |
|------|------|
| 상태 | 완료 |
| 작성일 | 2026-12-03 17:34 |
| 완료일 | 2026-12-04 |
| 요청자 | 사용자 |
| 대상 버전 | 없음 (실행 환경 테스트 — 코드·버전 변경 없음. 결과에 따라 후속 계획에서 Nginx 설정 등 변경) |
| 작업 로그 | `DOCS/LOGS/PLAN-20261203-01_wsl-mirrored-client-ip.log.md` |

## 1. 배경 및 목적
- 사용자별 허용 IP를 설정해도 로그인이 막힘. 확인 결과 서버가 모든 접속을 Docker Desktop 게이트웨이 `172.19.0.1`로 인식(최근 7일 접속 로그·로그인 실패 기록 모두 `172.19.0.1`)
- 원인: Windows Docker Desktop은 외부 접속을 대신 받아 넘기는 구조라 원래 IP가 사라짐
- 목적: Docker Desktop 대신 **WSL2 Ubuntu에 Docker Engine**을 설치하고 **WSL mirrored 네트워크 모드**를 켜서, 다른 PC에서 접속한 실제 IP가 ITMA에 인식되는지 확인

## 2. 현재 환경 (2026-12-03 확인)
| 항목 | 값 |
|------|-----|
| Windows | 11 Home, 빌드 26200 (mirrored 모드 지원: 22H2 이상) |
| WSL | 2.6.3, 커널 6.6.87.2 |
| WSL 배포판 | `Ubuntu`(24.04.4, 중지, systemd 켜짐), `docker-desktop`(실행 중) |
| Ubuntu의 `docker` | Docker Desktop 연결 링크(`/mnt/wsl/docker-desktop/...`) — Docker Engine 미설치 |
| `.wslconfig` | 없음 |
| Docker Desktop | 29.7.2, ITMA 실행 중(포트 30080·30443·5432 사용) |
| 이 PC IP | Wi-Fi `192.168.0.39/24`, 이더넷 `172.16.3.100/24` |
| 작업 터미널 권한 | 일반 사용자(관리자 아님) → 방화벽 설정은 사용자가 관리자 PowerShell에서 실행 |

## 3. 작업 범위
### 포함 (단계별 — 각 단계 결과 확인 후 다음 단계)
**1단계: mirrored 모드로 IP 전달 가능 여부만 확인 (ITMA 영향 최소)**
1. `%USERPROFILE%\.wslconfig` 생성
   ```ini
   [wsl2]
   networkingMode=mirrored
   ```
2. `wsl --shutdown` 후 재시작 — **Docker Desktop도 같이 멈춤 → ITMA 잠시 중단**. Docker Desktop 재시작 후 ITMA가 다시 뜨는지 확인(Docker Desktop은 mirrored 모드를 공식 지원하지 않아 영향 확인 필요)
3. WSL 들어오는 접속 허용 (Hyper-V 방화벽) — **관리자 PowerShell에서 사용자가 실행**, 테스트 포트만 허용
   ```powershell
   New-NetFirewallHyperVRule -Name ITMA-WSL-Test -DisplayName "ITMA WSL test" -Direction Inbound -VMCreatorId '{40E0AC32-46A5-438A-A0B2-2B479E8F2E90}' -Protocol TCP -LocalPorts 31999
   ```
4. Ubuntu에서 Docker 없이 간단한 테스트 서버(포트 31999, 접속한 IP를 화면에 표시) 실행
5. **다른 PC(또는 같은 Wi-Fi의 휴대폰)**에서 `http://192.168.0.39:31999` 접속 → 표시된 IP가 그 기기의 실제 IP인지 확인
   - 실제 IP면 2단계 진행, `172.x`·`127.x` 등이면 중단하고 원상복구(9번)

**2단계: Ubuntu에 Docker Engine 설치 후 같은 확인**
1. Docker Desktop 설정 › Resources › WSL integration에서 `Ubuntu` 연결 끄기(Ubuntu의 `docker` 링크 해제)
2. Ubuntu에 Docker 공식 저장소로 Docker Engine·Compose 플러그인 설치(`docker-ce`, `docker-compose-plugin`), 사용자 계정을 `docker` 그룹에 추가
3. 테스트 컨테이너(포트 31999 공개)로 1단계 5번과 같은 확인 — Docker를 거쳐도 실제 IP가 보이는지
   - 보이지 않으면 Nginx 컨테이너 `network_mode: host` 방식 시험(후속 계획)

**3단계: ITMA를 Ubuntu Docker Engine으로 옮겨 실행 (2단계 성공 시)**
1. **DB 백업**: 현재(Docker Desktop) DB를 `pg_dump`로 `backups/`에 저장
2. Docker Desktop의 ITMA 중지: `docker compose down` (**`-v` 사용 금지**, DB 볼륨 보존 — 되돌릴 때 그대로 사용)
3. Ubuntu에서 같은 프로젝트 폴더(`/mnt/c/Users/user/Desktop/ITMA/Project_flask_ITMA_V1.1`)로 `docker compose up -d --build`
4. 새 DB에 백업 복원, 로그인·자산 목록 확인
5. Hyper-V 방화벽에 30080·30443 허용(관리자 PowerShell, 사용자 실행)
6. 다른 PC에서 `https://192.168.0.39:30443` 로그인 → 관리자 › 접속 로그에 그 PC의 실제 IP 확인 → 계정 `123`(허용 IP `192.168.0.24/24`)으로 허용 IP 로그인 성공·차단 확인
### 제외
- 코드 수정(Nginx `set_real_ip_from` 정리, IP 진단 표시 등)은 결과를 보고 별도 계획
- Docker Desktop 삭제(테스트 기간에는 유지 — 되돌리기용)

## 4. 영향 범위
| 대상 | 변경 | 비고 |
|------|------|------|
| `%USERPROFILE%\.wslconfig` | 신규 | WSL 전체(Docker Desktop 포함)에 적용 |
| Windows Hyper-V 방화벽 | 규칙 추가(테스트 포트, 이후 30080·30443) | 관리자 권한 필요 — 사용자가 실행 |
| WSL `Ubuntu` | Docker Engine 설치 | Docker Desktop 연결 해제 |
| Docker Desktop | 1단계: 재시작 / 3단계: ITMA 중지(볼륨 보존) | |
| 프로젝트 코드 | 변경 없음 | |

## 5. 작업 단계
- [x] 1-1. `.wslconfig` mirrored 설정, WSL 재시작, Docker Desktop·ITMA 정상 확인
- [x] 1-2. Hyper-V 방화벽 테스트 포트 허용 (사용자, 관리자 PowerShell) — 불필요: WSL Hyper-V 방화벽 미적용(`Enabled: False`) 상태라 규칙 없이 접속됨
- [x] 1-3. Ubuntu 테스트 서버 → 다른 기기 접속으로 실제 IP 확인
- [x] 2-1. Docker Desktop의 Ubuntu 연결 해제, Docker Engine 설치
- [x] 2-2. 테스트 컨테이너로 실제 IP 확인
- [x] 3-1. ~~DB 백업~~ 생략(사용자 지시: IP 필터 테스트용 새 DB 사용), Docker Desktop ITMA 중지 상태(볼륨 보존)
- [x] 3-2. Ubuntu Docker Engine으로 ITMA 실행(새 DB, 복원 생략)
- [x] 3-3. 다른 PC에서 접속 로그 IP·허용 IP 로그인 확인 (사용자 확인, 방화벽 규칙 불필요)
- [x] 4. 결과 정리, 후속 계획(Nginx 신뢰 대역 등) 제안

## 6. DB 변경
- 스키마 변경 없음. 3단계에서 새 Docker Engine의 DB로 백업 복원(원래 Docker Desktop 볼륨은 그대로 보존)

## 7. 위험 요소 및 복구 방법
- **ITMA 중단**: 1단계 WSL 재시작(수십 초~수 분), 3단계 실행 환경 전환 동안 접속 불가
- **Docker Desktop 영향**: mirrored 모드는 Docker Desktop 공식 지원 대상이 아니어서 포트 연결이 안 될 수 있음 → 확인 후 문제 있으면 즉시 `.wslconfig` 삭제·재시작
- **같은 포트 충돌**: Docker Desktop과 Ubuntu Docker Engine이 동시에 30080·30443·5432를 쓰면 충돌 → 한쪽만 실행
- **데이터**: 3단계 전 DB 백업, 원래 볼륨 보존(`down -v` 금지)
- **방화벽**: 허용 규칙은 필요한 포트만, 테스트 후 `Remove-NetFirewallHyperVRule -Name ITMA-WSL-Test`로 삭제
- **원상복구 절차**
  1. Ubuntu: `docker compose down`(사용 중이면)
  2. `%USERPROFILE%\.wslconfig` 삭제(또는 `networkingMode` 줄 삭제) → `wsl --shutdown`
  3. Docker Desktop 실행, WSL integration에서 Ubuntu 다시 켜기(원하면)
  4. 프로젝트 폴더에서 `docker compose up -d` → 기존 DB 볼륨으로 원래대로 실행
  5. 추가한 Hyper-V 방화벽 규칙 삭제

## 8. 검증 방법
- [x] 1단계: 다른 기기 접속 시 테스트 서버에 그 기기의 실제 IP 표시
- [x] 2단계: Docker 컨테이너에서도 실제 IP 표시
- [x] 3단계: 접속 로그에 실제 IP, 허용 IP 계정 로그인 성공(허용 대역)·실패(다른 대역), 자산 데이터·로그인 정상
- [x] 이 PC 자신에서 `localhost`로 접속하면 어떤 IP로 보이는지 기록(참고)

## 9. 착수 전 확인 사항 (사용자 결정 필요)
1. **테스트 중 ITMA 중단 허용** — 1단계 재시작, 3단계 전환 때 접속이 끊김
2. **테스트용 다른 기기** — 같은 네트워크(192.168.0.x)의 다른 PC나 휴대폰이 있는지 (이 PC 자신의 접속으로는 확인 불가)
3. **관리자 PowerShell 실행** — 방화벽 규칙 명령은 사용자가 직접 실행 (명령은 그때 안내)
4. **Docker Desktop의 Ubuntu 연결 해제(2단계)** — Ubuntu 터미널에서 Docker Desktop의 `docker` 명령을 더 이상 쓰지 않게 됨

## 10. 결과 (완료 시 작성)
- 단계별 결과
  - 1단계(mirrored + Ubuntu 직접 실행): 다른 PC `192.168.0.24` → 그대로 인식 ✅
  - 2단계(mirrored + Ubuntu Docker Engine 컨테이너, `-p` 포트 공개): 다른 기기 `192.168.0.56` → 그대로 인식 ✅
  - 3단계(ITMA를 Ubuntu Docker Engine에서 새 DB로 실행): 사용자가 다른 PC로 계정별 허용 IP 로그인 동작 확인 ✅
  - 참고: 이 PC 자신에서 접속하면 Docker 내부 주소(`127.0.0.1`·`172.17.0.1`)로 보임
- 계획 대비 달라진 점
  - Hyper-V 방화벽 규칙 불필요(WSL Hyper-V 방화벽 미적용 상태)
  - 3단계 DB 백업·복원 생략(사용자 지시: IP 필터 테스트용 새 DB)
  - 이슈: mirrored 모드에서 Docker Desktop이 Windows 포트를 열지 않아 다른 PC의 ITMA 접속이 끊김 / WSL 유휴 시 Ubuntu 자동 종료로 테스트 서버 중지 / Docker Desktop 재시작 후 ITMA 컨테이너가 사라져 재생성(DB 볼륨은 보존)
  - 테스트 완료 후 사용자 지시로 **전체 원복**: Ubuntu Docker Engine·테스트 DB·테스트 파일 삭제, `.wslconfig` 삭제, Docker Desktop + 기존 DB로 ITMA 재실행(다른 PC 접속 `192.168.0.39:30443` 200, 자산 6·계정 4 확인)
- 결론(운영 권장 구성)
  - Windows Docker Desktop에서는 실제 접속 IP를 받을 수 없어 계정별 허용 IP·전역 IP 필터가 동작하지 않음
  - 실제 IP가 전달되는 환경(Linux 서버의 Docker Engine, 또는 WSL mirrored + Docker Engine)에서는 코드 수정 없이 정상 동작
  - 운영은 Linux 서버 + Docker Engine 권장. WSL 방식은 Windows 사용자 로그인 후에만 동작·유휴 시 자동 종료 대책 필요
- 남은 과제
  - Nginx `set_real_ip_from 10.0.0.0/8`·`192.168.0.0/16` 정리(사내망 헤더 조작으로 IP 제한 우회 가능) — 별도 계획
  - (선택) 관리자 화면에 '서버가 인식한 접속 IP' 표시 등 진단 기능 — 별도 계획
  - Docker Desktop › WSL integration의 Ubuntu 연결은 꺼진 상태 — 필요하면 사용자가 다시 켬
