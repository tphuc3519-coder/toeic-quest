-- ============================================================================
-- TOEIC QUEST — Supabase PostgreSQL Schema (21 Core Entities)
-- Run in your Supabase SQL Editor to enable full cloud auth & synchronization.
-- ============================================================================

create extension if not exists "pgcrypto";

-- 1. users (linked to Supabase auth.users)
create table if not exists public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  email text unique not null,
  created_at timestamptz default now()
);

-- 2. user_profiles
create table if not exists public.user_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text,
  username text not null default 'Learner',
  google_avatar_url text,
  role text not null default 'learner' check (role in ('admin', 'learner')),
  is_active boolean not null default true,
  avatar_id text not null default 'av-indigo',
  frame_id text not null default 'frame-default',
  accessory_id text,
  badge_id text,
  accent_theme text not null default 'indigo',
  level int not null default 1,
  total_xp int not null default 0,
  weekly_xp int not null default 0,
  monthly_xp int not null default 0,
  coins int not null default 100,
  current_streak int not null default 1,
  longest_streak int not null default 1,
  streak_freezes int not null default 1,
  toeic_target_score int not null default 750,
  estimated_toeic_score int not null default 350,
  daily_goal_minutes int not null default 20,
  state_snapshot jsonb,
  last_active_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 3. grammar_topics (Zones 1-10)
create table if not exists public.grammar_topics (
  id text primary key,
  zone_number int not null,
  title text not null,
  title_vi text not null,
  description text not null
);

-- 4. lessons
create table if not exists public.lessons (
  id text primary key,
  grammar_topic_id text references public.grammar_topics(id) on delete cascade,
  sort_order int not null,
  title text not null,
  title_vi text not null,
  content jsonb not null,
  xp_reward int not null default 60,
  coin_reward int not null default 25
);

-- 5. vocabulary
create table if not exists public.vocabulary (
  id text primary key,
  topic_id text not null,
  word text not null,
  meaning_vi text not null,
  part_of_speech text not null,
  pronunciation text,
  example_en text not null,
  example_vi text not null,
  synonyms text[] default '{}',
  difficulty text not null check (difficulty in ('beginner', 'intermediate', 'advanced'))
);

-- 6. questions
create table if not exists public.questions (
  id text primary key,
  lesson_id text references public.lessons(id) on delete set null,
  part int check (part between 1 and 7),
  section text check (section in ('grammar', 'listening', 'reading', 'vocabulary')),
  difficulty text not null check (difficulty in ('beginner', 'intermediate', 'advanced')),
  topic_tag text not null,
  prompt text not null,
  explanation_vi text not null,
  metadata jsonb default '{}'
);

-- 7. question_options
create table if not exists public.question_options (
  id uuid primary key default gen_random_uuid(),
  question_id text not null references public.questions(id) on delete cascade,
  option_index int not null,
  label text not null,
  is_correct boolean not null default false
);

-- 8. tests
create table if not exists public.tests (
  id text primary key,
  title text not null,
  subtitle text,
  mode text not null check (mode in ('full', 'mini')),
  listening_minutes int not null default 45,
  reading_minutes int not null default 75,
  created_at timestamptz default now()
);

-- 9. test_questions
create table if not exists public.test_questions (
  test_id text not null references public.tests(id) on delete cascade,
  question_id text not null references public.questions(id) on delete cascade,
  question_number int not null,
  primary key (test_id, question_id)
);

-- 10. test_attempts
create table if not exists public.test_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  test_id text not null references public.tests(id),
  started_at timestamptz not null,
  completed_at timestamptz not null default now(),
  duration_seconds int not null,
  correct_count int not null,
  incorrect_count int not null,
  unanswered_count int not null,
  estimated_listening_score int not null,
  estimated_reading_score int not null,
  estimated_total_score int not null,
  part_breakdown jsonb not null default '[]'
);

-- 11. user_answers
create table if not exists public.user_answers (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  attempt_id uuid references public.test_attempts(id) on delete cascade,
  question_id text not null,
  selected_index int,
  is_correct boolean not null,
  answered_at timestamptz default now()
);

-- 12. learning_sessions
create table if not exists public.learning_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  activity_type text not null,
  duration_minutes int not null default 1,
  xp_earned int not null default 0,
  coins_earned int not null default 0,
  created_at timestamptz default now()
);

-- 13. daily_quests
create table if not exists public.daily_quests (
  id text primary key,
  period text not null check (period in ('daily', 'weekly')),
  title text not null,
  description text not null,
  metric text not null,
  target int not null,
  xp_reward int not null,
  coin_reward int not null
);

-- 14. quest_progress
create table if not exists public.quest_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  quest_id text not null references public.daily_quests(id) on delete cascade,
  period_key text not null,
  current_value int not null default 0,
  claimed boolean not null default false,
  primary key (user_id, quest_id, period_key)
);

-- 15. achievements
create table if not exists public.achievements (
  id text primary key,
  title text not null,
  description text not null,
  category text not null,
  target int not null,
  xp_reward int not null,
  coin_reward int not null
);

-- 16. user_achievements
create table if not exists public.user_achievements (
  user_id uuid not null references auth.users(id) on delete cascade,
  achievement_id text not null references public.achievements(id) on delete cascade,
  unlocked_at timestamptz default now(),
  primary key (user_id, achievement_id)
);

-- 17. user_inventory
create table if not exists public.user_inventory (
  user_id uuid not null references auth.users(id) on delete cascade,
  item_id text not null,
  acquired_at timestamptz default now(),
  primary key (user_id, item_id)
);

-- 18. transactions
create table if not exists public.transactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  tx_type text not null check (tx_type in ('earn', 'spend')),
  amount int not null,
  reason text not null,
  created_at timestamptz default now()
);

-- 19. leaderboard_entries
create table if not exists public.leaderboard_entries (
  user_id uuid primary key references auth.users(id) on delete cascade,
  username text not null,
  avatar_id text not null default 'av-indigo',
  frame_id text not null default 'frame-default',
  level int not null default 1,
  weekly_xp int not null default 0,
  monthly_xp int not null default 0,
  total_xp int not null default 0,
  quiz_accuracy int not null default 0,
  daily_challenges_completed int not null default 0,
  streak int not null default 0,
  updated_at timestamptz default now()
);

-- 20. review_questions
create table if not exists public.review_questions (
  user_id uuid not null references auth.users(id) on delete cascade,
  question_id text not null,
  reason text not null check (reason in ('incorrect', 'marked')),
  wrong_count int not null default 1,
  next_review_date date not null default current_date,
  resolved boolean not null default false,
  payload jsonb not null,
  primary key (user_id, question_id)
);

-- 21. user_statistics
create table if not exists public.user_statistics (
  user_id uuid primary key references auth.users(id) on delete cascade,
  total_study_minutes int not null default 0,
  total_questions_answered int not null default 0,
  total_correct_answers int not null default 0,
  listening_accuracy int not null default 0,
  reading_accuracy int not null default 0,
  grammar_mastery int not null default 0,
  vocab_mastered int not null default 0,
  updated_at timestamptz default now()
);

-- Row Level Security (RLS)
alter table public.user_profiles enable row level security;
alter table public.test_attempts enable row level security;
alter table public.user_answers enable row level security;
alter table public.learning_sessions enable row level security;
alter table public.quest_progress enable row level security;
alter table public.user_achievements enable row level security;
alter table public.user_inventory enable row level security;
alter table public.transactions enable row level security;
alter table public.review_questions enable row level security;
alter table public.user_statistics enable row level security;
alter table public.leaderboard_entries enable row level security;

create policy "Users manage own profile" on public.user_profiles
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage own attempts" on public.test_attempts
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage own answers" on public.user_answers
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage own sessions" on public.learning_sessions
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage own quests" on public.quest_progress
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage own achievements" on public.user_achievements
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage own inventory" on public.user_inventory
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage own transactions" on public.transactions
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage own review queue" on public.review_questions
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage own statistics" on public.user_statistics
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Leaderboard readable by all" on public.leaderboard_entries
  for select using (true);
create policy "Users upsert own leaderboard" on public.leaderboard_entries
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- ============================================================================
-- ADMIN CONTROL POLICIES (Update admin email below if needed)
-- ============================================================================
create or replace function public.is_admin()
returns boolean
language sql
security definer
stable
as $$
  select lower(coalesce(auth.jwt() ->> 'email', '')) in ('tphuc3519@gmail.com');
$$;

create policy "Admin reads all profiles" on public.user_profiles
  for select using (public.is_admin());
create policy "Admin updates learner status" on public.user_profiles
  for update using (public.is_admin()) with check (public.is_admin());
create policy "Admin reads all statistics" on public.user_statistics
  for select using (public.is_admin());
create policy "Admin reads all attempts" on public.test_attempts
  for select using (public.is_admin());
create policy "Admin reads all sessions" on public.learning_sessions
  for select using (public.is_admin());
