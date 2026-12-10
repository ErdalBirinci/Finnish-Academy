-- Finnish Academy - sunucu tarafi veritabani semasi (Supabase / PostgreSQL)
-- Bu surum varsayilan olarak localStorage adaptoru kullanir. Bu sema, veriyi
-- Supabase'e tasimak isteyen kurulumlar icin hazir bir baslangictir.
-- Uygulanmadan once Supabase projesinde SQL Editor'de calistirin.

create table if not exists profiles (
  id uuid primary key references auth.users on delete cascade,
  full_name text,
  cefr_level text not null default 'A0' check (cefr_level in ('A0','A1','A2','B1','B2','C1','C2')),
  start_level text not null default 'A0',
  placed boolean not null default false,
  daily_goal int not null default 30 check (daily_goal in (15,30,45,60)),
  is_admin boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists learning_progress (
  user_id uuid primary key references auth.users on delete cascade,
  xp int not null default 0,
  total_minutes int not null default 0,
  streak_count int not null default 0,
  last_active_date date,
  skill_mistakes jsonb not null default '{}'::jsonb,
  custom_words jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists lesson_results (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  content_kind text not null check (content_kind in ('grammar','reading','listening','citizenship')),
  content_id text not null,
  score int not null,
  total int not null,
  created_at timestamptz not null default now(),
  unique (user_id, content_kind, content_id)
);

create table if not exists word_states (
  user_id uuid not null references auth.users on delete cascade,
  word_id text not null,
  box int not null default 0,
  due date not null default current_date,
  correct int not null default 0,
  wrong int not null default 0,
  favorite boolean not null default false,
  difficult boolean not null default false,
  primary key (user_id, word_id)
);

create table if not exists exam_results (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  exam_id text not null,
  exam_name text not null,
  total_score int not null,
  max_score int not null,
  by_skill jsonb not null default '{}'::jsonb,
  estimated_level text,
  answers jsonb,
  created_at timestamptz not null default now()
);

create table if not exists writing_submissions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  task_id text not null,
  task_title text not null,
  text text not null,
  word_count int not null,
  analysis jsonb not null,
  created_at timestamptz not null default now()
);

create table if not exists speaking_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  scenario_id text not null,
  turns int not null,
  score int not null,
  created_at timestamptz not null default now()
);

create table if not exists achievements (
  user_id uuid not null references auth.users on delete cascade,
  badge_id text not null,
  earned_at timestamptz not null default now(),
  primary key (user_id, badge_id)
);

-- Row Level Security: her kullanici yalnizca kendi kayitlarini gorur ve yazar.
alter table profiles enable row level security;
alter table learning_progress enable row level security;
alter table lesson_results enable row level security;
alter table word_states enable row level security;
alter table exam_results enable row level security;
alter table writing_submissions enable row level security;
alter table speaking_sessions enable row level security;
alter table achievements enable row level security;

create policy "own profile" on profiles for all using (auth.uid() = id) with check (auth.uid() = id);
create policy "own progress" on learning_progress for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own lessons" on lesson_results for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own words" on word_states for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own exams" on exam_results for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own writings" on writing_submissions for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own speaking" on speaking_sessions for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own achievements" on achievements for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Icerik tablolari (dersler, kelimeler, sorular) herkese okunur; yazma yalnizca admin.
-- Ornek: grammar_lessons(id text primary key, level text, title text, payload jsonb, status text default 'published');
