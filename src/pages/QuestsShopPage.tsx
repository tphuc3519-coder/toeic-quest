import React, { useEffect, useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  Coins,
  Gift,
  Palette,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Target,
} from 'lucide-react';
import {
  DAILY_LOGIN_REWARDS,
  QUEST_DEFINITIONS,
  SHOP_ITEMS,
} from '../data/gamificationData';
import { useAppState } from '../context/AppStateContext';
import { getLocalDateKey, getLocalWeekKey } from '../utils/scoring';
import { ShopItem } from '../types';

interface QuestsShopPageProps {
  initialSubTab?: string | null;
}

export const QuestsShopPage: React.FC<QuestsShopPageProps> = ({ initialSubTab }) => {
  const {
    state,
    claimDailyLoginReward,
    claimQuestReward,
    getQuestCurrent,
    buyShopItem,
    equipShopItem,
  } = useAppState();

  const [tab, setTab] = useState<'quests' | 'shop'>(
    initialSubTab === 'shop' ? 'shop' : 'quests'
  );
  const [shopCategory, setShopCategory] = useState<ShopItem['category'] | 'all'>('all');
  const [shopFeedback, setShopFeedback] = useState<string | null>(null);

  useEffect(() => {
    if (initialSubTab === 'shop') setTab('shop');
  }, [initialSubTab]);

  const today = getLocalDateKey();
  const weekKey = getLocalWeekKey();
  const loginClaimedToday = state.profile.lastLoginRewardDate === today;

  const dailyQuests = QUEST_DEFINITIONS.filter((q) => q.period === 'daily');
  const weeklyQuests = QUEST_DEFINITIONS.filter((q) => q.period === 'weekly');

  const isEquipped = (item: ShopItem): boolean => {
    if (item.category === 'frame') return state.profile.frameId === item.id;
    if (item.category === 'accessory') return state.profile.accessoryId === item.id;
    if (item.category === 'badge') return state.profile.badgeId === item.id;
    if (item.category === 'theme') return state.profile.accentTheme === item.previewValue;
    return false;
  };

  const filteredShop =
    shopCategory === 'all'
      ? SHOP_ITEMS
      : SHOP_ITEMS.filter((i) => i.category === shopCategory);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/80 md:flex-row md:items-center">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-600 dark:text-amber-400">
            <Target className="h-3.5 w-3.5" /> Local Date: {today} · Week {weekKey}
          </div>
          <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Daily Quests & Reward Shop
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Complete real study missions to earn XP and coins, then unlock cosmetic frames, themes, badges, and streak protection.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-2 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-2 font-mono text-sm font-bold text-amber-600 dark:text-amber-400">
            <Coins className="h-4 w-4" /> {state.profile.coins} Coins
          </div>
          <button
            type="button"
            onClick={() => setTab('quests')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold transition ${
              tab === 'quests'
                ? 'bg-indigo-600 text-white'
                : 'border border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            <Target className="h-4 w-4" /> Missions & Login
          </button>
          <button
            type="button"
            onClick={() => setTab('shop')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold transition ${
              tab === 'shop'
                ? 'bg-indigo-600 text-white'
                : 'border border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            <ShoppingBag className="h-4 w-4" /> Reward Shop
          </button>
        </div>
      </div>

      {tab === 'quests' ? (
        <div className="space-y-6">
          {/* 7-Day Daily Login Rewards */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/75">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Gift className="h-5 w-5 text-amber-500" />
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  7-Day Daily Login Rewards
                </h2>
              </div>
              <button
                type="button"
                disabled={loginClaimedToday}
                onClick={claimDailyLoginReward}
                className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 px-4 py-2 text-xs font-bold text-slate-950 transition hover:bg-amber-400 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500 dark:disabled:bg-slate-800"
              >
                {loginClaimedToday ? (
                  <>
                    <CheckCircle2 className="h-3.5 w-3.5" /> Claimed Today
                  </>
                ) : (
                  <>
                    <Gift className="h-3.5 w-3.5" /> Claim Day {state.profile.loginRewardDay} Reward
                  </>
                )}
              </button>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
              {DAILY_LOGIN_REWARDS.map((r) => {
                const isCurrent = r.day === state.profile.loginRewardDay && !loginClaimedToday;
                const isPast = r.day < state.profile.loginRewardDay;
                return (
                  <div
                    key={r.day}
                    className={`rounded-xl border p-3 text-center ${
                      isCurrent
                        ? 'border-amber-500 bg-amber-500/10 ring-1 ring-amber-500/40'
                        : isPast
                          ? 'border-emerald-500/30 bg-emerald-500/5 opacity-75'
                          : 'border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950/50'
                    }`}
                  >
                    <div className="font-mono text-[11px] font-bold text-slate-500">DAY {r.day}</div>
                    <div className="mt-1.5 font-mono text-sm font-extrabold text-indigo-600 dark:text-indigo-400">
                      +{r.xp} XP
                    </div>
                    <div className="font-mono text-xs font-semibold text-amber-600 dark:text-amber-400">
                      +{r.coins}c
                    </div>
                    {r.bonusFreeze && (
                      <div className="mt-1 text-[10px] font-bold text-teal-500">+1 Freeze</div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* Daily Missions */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/75">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-indigo-500" />
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  Daily Missions (Resets Daily)
                </h2>
              </div>
              <span className="font-mono text-xs text-slate-500">{today}</span>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
              {dailyQuests.map((q) => {
                const prog = getQuestCurrent(q.id);
                const pct = Math.min(100, Math.round((prog.current / q.target) * 100));
                const ready = prog.current >= q.target && !prog.claimed;
                return (
                  <div
                    key={q.id}
                    className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold text-slate-900 dark:text-white">
                          {q.title}
                        </span>
                        <span className="font-mono text-xs font-semibold text-indigo-500">
                          {Math.min(prog.current, q.target)} / {q.target}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                        {q.description}
                      </p>
                      <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                        <div
                          className={`h-full rounded-full ${prog.claimed ? 'bg-emerald-500' : 'bg-indigo-500'}`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                    <div className="mt-3 flex items-center justify-between pt-1">
                      <span className="font-mono text-xs font-semibold text-amber-600 dark:text-amber-400">
                        +{q.xpReward} XP · +{q.coinReward} Coins
                      </span>
                      {prog.claimed ? (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-500">
                          <CheckCircle2 className="h-3.5 w-3.5" /> Claimed
                        </span>
                      ) : ready ? (
                        <button
                          type="button"
                          onClick={() => claimQuestReward(q.id)}
                          className="rounded-lg bg-amber-500 px-3.5 py-1.5 text-xs font-bold text-slate-950 hover:bg-amber-400"
                        >
                          Claim Reward
                        </button>
                      ) : (
                        <span className="text-xs text-slate-400">In Progress</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Weekly Challenges */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/75">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Calendar className="h-5 w-5 text-teal-500" />
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  Weekly Challenges (Bigger Rewards)
                </h2>
              </div>
              <span className="font-mono text-xs text-slate-500">{weekKey}</span>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
              {weeklyQuests.map((q) => {
                const prog = getQuestCurrent(q.id);
                const pct = Math.min(100, Math.round((prog.current / q.target) * 100));
                const ready = prog.current >= q.target && !prog.claimed;
                return (
                  <div
                    key={q.id}
                    className="flex flex-col justify-between rounded-xl border border-teal-500/25 bg-teal-500/5 p-4 dark:bg-teal-950/20"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold text-slate-900 dark:text-white">
                          {q.title}
                        </span>
                        <span className="font-mono text-xs font-semibold text-teal-600 dark:text-teal-400">
                          {Math.min(prog.current, q.target)} / {q.target}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                        {q.description}
                      </p>
                      <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                        <div
                          className="h-full rounded-full bg-teal-500"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                    <div className="mt-3 flex items-center justify-between pt-1">
                      <span className="font-mono text-xs font-bold text-amber-600 dark:text-amber-400">
                        +{q.xpReward} XP · +{q.coinReward} Coins
                      </span>
                      {prog.claimed ? (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-500">
                          <CheckCircle2 className="h-3.5 w-3.5" /> Claimed
                        </span>
                      ) : ready ? (
                        <button
                          type="button"
                          onClick={() => claimQuestReward(q.id)}
                          className="rounded-lg bg-teal-500 px-3.5 py-1.5 text-xs font-bold text-slate-950 hover:bg-teal-400"
                        >
                          Claim Reward
                        </button>
                      ) : (
                        <span className="text-xs text-slate-400">Active</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      ) : (
        /* REWARD SHOP */
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: 'all', label: 'All Items' },
                  { id: 'frame', label: 'Profile Frames' },
                  { id: 'accessory', label: 'Accessories' },
                  { id: 'theme', label: 'Accent Themes' },
                  { id: 'badge', label: 'Cosmetic Badges' },
                  { id: 'powerup', label: 'Streak Protection' },
                ] as const
              ).map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setShopCategory(c.id)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                    shopCategory === c.id
                      ? 'bg-indigo-600 text-white'
                      : 'border border-slate-200 bg-white text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-600 dark:text-teal-400">
              <ShieldCheck className="h-4 w-4" /> Streak Freezes Owned: {state.profile.streakFreezes}
            </div>
          </div>

          {shopFeedback && (
            <div className="rounded-xl border border-indigo-500/30 bg-indigo-500/10 px-4 py-2.5 text-xs font-semibold text-indigo-600 dark:text-indigo-300">
              {shopFeedback}
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredShop.map((item) => {
              const owned =
                item.category !== 'powerup' && state.ownedShopItemIds.includes(item.id);
              const equipped = isEquipped(item);
              const canAfford = state.profile.coins >= item.price;

              return (
                <div
                  key={item.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/75"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="rounded-lg bg-slate-100 px-2.5 py-1 font-mono text-[10px] font-bold uppercase text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                        {item.category}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-xs font-bold text-amber-600 dark:text-amber-400">
                        <Coins className="h-3.5 w-3.5" />
                        {item.price === 0 ? 'Free' : `${item.price}c`}
                      </span>
                    </div>
                    <h3 className="mt-3 text-base font-bold text-slate-900 dark:text-white">
                      {item.name}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {item.description}
                    </p>
                    {item.category === 'theme' && (
                      <div className="mt-3 inline-flex items-center gap-1.5 text-xs text-slate-500">
                        <Palette className="h-3.5 w-3.5" /> Palette: {item.previewValue}
                      </div>
                    )}
                  </div>

                  <div className="mt-4 pt-3">
                    {owned ? (
                      <button
                        type="button"
                        onClick={() => equipShopItem(item.id)}
                        className={`w-full rounded-xl px-4 py-2 text-xs font-semibold transition ${
                          equipped
                            ? 'border border-emerald-500/40 bg-emerald-500/15 text-emerald-600 dark:text-emerald-300'
                            : 'bg-indigo-600 text-white hover:bg-indigo-500'
                        }`}
                      >
                        {equipped ? 'Equipped ✓' : 'Equip Now'}
                      </button>
                    ) : (
                      <button
                        type="button"
                        disabled={!canAfford}
                        onClick={() => {
                          const res = buyShopItem(item.id);
                          setShopFeedback(res.message);
                        }}
                        className="w-full rounded-xl bg-amber-500 px-4 py-2 text-xs font-bold text-slate-950 transition hover:bg-amber-400 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500 dark:disabled:bg-slate-800"
                      >
                        {canAfford ? `Unlock for ${item.price} Coins` : `Need ${item.price - state.profile.coins} more coins`}
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
