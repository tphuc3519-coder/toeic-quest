# TOEIC QUEST — Gamified TOEIC Learning Platform

A full-featured React + TypeScript + Vite + Tailwind CSS TOEIC learning and gamification platform with instant LocalStorage demo mode and optional Supabase cloud authentication & sync.

## Features Built

- **Home Dashboard**: Personalized level & XP bar, streak & study-time tracker, calibrated TOEIC score estimate, skill pillars, Daily Missions, Daily Login Rewards, Smart Recommendations, Upcoming Challenges, and Recent Activity.
- **Grammar World (10 Zones · 62 Lessons)**: Complete English grammar fundamentals (Tenses, Parts of Speech, Word Position, Articles & Prepositions, Sentence Structure, Conditionals, Verb Mastery, Comparison, Phrasal Verbs, Advanced Grammar) — each with Vietnamese explanations, key formulas, examples with translations, common mistakes, TOEIC context, practice questions, topic mini-games, and Mastery Tests.
- **8 Grammar Mini Games + 7 Quick Battle Modes**: Word Rush, Sentence Builder (click & drag-and-drop), Grammar Hunter, Fill The Gap (Multiple-Choice & Typed), True or False, Memory Match (3 decks), Boss Battle (3 bosses), Survival Mode, plus 10s/30s/60s Blitz, Random Grammar, Vocabulary Battle, Mixed TOEIC, and Daily Knowledge Challenge.
- **Vocabulary Studio (14 TOEIC Topics · 84 Words)**: SM-2 Spaced Repetition flashcards, Web Speech pronunciation, Word Matching, Vocabulary Quiz, Favorites, Difficult Words, and Mistake Review.
- **TOEIC Listening (Parts 1–4 · 100+ Questions)** & **TOEIC Reading (Parts 5–7 · 100 Questions)**: Configurable Practice by Part (count, difficulty, timed/untimed, immediate/post-submit feedback), custom SVG Part 1 scenes, real browser SpeechSynthesis multi-speaker audio player, and interactive Part 6/7 passage highlighter.
- **Full 200-Question TOEIC Mock Test & Express 40-Q Diagnostic**: Full-screen exam interface, Part jump navigation, 1–200 Question Grid + interactive Bubble Answer Sheet, countdown timer with auto-submit, mark-for-review, unanswered warnings, calibrated score estimates (clearly labeled as non-ETS estimates), and part-by-part analytics.
- **Gamification & Analytics**: Daily & Weekly Quests, 7-Day Login Calendar, Reward Shop (frames, accessories, accent themes, cosmetic badges, streak protection), Leaderboard (5 metrics), Achievements (10 locked/unlocked), Personal Review Center, and Daily/Weekly/Monthly Analytics Charts.

## Getting Started

```bash
npm install
npm run dev
```

### Optional Supabase Cloud Sync
1. Copy `.env.example` to `.env` and fill in `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
2. Execute `supabase/schema.sql` in your Supabase SQL Editor.
3. Without `.env`, the application runs seamlessly in **Local Demo Mode** with full LocalStorage persistence.

## Production Deployment (Vercel + Google OAuth + Admin Control)
- Configure `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, and `VITE_ADMIN_EMAILS` in Vercel **Settings → Environment Variables**.
- Enable Google OAuth in Supabase (**Authentication → Sign In / Providers → Google**) and configure Redirect URLs for your Vercel domain.
- Admin accounts listed in `VITE_ADMIN_EMAILS` automatically unlock the **Admin Control** dashboard to monitor learner progress and export CSV reports.
