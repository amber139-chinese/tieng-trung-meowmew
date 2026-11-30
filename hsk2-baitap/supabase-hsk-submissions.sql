-- ============================================================
-- HSK submissions + admin_users (Supabase)
-- Chạy trong SQL Editor của project Supabase đang dùng.
-- ============================================================

-- 1) Bảng lưu bài nộp (HSK1 / HSK2 dùng chung)
create table if not exists public.hsk_submissions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  course text not null default 'HSK2',
  lesson int not null,
  lesson_title text,
  student_name text not null,
  class_name text,
  score int not null,
  total int not null,
  percent int not null,
  answers jsonb,
  wrong_summary text,
  submitted_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

create index if not exists hsk_submissions_course_lesson_idx
  on public.hsk_submissions (course, lesson);
create index if not exists hsk_submissions_submitted_at_idx
  on public.hsk_submissions (submitted_at desc);

-- 2) Bảng giáo viên (nếu chưa có)
create table if not exists public.admin_users (
  id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

-- 3) Thêm 3 tài khoản giáo viên
--    Đổi email cho đúng email đã đăng ký trên Supabase Auth
insert into public.admin_users (id)
select id from auth.users
where email in (
  'amber@example.com',      -- ← sửa email thật
  'amber123@example.com',   -- ← sửa email thật
  'amber139@example.com'    -- ← sửa email thật
)
on conflict do nothing;

-- 4) RLS
alter table public.hsk_submissions enable row level security;
alter table public.admin_users enable row level security;

-- Học viên / khách: được INSERT bài nộp
drop policy if exists "anyone can insert submissions" on public.hsk_submissions;
create policy "anyone can insert submissions"
  on public.hsk_submissions for insert
  to anon, authenticated
  with check (true);

-- Học viên: xem bài của chính mình (nếu có user_id)
drop policy if exists "users read own submissions" on public.hsk_submissions;
create policy "users read own submissions"
  on public.hsk_submissions for select
  to authenticated
  using (user_id = auth.uid());

-- Giáo viên (admin_users): xem tất cả bài nộp
drop policy if exists "admins read all submissions" on public.hsk_submissions;
create policy "admins read all submissions"
  on public.hsk_submissions for select
  to authenticated
  using (exists (select 1 from public.admin_users a where a.id = auth.uid()));

-- Giáo viên xem được chính họ trong admin_users
drop policy if exists "admins read admin_users" on public.admin_users;
create policy "admins read admin_users"
  on public.admin_users for select
  to authenticated
  using (id = auth.uid());
