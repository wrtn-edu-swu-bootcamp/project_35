-- 가족 약 복용 안전 관리 서비스 - 데이터베이스 스키마
-- Vercel Postgres (PostgreSQL) 용

-- ============================================
-- ENUMS
-- ============================================

CREATE TYPE medication_source AS ENUM ('OFFICIAL_API', 'USER_INPUT');
CREATE TYPE report_type AS ENUM ('DRUG_NAME', 'INGREDIENTS', 'WARNINGS', 'OTHER');
CREATE TYPE report_status AS ENUM ('OPEN', 'TRIAGED', 'RESOLVED', 'REJECTED');
CREATE TYPE access_action AS ENUM ('VIEW_SHARED_MED', 'VIEW_QUICK_CHECK_RESULT');

-- ============================================
-- USERS & AUTH (next-auth 호환)
-- ============================================

CREATE TABLE users (
  id TEXT PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  email_verified TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE accounts (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  type TEXT NOT NULL,
  provider TEXT NOT NULL,
  provider_account_id TEXT NOT NULL,
  refresh_token TEXT,
  access_token TEXT,
  expires_at INTEGER,
  token_type TEXT,
  scope TEXT,
  id_token TEXT,
  session_state TEXT,
  UNIQUE(provider, provider_account_id)
);
CREATE INDEX idx_accounts_user_id ON accounts(user_id);

CREATE TABLE sessions (
  id TEXT PRIMARY KEY,
  session_token TEXT UNIQUE NOT NULL,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  expires TIMESTAMPTZ NOT NULL
);
CREATE INDEX idx_sessions_user_id ON sessions(user_id);

CREATE TABLE verification_tokens (
  identifier TEXT NOT NULL,
  token TEXT UNIQUE NOT NULL,
  expires TIMESTAMPTZ NOT NULL,
  PRIMARY KEY(identifier, token)
);

-- ============================================
-- PROFILES
-- ============================================

CREATE TABLE profiles (
  id TEXT PRIMARY KEY,
  user_id TEXT UNIQUE NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  nickname TEXT NOT NULL,
  image_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================
-- FAMILY GROUPS
-- ============================================

CREATE TABLE family_groups (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  owner_user_id TEXT NOT NULL REFERENCES users(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX idx_family_groups_owner ON family_groups(owner_user_id);

CREATE TABLE group_members (
  id TEXT PRIMARY KEY,
  group_id TEXT NOT NULL REFERENCES family_groups(id) ON DELETE CASCADE,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  joined_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  left_at TIMESTAMPTZ,
  UNIQUE(group_id, user_id)
);
CREATE INDEX idx_group_members_user_id ON group_members(user_id);
CREATE INDEX idx_group_members_group_id ON group_members(group_id);

CREATE TABLE invites (
  id TEXT PRIMARY KEY,
  group_id TEXT NOT NULL REFERENCES family_groups(id) ON DELETE CASCADE,
  created_by_user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  token_hash TEXT UNIQUE NOT NULL,
  expires_at TIMESTAMPTZ NOT NULL,
  revoked_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX idx_invites_group_id ON invites(group_id);
CREATE INDEX idx_invites_created_by ON invites(created_by_user_id);

-- ============================================
-- DRUG CATALOG (공식 약품 데이터)
-- ============================================

CREATE TABLE drug_catalog (
  id TEXT PRIMARY KEY,
  product_code TEXT UNIQUE,
  name TEXT NOT NULL,
  source_name TEXT NOT NULL,
  source_updated_at TIMESTAMPTZ,
  fetched_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE ingredients (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  normalized_key TEXT UNIQUE NOT NULL
);

CREATE TABLE drug_catalog_ingredients (
  id TEXT PRIMARY KEY,
  drug_catalog_id TEXT NOT NULL REFERENCES drug_catalog(id) ON DELETE CASCADE,
  ingredient_id TEXT NOT NULL REFERENCES ingredients(id) ON DELETE CASCADE,
  amount_text TEXT,
  UNIQUE(drug_catalog_id, ingredient_id)
);
CREATE INDEX idx_drug_catalog_ingredients_ingredient ON drug_catalog_ingredients(ingredient_id);

CREATE TABLE drug_aliases (
  id TEXT PRIMARY KEY,
  drug_catalog_id TEXT NOT NULL REFERENCES drug_catalog(id) ON DELETE CASCADE,
  alias TEXT NOT NULL,
  normalized_alias TEXT NOT NULL
);
CREATE INDEX idx_drug_aliases_normalized ON drug_aliases(normalized_alias);

-- ============================================
-- INTERACTION RULES (상호작용 규칙)
-- ============================================

CREATE TABLE interaction_rules (
  id TEXT PRIMARY KEY,
  ingredient_a_id TEXT NOT NULL REFERENCES ingredients(id) ON DELETE CASCADE,
  ingredient_b_id TEXT NOT NULL REFERENCES ingredients(id) ON DELETE CASCADE,
  severity TEXT NOT NULL,
  evidence_source TEXT NOT NULL,
  note TEXT,
  active BOOLEAN NOT NULL DEFAULT TRUE,
  UNIQUE(ingredient_a_id, ingredient_b_id)
);
CREATE INDEX idx_interaction_rules_active ON interaction_rules(active);

-- ============================================
-- MEDICATIONS (사용자 등록 약)
-- ============================================

CREATE TABLE medications (
  id TEXT PRIMARY KEY,
  owner_user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  display_name TEXT NOT NULL,
  source medication_source NOT NULL,
  drug_catalog_id TEXT REFERENCES drug_catalog(id) ON DELETE SET NULL,
  user_input_ingredients_text TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX idx_medications_owner ON medications(owner_user_id);
CREATE INDEX idx_medications_drug_catalog ON medications(drug_catalog_id);

CREATE TABLE medication_shares (
  id TEXT PRIMARY KEY,
  medication_id TEXT NOT NULL REFERENCES medications(id) ON DELETE CASCADE,
  shared_to_member_id TEXT NOT NULL REFERENCES group_members(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  revoked_at TIMESTAMPTZ,
  UNIQUE(medication_id, shared_to_member_id)
);
CREATE INDEX idx_medication_shares_member ON medication_shares(shared_to_member_id);

-- ============================================
-- REPORTS (오류 신고)
-- ============================================

CREATE TABLE report_issues (
  id TEXT PRIMARY KEY,
  reporter_user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  report_type report_type NOT NULL,
  message TEXT NOT NULL,
  medication_id TEXT REFERENCES medications(id) ON DELETE SET NULL,
  drug_catalog_id TEXT REFERENCES drug_catalog(id) ON DELETE SET NULL,
  attachment_url TEXT,
  status report_status NOT NULL DEFAULT 'OPEN',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX idx_report_issues_status ON report_issues(status);
CREATE INDEX idx_report_issues_reporter ON report_issues(reporter_user_id);

-- ============================================
-- ACCESS LOGS (감사 로그)
-- ============================================

CREATE TABLE access_logs (
  id TEXT PRIMARY KEY,
  viewer_user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  target_member_id TEXT NOT NULL REFERENCES group_members(id) ON DELETE CASCADE,
  action access_action NOT NULL,
  medication_id TEXT REFERENCES medications(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX idx_access_logs_viewer ON access_logs(viewer_user_id);
CREATE INDEX idx_access_logs_target ON access_logs(target_member_id);
CREATE INDEX idx_access_logs_created ON access_logs(created_at);

-- ============================================
-- UPDATED_AT 트리거 함수
-- ============================================

CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- updated_at 자동 갱신 트리거
CREATE TRIGGER tr_users_updated_at BEFORE UPDATE ON users FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER tr_profiles_updated_at BEFORE UPDATE ON profiles FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER tr_family_groups_updated_at BEFORE UPDATE ON family_groups FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER tr_drug_catalog_updated_at BEFORE UPDATE ON drug_catalog FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER tr_medications_updated_at BEFORE UPDATE ON medications FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER tr_report_issues_updated_at BEFORE UPDATE ON report_issues FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
