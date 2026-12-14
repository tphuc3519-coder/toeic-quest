import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Clock,
  ExternalLink,
  Headphones,
  Heart,
  History,
  Link2,
  Music,
  Pause,
  Play,
  Radio,
  Sparkles,
  Square,
  Volume2,
  Youtube,
} from 'lucide-react';
import { AudioHubCategory, AudioHubGenre, AudioHubItem } from '../types';
import { AUDIO_GENRE_META, AUDIO_HUB_ITEMS } from '../data/audioHubData';
import { useAppState } from '../context/AppStateContext';
import { audioEngine } from '../utils/audioEngine';
import { getLocalDateKey } from '../utils/scoring';
import { AudioCoverArt } from '../components/ui/AudioCoverArt';
import { AnimatedNumber } from '../components/ui/VisualIllustrations';

const ALL_GENRES: AudioHubGenre[] = ['comedy', 'horror', 'mystery', 'scifi', 'motivation', 'music', 'lifestyle'];

function extractYouTubeId(input: string): string | null {
  const trimmed = input.trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;
  try {
    const url = new URL(trimmed);
    if (url.hostname.includes('youtu.be')) {
      const id = url.pathname.replace(/^\//, '').split('/')[0];
      return /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null;
    }
    const v = url.searchParams.get('v');
    if (v && /^[a-zA-Z0-9_-]{11}$/.test(v)) return v;
    const match = url.pathname.match(/\/(?:embed|shorts|live)\/([a-zA-Z0-9_-]{11})/);
    if (match) return match[1];
  } catch {
    // fallback regex
    const m = trimmed.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([a-zA-Z0-9_-]{11})/);
    if (m) return m[1];
  }
  return null;
}

export const AudioHubPage: React.FC = () => {
  const {
    state,
    recordAudioListeningSeconds,
    completeAudioHubItem,
    toggleAudioPreferredGenre,
    toggleAudioFavorite,
  } = useAppState();

  const hub = state.audioHub;
  const today = getLocalDateKey();
  const todaySeconds = hub?.dailySecondsByDate?.[today] ?? 0;
  const targetMinutes = hub?.dailyTargetMinutes ?? 30;
  const todayMinutesFloat = todaySeconds / 60;
  const todayMinutesWhole = Math.floor(todayMinutesFloat);
  const todayRemSecs = todaySeconds % 60;
  const goalPct = Math.min(100, Math.round((todaySeconds / (targetMinutes * 60)) * 100));
  const preferredGenres = hub?.preferredGenres ?? ['comedy', 'horror', 'music'];
  const completedIds = hub?.completedItemIds ?? [];
  const favoriteIds = hub?.favoriteItemIds ?? [];
  const recentHistory = hub?.recentHistory ?? [];

  const [categoryTab, setCategoryTab] = useState<'all' | AudioHubCategory | 'history'>('all');
  const [genreFilter, setGenreFilter] = useState<'all' | AudioHubGenre>('all');
  const [activeItem, setActiveItem] = useState<AudioHubItem>(
    () =>
      AUDIO_HUB_ITEMS.find((i) => i.id === hub?.lastPlayedItemId) ?? AUDIO_HUB_ITEMS[0]
  );

  // Playback state
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeLineIdx, setActiveLineIdx] = useState(0);
  const [rate, setRate] = useState(1.0);
  const [showViSub, setShowViSub] = useState(true);
  const [quizChoice, setQuizChoice] = useState<number | null>(null);
  const [playbackError, setPlaybackError] = useState<string | null>(null);

  // In-app YouTube embed + custom YouTube link support
  const [customYtInput, setCustomYtInput] = useState('');
  const [customYtId, setCustomYtId] = useState<string | null>(null);
  const [customYtError, setCustomYtError] = useState<string | null>(null);
  const [youtubeTracking, setYoutubeTracking] = useState(false);

  const activeItemRef = useRef(activeItem);
  activeItemRef.current = activeItem;
  const activeYoutubeId = customYtId ?? activeItem.youtubeVideoId ?? null;

  // Cleanup audio on unmount
  useEffect(() => {
    return () => {
      audioEngine.stop();
    };
  }, []);

  // Live listening behavior tracker: records active TTS OR YouTube playback every 5 seconds!
  useEffect(() => {
    const activelyListening = (isPlaying && !isPaused) || (Boolean(activeYoutubeId) && youtubeTracking);
    if (!activelyListening) return;
    const timer = window.setInterval(() => {
      const curr = activeItemRef.current;
      recordAudioListeningSeconds({
        itemId: customYtId ? `yt-${customYtId}` : curr.id,
        title: customYtId ? `YouTube Custom (${customYtId})` : curr.title,
        category: customYtId ? 'song' : curr.category,
        genre: customYtId ? 'music' : curr.genre,
        seconds: 5,
      });
    }, 5000);
    return () => window.clearInterval(timer);
  }, [isPlaying, isPaused, activeYoutubeId, youtubeTracking, customYtId, recordAudioListeningSeconds]);

  const filteredItems = useMemo(() => {
    return AUDIO_HUB_ITEMS.filter((item) => {
      if (categoryTab !== 'all' && categoryTab !== 'history' && item.category !== categoryTab) {
        return false;
      }
      if (genreFilter !== 'all' && item.genre !== genreFilter) return false;
      return true;
    }).sort((a, b) => {
      // Prioritize items matching the user's preferred genres!
      const aPref = preferredGenres.includes(a.genre) ? 1 : 0;
      const bPref = preferredGenres.includes(b.genre) ? 1 : 0;
      return bPref - aPref;
    });
  }, [categoryTab, genreFilter, preferredGenres]);

  const selectItem = (item: AudioHubItem) => {
    audioEngine.stop();
    setIsPlaying(false);
    setIsPaused(false);
    setProgress(0);
    setActiveLineIdx(0);
    setQuizChoice(null);
    setPlaybackError(null);
    setCustomYtId(null);
    setYoutubeTracking(Boolean(item.youtubeVideoId));
    setActiveItem(item);

    // Fun thematic sound cue when selecting an item!
    if (item.genre === 'horror' || item.genre === 'mystery') {
      audioEngine.playSoundEffect('spooky');
    } else if (item.category === 'song') {
      audioEngine.playSoundEffect('music-chord');
    } else {
      audioEngine.playSoundEffect('click');
    }
  };

  const handlePlayToggle = () => {
    setPlaybackError(null);
    if (isPlaying && !isPaused) {
      audioEngine.pause();
      setIsPaused(true);
      audioEngine.playSoundEffect('click');
      return;
    }
    if (isPlaying && isPaused) {
      audioEngine.resume();
      setIsPaused(false);
      audioEngine.playSoundEffect('click');
      return;
    }

    audioEngine.playScript(activeItem.lines, rate, {
      onStart: () => {
        setIsPlaying(true);
        setIsPaused(false);
      },
      onLineChange: (idx) => {
        setActiveLineIdx(idx);
      },
      onProgress: (pct) => setProgress(pct),
      onEnd: () => {
        setIsPlaying(false);
        setIsPaused(false);
        setProgress(100);
        // Log bonus completion listening time & award item reward
        recordAudioListeningSeconds({
          itemId: activeItem.id,
          title: activeItem.title,
          category: activeItem.category,
          genre: activeItem.genre,
          seconds: 30,
        });
        completeAudioHubItem({
          itemId: activeItem.id,
          title: activeItem.title,
          category: activeItem.category,
          xpReward: activeItem.xpReward,
          coinReward: activeItem.coinReward,
        });
      },
      onError: (msg) => {
        setPlaybackError(msg);
        setIsPlaying(false);
        setIsPaused(false);
      },
    });
  };

  const handleStop = () => {
    audioEngine.stop();
    setIsPlaying(false);
    setIsPaused(false);
    setProgress(0);
    setActiveLineIdx(0);
  };

  const handleQuizAnswer = (idx: number) => {
    if (quizChoice !== null) return;
    setQuizChoice(idx);
    const ok = idx === activeItem.quiz.correctIndex;
    audioEngine.playSoundEffect(ok ? 'correct' : 'wrong');
    if (ok) {
      completeAudioHubItem({
        itemId: activeItem.id,
        title: activeItem.title,
        category: activeItem.category,
        xpReward: activeItem.xpReward,
        coinReward: activeItem.coinReward,
      });
    }
  };

  const totalMinutesAllTime = Math.round((hub?.totalSecondsListened ?? 0) / 60);

  return (
    <div className="space-y-4">
      {/* Compact Hero + 30-Minute Daily Audio Target Bar */}
      <section className="hero-mesh relative overflow-hidden rounded-2xl border border-indigo-200/80 p-4 shadow-sm dark:border-indigo-500/25 sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-pink-500 to-indigo-600 px-3 py-0.5 text-[11px] font-bold text-white shadow-sm">
                <Headphones className="h-3.5 w-3.5" /> Audio Lounge · 30 Phút / Ngày
              </span>
              <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[11px] font-bold text-emerald-600 dark:text-emerald-300">
                Tổng đã nghe: <AnimatedNumber value={totalMinutesAllTime} suffix="m" /> · {completedIds.length}/{AUDIO_HUB_ITEMS.length} bài
              </span>
            </div>
            <h1 className="mt-2 text-lg font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-xl">
              Nghe Truyện Ngắn, Nhạc Anh Nổi Tiếng &amp; Podcast Theo Sở Thích
            </h1>
            <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
              Luyện tai tự nhiên mỗi ngày 30 phút — hệ thống tự lưu lịch sử nghe, sở thích thể loại và thưởng <strong>+150 XP &amp; +60 Coins</strong> khi đạt mục tiêu!
            </p>
          </div>

          {/* 30-Minute Daily Target Widget */}
          <div className="w-full shrink-0 rounded-2xl border border-indigo-500/25 bg-white/90 p-3.5 shadow-sm backdrop-blur dark:bg-slate-950/80 lg:w-72">
            <div className="flex items-center justify-between text-xs">
              <span className="flex items-center gap-1.5 font-bold text-slate-800 dark:text-slate-100">
                <Clock className="h-3.5 w-3.5 text-teal-500" />
                Mục tiêu hôm nay
              </span>
              <span className="font-mono font-extrabold text-indigo-600 dark:text-teal-300">
                {todayMinutesWhole}m {String(todayRemSecs).padStart(2, '0')}s / {targetMinutes}m
              </span>
            </div>
            <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
              <div
                className="btn-shimmer h-full rounded-full bg-gradient-to-r from-pink-500 via-indigo-500 to-teal-400 transition-all duration-500"
                style={{ width: `${Math.max(goalPct > 0 ? 4 : 0, goalPct)}%` }}
              />
            </div>
            <div className="mt-1.5 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
              <span>{goalPct >= 100 ? '🎉 Đã hoàn thành 30p!' : `Còn ${Math.max(0, targetMinutes - todayMinutesWhole)} phút nữa`}</span>
              <span className="font-mono font-bold text-amber-500">+150 XP</span>
            </div>
          </div>
        </div>

        {/* User Genre Preferences Bar */}
        <div className="mt-3.5 flex flex-wrap items-center gap-1.5 border-t border-slate-200/70 pt-3 dark:border-white/10">
          <span className="mr-1 text-[11px] font-bold text-slate-600 dark:text-slate-300">
            Sở thích của bạn:
          </span>
          {ALL_GENRES.map((g) => {
            const meta = AUDIO_GENRE_META[g];
            const picked = preferredGenres.includes(g);
            return (
              <button
                key={g}
                type="button"
                onClick={() => toggleAudioPreferredGenre(g)}
                className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-semibold transition ${
                  picked
                    ? 'border-indigo-500 bg-indigo-600 text-white shadow-sm'
                    : 'border-slate-200 bg-white/80 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-300'
                }`}
              >
                <span>{meta.emoji}</span>
                <span>{meta.labelVi}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Main Split Workspace: Left Compact Library (7 cols) + Right Interactive Studio Player (5 cols) */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* LEFT: Category Tabs + Custom YouTube Bar + Illustrated Cards */}
        <div className="space-y-3 lg:col-span-7">
          {/* Paste ANY YouTube song/podcast URL to play directly in-app */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const parsed = extractYouTubeId(customYtInput);
              if (!parsed) {
                setCustomYtError('Link YouTube chưa hợp lệ (ví dụ: https://www.youtube.com/watch?v=...)');
                audioEngine.playSoundEffect('wrong');
                return;
              }
              audioEngine.stop();
              setIsPlaying(false);
              setCustomYtError(null);
              setCustomYtId(parsed);
              setYoutubeTracking(true);
              audioEngine.playSoundEffect('music-chord');
            }}
            className="flex flex-wrap items-center gap-2 rounded-2xl border border-pink-500/25 bg-white p-2.5 shadow-xs dark:bg-slate-900/80"
          >
            <div className="relative flex-1 min-w-[200px]">
              <Link2 className="pointer-events-none absolute left-3 top-2.5 h-3.5 w-3.5 text-pink-500" />
              <input
                type="text"
                value={customYtInput}
                onChange={(e) => {
                  setCustomYtInput(e.target.value);
                  setCustomYtError(null);
                }}
                placeholder="Dán link YouTube nhạc Anh / Podcast bất kỳ để phát thẳng trên App..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-8 pr-3 text-xs text-slate-900 outline-none focus:border-pink-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>
            <button
              type="submit"
              className="btn-shimmer inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-rose-600 to-pink-500 px-3.5 py-2 text-xs font-bold text-white shadow-sm"
            >
              <Youtube className="h-3.5 w-3.5" />
              Phát ngay
            </button>
            {customYtError && (
              <p className="w-full px-1 text-[11px] text-rose-500">{customYtError}</p>
            )}
          </form>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: 'all', label: `Tất cả (${AUDIO_HUB_ITEMS.length})`, icon: Sparkles },
                  { id: 'story', label: 'Truyện ngắn', icon: BookOpen },
                  { id: 'song', label: 'Nhạc Anh', icon: Music },
                  { id: 'podcast', label: 'Podcast', icon: Radio },
                  { id: 'history', label: `Lịch sử (${recentHistory.length})`, icon: History },
                ] as const
              ).map((t) => {
                const Icon = t.icon;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => {
                      audioEngine.playSoundEffect('click');
                      setCategoryTab(t.id);
                    }}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                      categoryTab === t.id
                        ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-sm'
                        : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {t.label}
                  </button>
                );
              })}
            </div>

            {categoryTab !== 'history' && (
              <select
                value={genreFilter}
                onChange={(e) => setGenreFilter(e.target.value as 'all' | AudioHubGenre)}
                className="rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
              >
                <option value="all">Mọi thể loại</option>
                {ALL_GENRES.map((g) => (
                  <option key={g} value={g}>
                    {AUDIO_GENRE_META[g].emoji} {AUDIO_GENRE_META[g].labelVi}
                  </option>
                ))}
              </select>
            )}
          </div>

          {categoryTab === 'history' ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/80">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Nhật Ký Nghe Gần Đây (Tự động lưu Local &amp; Cloud)
              </h3>
              {recentHistory.length === 0 ? (
                <p className="mt-3 text-xs text-slate-500">
                  Bạn chưa phát bài nghe nào. Chọn một truyện ngắn, bài hát hoặc podcast và bấm <strong>Nghe ngay</strong> để bắt đầu tính mục tiêu 30 phút/ngày nhé!
                </p>
              ) : (
                <div className="mt-3 space-y-2">
                  {recentHistory.map((h, i) => {
                    const matched = AUDIO_HUB_ITEMS.find((x) => x.id === h.itemId);
                    return (
                      <div
                        key={`${h.itemId}-${i}`}
                        className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs dark:border-slate-800 dark:bg-slate-950/60"
                      >
                        <div className="min-w-0">
                          <div className="truncate font-bold text-slate-900 dark:text-white">
                            {AUDIO_GENRE_META[h.genre].emoji} {h.title}
                          </div>
                          <div className="text-[11px] text-slate-500">
                            {new Date(h.playedAt).toLocaleString('vi-VN')} · Đã nghe {Math.max(1, Math.round(h.seconds / 60))} phút ({h.seconds}s)
                          </div>
                        </div>
                        {matched && (
                          <button
                            type="button"
                            onClick={() => {
                              selectItem(matched);
                              setCategoryTab('all');
                            }}
                            className="shrink-0 rounded-lg bg-indigo-600 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-indigo-500"
                          >
                            Nghe tiếp
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {filteredItems.map((item) => {
                const selected = activeItem.id === item.id;
                const done = completedIds.includes(item.id);
                const fav = favoriteIds.includes(item.id);
                const isPreferred = preferredGenres.includes(item.genre);
                const meta = AUDIO_GENRE_META[item.genre];

                return (
                  <div
                    key={item.id}
                    onClick={() => selectItem(item)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => e.key === 'Enter' && selectItem(item)}
                    className={`card-lift group cursor-pointer rounded-2xl border p-3 transition ${
                      selected
                        ? 'border-indigo-500 bg-indigo-500/5 ring-2 ring-indigo-500/20 dark:bg-indigo-950/30'
                        : 'border-slate-200 bg-white hover:border-indigo-400/50 dark:border-slate-800 dark:bg-slate-900/80'
                    }`}
                  >
                    <AudioCoverArt motif={item.coverMotif} playing={selected && isPlaying && !isPaused} />
                    <div className="mt-2.5 flex items-center justify-between gap-1.5">
                      <span className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-bold ${meta.badgeClass}`}>
                        {meta.emoji} {meta.labelVi}
                      </span>
                      <div className="flex items-center gap-1.5">
                        {isPreferred && (
                          <span className="rounded-full bg-amber-500/15 px-1.5 py-0.5 text-[10px] font-bold text-amber-600 dark:text-amber-300">
                            Hợp gu
                          </span>
                        )}
                        {done && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleAudioFavorite(item.id);
                          }}
                          className={`rounded p-0.5 transition ${fav ? 'text-rose-500' : 'text-slate-400 hover:text-rose-400'}`}
                          aria-label="Yêu thích"
                        >
                          <Heart className={`h-3.5 w-3.5 ${fav ? 'fill-current' : ''}`} />
                        </button>
                      </div>
                    </div>
                    <h3 className="mt-1.5 line-clamp-1 text-sm font-extrabold text-slate-900 dark:text-white">
                      {item.title}
                    </h3>
                    <div className="line-clamp-1 text-xs font-semibold text-teal-600 dark:text-teal-400">
                      {item.titleVi}
                    </div>
                    <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
                      {item.summaryVi}
                    </p>
                    <div className="mt-2 flex items-center justify-between font-mono text-[10px] text-slate-500">
                      <span>~{item.estimatedMinutes} phút · {item.difficulty}</span>
                      <span className="font-bold text-indigo-500">+{item.xpReward} XP</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* RIGHT: Sticky Interactive Studio Player + In-App YouTube + Bilingual Transcript + Vocab + Mini Quiz */}
        <div className="lg:col-span-5">
          <div className="sticky top-16 space-y-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-md dark:border-slate-800 dark:bg-slate-900/90">
            {activeYoutubeId ? (
              <div className="space-y-2">
                <div className="overflow-hidden rounded-xl border border-slate-200 bg-black shadow-sm aspect-video dark:border-slate-700">
                  <iframe
                    key={activeYoutubeId}
                    src={`https://www.youtube.com/embed/${activeYoutubeId}?rel=0&modestbranding=1`}
                    title={customYtId ? 'YouTube Player' : activeItem.title}
                    referrerPolicy="strict-origin-when-cross-origin"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="h-full w-full"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-pink-500/25 bg-pink-500/5 px-3 py-2 text-[11px]">
                  <button
                    type="button"
                    onClick={() => {
                      audioEngine.playSoundEffect('click');
                      setYoutubeTracking((t) => !t);
                    }}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 font-bold transition ${
                      youtubeTracking
                        ? 'bg-emerald-500 text-slate-950'
                        : 'bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-200'
                    }`}
                  >
                    <Clock className={`h-3 w-3 ${youtubeTracking ? 'animate-spin' : ''}`} />
                    {youtubeTracking ? 'Đang tính giờ 30p/ngày...' : 'Bật tính giờ 30p/ngày'}
                  </button>
                  <div className="flex items-center gap-2">
                    {customYtId && (
                      <button
                        type="button"
                        onClick={() => {
                          setCustomYtId(null);
                          setYoutubeTracking(Boolean(activeItem.youtubeVideoId));
                        }}
                        className="font-semibold text-slate-500 hover:text-slate-900 dark:hover:text-white"
                      >
                        Quay lại bài học
                      </button>
                    )}
                    <a
                      href={`https://www.youtube.com/watch?v=${activeYoutubeId}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-pink-600 hover:underline dark:text-pink-400"
                    >
                      Mở YouTube <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </div>
            ) : (
              <AudioCoverArt motif={activeItem.coverMotif} playing={isPlaying && !isPaused} className="h-28" />
            )}

            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-bold text-indigo-500">
                  {activeItem.artistOrHost}
                </span>
                <span className="rounded-full bg-teal-500/15 px-2 py-0.5 font-mono text-[10px] font-bold text-teal-600 dark:text-teal-300">
                  +{activeItem.xpReward} XP · +{activeItem.coinReward}c
                </span>
              </div>
              <h2 className="mt-1 text-base font-extrabold text-slate-900 dark:text-white">
                {activeItem.title}
              </h2>
              <p className="text-xs font-semibold text-teal-600 dark:text-teal-400">
                {activeItem.titleVi}
              </p>
            </div>

            {/* Player Controls */}
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/70">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePlayToggle}
                    className="btn-shimmer inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-indigo-600 to-teal-500 px-4 py-2 text-xs font-bold text-white shadow-md transition hover:brightness-110"
                  >
                    {isPlaying && !isPaused ? (
                      <>
                        <Pause className="h-3.5 w-3.5" /> Tạm dừng
                      </>
                    ) : (
                      <>
                        <Play className="h-3.5 w-3.5 fill-current" />{' '}
                        {isPaused ? 'Nghe tiếp' : activeYoutubeId ? 'Nghe đọc phân tích' : 'Nghe ngay'}
                      </>
                    )}
                  </button>
                  {isPlaying && (
                    <button
                      type="button"
                      onClick={handleStop}
                      className="rounded-xl border border-slate-200 bg-white p-2 text-slate-600 hover:text-rose-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                      title="Dừng"
                    >
                      <Square className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>

                {/* Speed Control */}
                <div className="flex items-center gap-1">
                  {[0.8, 1.0, 1.2].map((spd) => (
                    <button
                      key={spd}
                      type="button"
                      onClick={() => {
                        audioEngine.playSoundEffect('click');
                        setRate(spd);
                      }}
                      className={`rounded-lg px-2 py-1 font-mono text-[10px] font-bold transition ${
                        rate === spd
                          ? 'bg-indigo-600 text-white'
                          : 'bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                      }`}
                    >
                      {spd}x
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-teal-400 transition-all duration-200"
                  style={{ width: `${progress}%` }}
                />
              </div>

              {!activeYoutubeId && activeItem.externalListenUrl && (
                <a
                  href={activeItem.externalListenUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2.5 inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-pink-500/30 bg-pink-500/10 py-1.5 text-[11px] font-bold text-pink-600 transition hover:bg-pink-500/20 dark:text-pink-300"
                >
                  <Music className="h-3.5 w-3.5" />
                  {activeItem.externalListenLabel ?? 'Nghe nhạc gốc trên YouTube'}
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}

              {playbackError && (
                <p className="mt-2 text-[11px] text-rose-500">{playbackError}</p>
              )}
            </div>

            {/* Bilingual Synchronized Script */}
            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                  Phụ đề song ngữ (Chạm từng dòng để nghe)
                </span>
                <button
                  type="button"
                  onClick={() => setShowViSub((s) => !s)}
                  className="text-[11px] font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
                >
                  {showViSub ? 'Ẩn tiếng Việt' : 'Hiện tiếng Việt'}
                </button>
              </div>
              <div className="max-h-56 space-y-2 overflow-y-auto pr-1">
                {activeItem.lines.map((line, idx) => {
                  const isCurrent = isPlaying && idx === activeLineIdx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setActiveLineIdx(idx);
                        audioEngine.speakWord(line.text, rate);
                      }}
                      className={`w-full rounded-xl border p-2.5 text-left text-xs transition ${
                        isCurrent
                          ? 'border-indigo-500 bg-indigo-500/10 shadow-sm'
                          : 'border-slate-200/80 bg-slate-50/80 hover:border-indigo-400/50 dark:border-slate-800 dark:bg-slate-950/60'
                      }`}
                    >
                      <div className="font-mono text-[10px] font-bold uppercase text-indigo-500">
                        {line.speaker}
                      </div>
                      <p className="mt-0.5 leading-relaxed text-slate-900 dark:text-slate-100">
                        {line.text}
                      </p>
                      {showViSub && (
                        <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                          {line.vi}
                        </p>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Tappable Vocabulary Chips */}
            <div>
              <div className="mb-1.5 text-xs font-bold text-slate-800 dark:text-slate-200">
                Từ vựng hay (Chạm để nghe phát âm)
              </div>
              <div className="flex flex-wrap gap-1.5">
                {activeItem.vocabulary.map((v) => (
                  <button
                    key={v.word}
                    type="button"
                    onClick={() => {
                      audioEngine.playSoundEffect('click');
                      audioEngine.speakWord(v.word, 0.9);
                    }}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] transition hover:border-teal-500/50 hover:bg-teal-500/10 dark:border-slate-800 dark:bg-slate-950"
                  >
                    <Volume2 className="h-3 w-3 text-teal-500" />
                    <strong className="text-slate-900 dark:text-white">{v.word}</strong>
                    <span className="text-slate-500">· {v.meaningVi}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Comprehension Check */}
            <div className="rounded-xl border border-indigo-500/25 bg-indigo-500/5 p-3">
              <div className="text-xs font-bold text-indigo-700 dark:text-indigo-300">
                Mini Quiz kiểm tra nghe hiểu (+{activeItem.xpReward} XP)
              </div>
              <p className="mt-1 text-xs font-semibold text-slate-900 dark:text-white">
                {activeItem.quiz.prompt}
              </p>
              <div className="mt-2 space-y-1.5">
                {activeItem.quiz.options.map((opt, idx) => {
                  let cls =
                    'border-slate-200 bg-white text-slate-800 hover:border-indigo-400 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200';
                  if (quizChoice !== null) {
                    if (idx === activeItem.quiz.correctIndex)
                      cls = 'border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300';
                    else if (idx === quizChoice)
                      cls = 'border-rose-500 bg-rose-500/15 text-rose-700 dark:text-rose-300';
                  }
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={quizChoice !== null}
                      onClick={() => handleQuizAnswer(idx)}
                      className={`w-full rounded-lg border px-3 py-1.5 text-left text-xs font-medium transition ${cls}`}
                    >
                      <span className="mr-1.5 font-mono font-bold">{['A', 'B', 'C', 'D'][idx]}.</span>
                      {opt}
                    </button>
                  );
                })}
              </div>
              {quizChoice !== null && (
                <p className="mt-2 text-[11px] text-slate-700 dark:text-slate-300">
                  {activeItem.quiz.explanationVi}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
