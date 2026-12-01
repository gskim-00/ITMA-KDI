-- 2026-12-01 자산번호(asset_id)를 내부 자산 코드(asset_code, ITMA-0000)와 통일 ([PLAN-20261125-02] 2-4)
-- 실행 전 DB 백업 필수. 재실행 안전(이미 같은 값인 자산은 변경 없음).
-- 앱(_ensure_itma_table)도 같은 보정을 하지만, 이 스크립트는 바뀌는 자산의 이전 값을 변경 이력에 남긴다.

BEGIN;

-- 1) 다른 값이 들어 있던 자산번호는 변경 이력에 이전 값 기록 (빈칸 → 코드는 기록 생략)
INSERT INTO itma_asset_history (asset_id, action, changed_column, before_value, after_value, actor, created_at)
SELECT a.id, 'update', 'asset_id', a.asset_id, a.asset_code, '시스템(자산번호 통일)', CURRENT_TIMESTAMP
FROM itma_assets a
WHERE COALESCE(a.asset_code, '') <> ''
  AND COALESCE(a.asset_id, '') <> ''
  AND a.asset_id <> a.asset_code;

-- 2) 자산번호 = 내부 자산 코드
UPDATE itma_assets a
SET asset_id = a.asset_code
WHERE COALESCE(a.asset_code, '') <> ''
  AND a.asset_id IS DISTINCT FROM a.asset_code
  AND NOT EXISTS (
      SELECT 1 FROM itma_assets other
      WHERE other.id <> a.id AND other.asset_id = a.asset_code
  );

-- 3) 확인: 남은 불일치 건수 (0이어야 함)
SELECT count(*) AS mismatched
FROM itma_assets
WHERE COALESCE(asset_code, '') <> '' AND asset_id IS DISTINCT FROM asset_code;

COMMIT;
