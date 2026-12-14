import React, { useEffect, useMemo, useState } from 'react';
import { Award, Flame, Medal, Target, Trophy, Users } from 'lucide-react';
import { LeaderboardEntry } from '../types';
import { DEMO_LEADERBOARD_USERS } from '../data/gamificationData';
import { useAppState } from '../context/AppStateContext';
import { fetchCloudLeaderboard, isSupabaseConfigured } from '../services/supabase';
import { UserAvatar } from '../components/ui/UserAvatar';

type RankMetric = 'weeklyXp' | 'monthlyXp' | 'totalXp' | 'quizAccuracy' | 'dailyChallengesCompleted';

const METRIC_TABS: { id: RankMetric; label: string; unit: string }[] = [
  { id: 'weeklyXp', label: 'Weekly XP', unit: 'XP' },
  { id: 'monthlyXp', label: 'Monthly XP', unit: 'XP' },
  { id: 'totalXp', label: 'Total XP', unit: 'XP' },
  { id: 'quizAccuracy', label: 'Quiz Accuracy', unit: '%' },
  { id: 'dailyChallengesCompleted', label: 'Daily Challenges', unit: 'done' },
];

export const LeaderboardPage: React.FC = () => {
  const { state } = useAppState();
  const [metric, setMetric] = useState<RankMetric>('weeklyXp');
  const [cloudEntries, setCloudEntries] = useState<LeaderboardEntry[] | null>(null);

  useEffect(() => {
    if (!isSupabaseConfigured) return;
    void fetchCloudLeaderboard().then((rows) => {
      if (rows) setCloudEntries(rows);
    });
  }, []);

  const userAccuracy =
    state.stats.totalQuestionsAnswered > 0
      ? Math.round((state.stats.totalCorrectAnswers / state.stats.totalQuestionsAnswered) * 100)
      : 0;

  const rankedList = useMemo(() => {
    const currentUserEntry: LeaderboardEntry = {
      id: state.profile.id,
      username: state.profile.username,
      avatarId: state.profile.avatarId,
      frameId: state.profile.frameId,
      level: state.profile.level,
      weeklyXp: state.profile.weeklyXp,
      monthlyXp: state.profile.monthlyXp,
      totalXp: state.profile.totalXp,
      quizAccuracy: userAccuracy,
      dailyChallengesCompleted: state.stats.dailyChallengesCompleted,
      streak: state.profile.currentStreak,
      isCurrentUser: true,
    };

    const base = cloudEntries
      ? cloudEntries.filter((e) => e.id !== state.profile.id)
      : DEMO_LEADERBOARD_USERS;

    return [...base, currentUserEntry].sort((a, b) => b[metric] - a[metric]);
  }, [cloudEntries, metric, state.profile, state.stats.dailyChallengesCompleted, userAccuracy]);

  const userRank = rankedList.findIndex((e) => e.isCurrentUser) + 1;
  const activeTab = METRIC_TABS.find((t) => t.id === metric)!;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/80 md:flex-row md:items-center">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
            <Trophy className="h-3.5 w-3.5" />{' '}
            {cloudEntries ? 'Live Supabase Rankings' : 'Demo League (Syncs Automatically With Supabase)'}
          </div>
          <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Global TOEIC Leaderboard
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Compete on XP velocity, quiz precision, and daily challenge consistency.
          </p>
        </div>

        <div className="flex items-center gap-3 rounded-xl border border-indigo-500/30 bg-indigo-500/5 px-5 py-3">
          <Award className="h-7 w-7 text-indigo-500" />
          <div>
            <div className="text-[11px] font-semibold uppercase text-slate-500">Your Current Rank</div>
            <div className="font-mono text-xl font-extrabold text-indigo-600 dark:text-indigo-400">
              #{userRank} <span className="text-xs font-normal text-slate-500">/ {rankedList.length}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Metric Tabs */}
      <div className="flex flex-wrap gap-2">
        {METRIC_TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setMetric(t.id)}
            className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
              metric === t.id
                ? 'bg-indigo-600 text-white'
                : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Top 3 Podium */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {rankedList.slice(0, 3).map((entry, idx) => {
          const rankColors = [
            'border-amber-500/50 bg-amber-500/5',
            'border-slate-400/40 bg-slate-500/5',
            'border-orange-500/40 bg-orange-500/5',
          ];
          return (
            <div
              key={entry.id}
              className={`rounded-2xl border p-5 text-center ${rankColors[idx]} ${
                entry.isCurrentUser ? 'ring-2 ring-indigo-500' : ''
              }`}
            >
              <div className="mb-3 flex items-center justify-center gap-1 font-mono text-xs font-bold uppercase text-amber-500">
                <Medal className="h-4 w-4" /> Rank #{idx + 1}
              </div>
              <div className="flex justify-center">
                <UserAvatar
                  avatarId={entry.avatarId}
                  frameId={entry.frameId}
                  username={entry.username}
                  size="lg"
                />
              </div>
              <h3 className="mt-3 text-base font-bold text-slate-900 dark:text-white">
                {entry.username} {entry.isCurrentUser && '(You)'}
              </h3>
              <div className="text-xs text-slate-500">Level {entry.level}</div>
              <div className="mt-2 font-mono text-2xl font-extrabold text-indigo-600 dark:text-indigo-400">
                {entry[metric].toLocaleString()}{' '}
                <span className="text-xs font-normal text-slate-500">{activeTab.unit}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Full Rankings Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/75">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500 dark:border-slate-800 dark:bg-slate-950/60">
              <tr>
                <th className="px-4 py-3">Rank</th>
                <th className="px-4 py-3">Learner</th>
                <th className="px-4 py-3">Level</th>
                <th className="px-4 py-3">Streak</th>
                <th className="px-4 py-3">Accuracy</th>
                <th className="px-4 py-3 text-right">{activeTab.label}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {rankedList.map((entry, idx) => (
                <tr
                  key={entry.id}
                  className={
                    entry.isCurrentUser
                      ? 'bg-indigo-500/10 font-semibold'
                      : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                  }
                >
                  <td className="px-4 py-3 font-mono font-bold text-slate-600 dark:text-slate-300">
                    #{idx + 1}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <UserAvatar
                        avatarId={entry.avatarId}
                        frameId={entry.frameId}
                        username={entry.username}
                        size="sm"
                      />
                      <span className="text-slate-900 dark:text-white">
                        {entry.username}
                        {entry.isCurrentUser && (
                          <span className="ml-2 rounded-full bg-indigo-600 px-2 py-0.5 text-[10px] font-bold text-white">
                            YOU
                          </span>
                        )}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3 font-mono text-xs">Lv.{entry.level}</td>
                  <td className="px-4 py-3 font-mono text-xs text-orange-500">
                    <Flame className="mr-1 inline h-3.5 w-3.5" />
                    {entry.streak}d
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-emerald-600 dark:text-emerald-400">
                    <Target className="mr-1 inline h-3.5 w-3.5" />
                    {entry.quizAccuracy}%
                  </td>
                  <td className="px-4 py-3 text-right font-mono font-bold text-indigo-600 dark:text-indigo-400">
                    {entry[metric].toLocaleString()} {activeTab.unit}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex items-center gap-2 border-t border-slate-200 px-4 py-3 text-xs text-slate-500 dark:border-slate-800">
          <Users className="h-3.5 w-3.5" />
          <span>
            Connect Supabase credentials in `.env` and sign in on your Profile page to sync real-time rankings across devices.
          </span>
        </div>
      </div>
    </div>
  );
};
