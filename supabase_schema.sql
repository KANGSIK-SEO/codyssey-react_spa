-- Supabase SQL 에디터에서 실행
-- items 테이블 + RLS 비활성 (학습 단계). 운영 시 RLS + auth 정책 필수.
create table if not exists items (
  id bigserial primary key,
  title text not null,
  body text default '',
  created_at timestamptz default now()
);

-- 학습 단계: anon에 모든 권한 (운영 금지)
alter table items disable row level security;
