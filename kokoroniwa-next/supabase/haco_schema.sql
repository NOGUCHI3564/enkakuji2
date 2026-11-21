-- ============================================================================
-- Haco（ハコ）専用 Supabase スキーマ定義
-- 既存アプリのテーブルとは `haco_` プレフィックスで完全に論理分離する。
-- 原則: ユーザーの日記本文・悩みテキスト・AI会話ログは一切保存しない（Zero-Knowledge）。
-- ============================================================================

-- 1. 法人・団体マスタ (B2B健康経営・復職支援・自治体)
CREATE TABLE IF NOT EXISTS public.haco_orgs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  plan_tier TEXT NOT NULL DEFAULT 'poc' CHECK (plan_tier IN ('poc', 'standard', 'enterprise')),
  max_seats INTEGER NOT NULL DEFAULT 50,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 2. 導入QR・招待コード (qr-yado / 法人配布 / LPチャネル識別用)
CREATE TABLE IF NOT EXISTS public.haco_invites (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  org_id UUID REFERENCES public.haco_orgs(id) ON DELETE SET NULL,
  channel_type TEXT NOT NULL CHECK (channel_type IN ('b2c_lp', 'temple_qr', 'b2b_hr', 'kids_csr')),
  code TEXT NOT NULL UNIQUE,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 3. Stage-Gate PoC検証用 匿名イベントログ (テキスト本文・個人IDは一切含まない)
CREATE TABLE IF NOT EXISTS public.haco_poc_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  anon_device_hash TEXT NOT NULL,
  channel_type TEXT NOT NULL DEFAULT 'b2c_lp',
  mode_used TEXT NOT NULL CHECK (mode_used IN ('garden', 'todoku', 'council', 'hiraku', 'kids', 'care_card')),
  event_name TEXT NOT NULL CHECK (event_name IN ('onboarding_done', 'first_stone', 'ai_session', 'day7_active', 'day30_active', 'care_card_issued')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 4. 本人明示承認済みの「職場配慮カード」(復職ナビ)
--    ※ 日々の日記や匿名IDとは一切紐付けず、期限付き共有トークンでのみアクセスする
CREATE TABLE IF NOT EXISTS public.haco_care_cards (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  share_token TEXT NOT NULL UNIQUE,
  card_payload_json JSONB NOT NULL,
  expires_at TIMESTAMPTZ NOT NULL DEFAULT (now() + interval '14 days'),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 5. B2B 客観ROI照合テーブル (Backfull原理: 心理スコアは保存せず勤怠・離職率等の客観指標のみ記録)
CREATE TABLE IF NOT EXISTS public.haco_backfull_metrics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  org_id UUID NOT NULL REFERENCES public.haco_orgs(id) ON DELETE CASCADE,
  period_month TEXT NOT NULL, -- YYYY-MM
  active_user_count INTEGER NOT NULL DEFAULT 0,
  absence_rate NUMERIC(5,2),
  turnover_rate NUMERIC(5,2),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (org_id, period_month)
);

-- ============================================================================
-- RLS (Row Level Security) 設定
-- ============================================================================
ALTER TABLE public.haco_orgs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.haco_invites ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.haco_poc_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.haco_care_cards ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.haco_backfull_metrics ENABLE ROW LEVEL SECURITY;

-- PoC匿名イベントはクライアントからINSERTのみ許可（他者のデータ閲覧は完全禁止）
DROP POLICY IF EXISTS "haco_poc_events_insert_anon" ON public.haco_poc_events;
CREATE POLICY "haco_poc_events_insert_anon"
  ON public.haco_poc_events
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- 招待コードは有効なコードの照会のみ許可
DROP POLICY IF EXISTS "haco_invites_select_active" ON public.haco_invites;
CREATE POLICY "haco_invites_select_active"
  ON public.haco_invites
  FOR SELECT
  TO anon, authenticated
  USING (is_active = true);

-- 配慮カードは Edge Function (service_role) 経由またはトークン指定で管理
DROP POLICY IF EXISTS "haco_care_cards_insert_anon" ON public.haco_care_cards;
CREATE POLICY "haco_care_cards_insert_anon"
  ON public.haco_care_cards
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);
