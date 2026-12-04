# [PLAN-20261203-01] 작업 로그

- 계획 문서: `DOCS/ACTIVE/PLAN-20261203-01_wsl-mirrored-client-ip.md` (완료 후 `DOCS/COMPLETE/`)

| 일시 | 구분 | 내용 | 관련 파일 |
|------|------|------|----------|
| 2026-12-03 17:20 | 이슈 | 허용 IP 로그인 실패 확인: 계정 `123`(허용 `192.168.0.24/24`) 로그인 실패 4회 모두 인식 IP `172.19.0.1`, 최근 7일 접속 로그 IP 모두 `172.19.0.1`(Docker Desktop 네트워크 게이트웨이). 원인: Windows Docker Desktop이 원래 접속 IP를 바꿈. 추가 발견: Nginx `set_real_ip_from 10.0.0.0/8·192.168.0.0/16`이 사내망 헤더 조작으로 IP 제한 우회 가능 | `utils/helpers.py`, `infra/nginx/templates/default.https.conf.template` |
| 2026-12-03 17:34 | 시작 | 사용자 요청(WSL2 Ubuntu + Docker Engine + mirrored 네트워크로 테스트). 현재 환경 확인(WSL 2.6.3, Ubuntu 24.04 systemd, Ubuntu의 docker는 Docker Desktop 링크, `.wslconfig` 없음, 터미널 관리자 아님) 후 단계별 계획 작성, 상태 계획. 시스템 설정 변경 없음 | `DOCS/ACTIVE/PLAN-20261203-01_wsl-mirrored-client-ip.md` |
| 2026-12-03 17:35 | 시작 | 사용자 승인("진행"). 확인 사항 1~4 동의로 간주, 1단계 시작. 상태 진행중 | |
| 2026-12-03 17:44 | 수정 | [1-1] `%USERPROFILE%\.wslconfig` 생성(`networkingMode=mirrored`), `wsl --shutdown`, Docker Desktop 재시작 — ITMA 컨테이너 3개 정상 기동, `https://localhost:30443/login` 200 | `%USERPROFILE%\.wslconfig` |
| 2026-12-03 17:44 | 이슈 | mirrored 모드에서 Docker Desktop이 Windows 30080·30443 포트를 열지 않음 → `192.168.0.39`·`172.16.3.100`으로 ITMA 접속 불가(이 PC의 localhost만 가능). **다른 PC에서 ITMA 접속 중단 상태** | |
| 2026-12-03 17:44 | 결정 | [1-2] Hyper-V 방화벽(WSL) `Enabled: False`(규칙 미적용) 확인 → 방화벽 규칙 추가 없이 먼저 시험 | |
| 2026-12-03 17:44 | 수정 | [1-3] Ubuntu 테스트 서버 실행(포트 31999, 접속 IP 표시·기록 `/tmp/ipecho.log`). Ubuntu에 `192.168.0.39/24` 할당 확인(mirrored 동작). 이 PC localhost 접속 시 `127.0.0.1`, 이 PC에서 자기 LAN IP로 접속은 응답 없음 → 다른 기기 확인 대기 | |
| 2026-12-03 17:55 | 검증 | [1-3] 다른 PC(192.168.0.24)에서 `http://192.168.0.39:31999` 접속 → 테스트 서버가 `192.168.0.24`로 인식(화면·`/tmp/ipecho.log`). **mirrored 모드에서 실제 접속 IP 전달 확인, 1단계 성공**. 방화벽 규칙 추가 불필요 | |
| 2026-12-03 17:58 | 이슈 | [2-1] 사용자가 Docker Desktop WSL integration 해제·재시작 후 ITMA 컨테이너 3개가 목록에서 사라짐(원인 미확인). DB 볼륨 `project_flask_itma_v11_postgres_data`(63.9MB)는 보존 확인 | |
| 2026-12-03 17:58 | 수정 | `docker compose up -d`로 ITMA 재생성(같은 프로젝트·같은 DB 볼륨) → 3개 정상, `/login` 200, 데이터 확인(자산 6·사용자 4·감사 로그 17:53까지) | `docker-compose.yml` |
| 2026-12-03 17:58 | 검증 | [2-1] Ubuntu의 `docker`가 Docker Desktop에 연결되지 않음 확인(integration 해제 완료) | |
| 2026-12-03 17:59 | 수정 | [2-1] Ubuntu에 Docker Engine 설치(공식 저장소, noble): engine 29.10.1, Compose v5.3.1, systemd 서비스 active, `user` 계정 docker 그룹 추가. Docker Desktop 연결 링크 `/usr/bin/docker` 제거 | Ubuntu `/etc/apt/sources.list.d/docker.list` |
| 2026-12-03 17:59 | 수정 | [2-2] 테스트 컨테이너 `ipecho`(python:3-alpine, `-p 31998:31999`) 실행 — 다른 기기 접속 확인 대기. Docker Desktop ITMA는 영향 없음(`/login` 200) | |
| 2026-12-04 09:56 | 이슈 | 사용자 "31998 접속 불가" 보고. 확인 결과 밤사이 WSL 전체 중지(Ubuntu·docker-desktop Stopped), `ipecho` 컨테이너 종료(재시작 정책 없음). WSL은 열린 세션이 없으면 배포판을 자동 종료함 | |
| 2026-12-04 09:56 | 수정 | `ipecho` 재실행(`--restart unless-stopped`), Ubuntu 유지용 백그라운드 세션(`sleep infinity`) 실행. 이 PC localhost에서 31998 접속 시 `172.17.0.1`(docker0, 로컬 접속은 Docker 프록시 경유 — 예상된 값). 다른 기기 확인 재요청. Docker Desktop(ITMA)은 중지 상태 그대로 둠 | |
| 2026-12-04 09:56 | 결정 | 3단계 진행 시 WSL 자동 종료 대책 필요(`.wslconfig` 유휴 종료 해제 또는 Windows 시작 시 Ubuntu 자동 실행) — 계획 보완 예정 | |
| 2026-12-04 09:57 | 검증 | [2-2] 다른 기기(192.168.0.56)에서 `http://192.168.0.39:31998` 접속 → Docker 컨테이너가 `192.168.0.56`으로 인식(화면·컨테이너 로그). **Docker Engine 포트 공개(-p)를 거쳐도 실제 IP 유지, 2단계 성공**. 같은 PC localhost 접속은 `172.17.0.1` | |
| 2026-12-04 09:59 | 결정 | 사용자 지시: 목적은 사용자 계정 IP 필터 동작 테스트이므로 DB 백업·복원 생략, Ubuntu Docker Engine에 **새 DB**로 ITMA만 실행(초기 관리자 계정 자동 생성). Docker Desktop은 중지 상태 유지, 기존 DB 볼륨은 손대지 않음. 3-1(백업)·DB 복원 단계 생략 | `DOCS/ACTIVE/PLAN-20261203-01_wsl-mirrored-client-ip.md` |
| 2026-12-04 10:01 | 수정 | [3-2] Ubuntu Docker Engine에서 `docker compose up -d --build`(프로젝트 폴더 `/mnt/c/...` 그대로 사용, 새 DB 볼륨) → web·db·nginx 3개 정상, `https://localhost:30443/login` 200(Windows·Ubuntu 모두). 새 DB 계정은 초기 관리자 `admin` 1개. 테스트 컨테이너 `ipecho` 삭제 | `docker-compose.yml` |
| 2026-12-04 10:18 | 검증 | [3-3] 사용자 IP 필터 테스트 완료 보고("테스트 완료") — 실제 접속 IP로 계정별 허용 IP 동작 확인(사용자 확인) | |
| 2026-12-04 10:18 | 롤백 | 사용자 지시("원복"). 이번 계획은 코드 변경 없음 → 실행 환경 원복: Ubuntu 테스트 ITMA `docker compose down`(-v 미사용), Docker Engine·저장소 설정·`/var/lib/docker`(테스트 DB 포함) 삭제, 테스트 파일 삭제, 유지용 세션 종료, `%USERPROFILE%\.wslconfig` 삭제, `wsl --shutdown`. Docker Desktop 재실행 중 | `%USERPROFILE%\.wslconfig` |
| 2026-12-04 10:18 | 검증 | 원복 확인: `.wslconfig` 없음, Docker Desktop(desktop-linux)에서 기존 DB 볼륨으로 ITMA 3개 정상, `https://localhost:30443`·`https://192.168.0.39:30443` 200(다른 PC 접속 복구), 자산 6·계정 4(123·admin·jin·test) | |
| 2026-12-04 10:18 | 완료 | COMPLETE로 이동. 코드·버전 변경 없음. 결론: 실제 IP가 전달되는 환경에서 IP 필터 정상, 운영은 Linux 서버 권장 | `DOCS/COMPLETE/PLAN-20261203-01_wsl-mirrored-client-ip.md` |
