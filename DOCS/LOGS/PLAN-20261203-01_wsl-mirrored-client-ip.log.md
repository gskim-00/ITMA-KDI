# [PLAN-20261203-01] 작업 로그

- 계획 문서: `DOCS/ACTIVE/PLAN-20261203-01_wsl-mirrored-client-ip.md` (완료 후 `DOCS/COMPLETE/`)

| 일시 | 구분 | 내용 | 관련 파일 |
|------|------|------|----------|
| 2026-12-03 17:20 | 이슈 | 허용 IP 로그인 실패 확인: 계정 `123`(허용 `192.168.0.24/24`) 로그인 실패 4회 모두 인식 IP `172.19.0.1`, 최근 7일 접속 로그 IP 모두 `172.19.0.1`(Docker Desktop 네트워크 게이트웨이). 원인: Windows Docker Desktop이 원래 접속 IP를 바꿈. 추가 발견: Nginx `set_real_ip_from 10.0.0.0/8·192.168.0.0/16`이 사내망 헤더 조작으로 IP 제한 우회 가능 | `utils/helpers.py`, `infra/nginx/templates/default.https.conf.template` |
| 2026-12-03 17:34 | 시작 | 사용자 요청(WSL2 Ubuntu + Docker Engine + mirrored 네트워크로 테스트). 현재 환경 확인(WSL 2.6.3, Ubuntu 24.04 systemd, Ubuntu의 docker는 Docker Desktop 링크, `.wslconfig` 없음, 터미널 관리자 아님) 후 단계별 계획 작성, 상태 계획. 시스템 설정 변경 없음 | `DOCS/ACTIVE/PLAN-20261203-01_wsl-mirrored-client-ip.md` |
