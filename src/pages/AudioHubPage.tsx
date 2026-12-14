import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Clock,
  Disc3,
  ExternalLink,
  Headphones,
  Heart,
  History,
  Loader2,
  Music,
  Pause,
  Play,
  Radio,
  RotateCcw,
  Search,
  SkipForward,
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

const ALL_GENRES: AudioHubGenre[] = [
  'comedy',
  'horror',
  'mystery',
  'scifi',
  'motivation',
  'music',
  'lifestyle',
];

const QUICK_SONG_SUGGESTIONS = [
  'Until I Found You',
  'See You Again',
  'Someone Like You',
  'Counting Stars',
  'Love Story Taylor Swift',
  'Memories Maroon 5',
  'Shape of You',
  'A Thousand Years',
];

interface YouTubeSearchResult {
  videoId: string;
  title: string;
  channel: string;
  duration: string;
  thumbnail: string;
}

interface DirectAudioPreview {
  trackName: string;
  artistName: string;
  previewUrl: string;
  artworkUrl?: string;
}

function isIosOrMobileSafari(): boolean {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent || '';
  const isIos =
    /iPad|iPhone|iPod/.test(ua) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const isSafari = /^((?!chrome|android).)*safari/i.test(ua);
  return isIos || isSafari;
}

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
    recordDailySongPlayed,
    setAudioNowPlaying,
  } = useAppState();

  const hub = state.audioHub;
  const today = getLocalDateKey();
  const todaySeconds = hub?.dailySecondsByDate?.[today] ?? 0;
  const targetMinutes = hub?.dailyTargetMinutes ?? 30;
  const todayMinutesWhole = Math.floor(todaySeconds / 60);
  const todayRemSecs = todaySeconds % 60;
  const goalPct = Math.min(100, Math.round((todaySeconds / (targetMinutes * 60)) * 100));

  // Daily 5-Songs Mission state (defensive array guards for cross-device cloud sync)
  const songTarget = hub?.dailySongTarget ?? 5;
  const todaySongs = Array.isArray(hub?.dailySongsByDate?.[today])
    ? hub.dailySongsByDate[today]
    : [];
  const savedCustomSongs = Array.isArray(hub?.savedCustomSongs) ? hub.savedCustomSongs : [];

  const preferredGenres = Array.isArray(hub?.preferredGenres)
    ? hub.preferredGenres
    : (['comedy', 'horror', 'music'] as AudioHubGenre[]);
  const completedIds = Array.isArray(hub?.completedItemIds) ? hub.completedItemIds : [];
  const favoriteIds = Array.isArray(hub?.favoriteItemIds) ? hub.favoriteItemIds : [];
  const recentHistory = Array.isArray(hub?.recentHistory) ? hub.recentHistory : [];

  const [categoryTab, setCategoryTab] = useState<'all' | AudioHubCategory | 'history'>('all');
  const [genreFilter, setGenreFilter] = useState<'all' | AudioHubGenre>('all');
  const [activeItem, setActiveItem] = useState<AudioHubItem>(
    () => AUDIO_HUB_ITEMS.find((i) => i.id === hub?.lastPlayedItemId) ?? AUDIO_HUB_ITEMS[0]
  );

  // Spoken TTS Playback state (Stories / Podcasts / Song study notes)
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeLineIdx, setActiveLineIdx] = useState(0);
  const [rate, setRate] = useState(0.95);
  const [showViSub, setShowViSub] = useState(true);
  const [quizChoice, setQuizChoice] = useState<number | null>(null);
  const [playbackError, setPlaybackError] = useState<string | null>(null);

  // In-app Song Search + YouTube Embed + Direct Audio Preview
  const [searchInput, setSearchInput] = useState('');
  const [preferLyrics, setPreferLyrics] = useState(true);
  const [searching, setSearching] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [searchResults, setSearchResults] = useState<YouTubeSearchResult[]>([]);
  const [customSong, setCustomSong] = useState<YouTubeSearchResult | null>(null);
  const [youtubeAutoplay, setYoutubeAutoplay] = useState(false);
  const [youtubeTracking, setYoutubeTracking] = useState(() => Boolean(activeItem.youtubeVideoId));
  const [playerReloadNonce, setPlayerReloadNonce] = useState(0);
  const [songSessionSec, setSongSessionSec] = useState(0);
  const [directPreview, setDirectPreview] = useState<DirectAudioPreview | null>(null);

  const playerCardRef = useRef<HTMLDivElement | null>(null);
  const allowIframeAutoplay = useMemo(() => !isIosOrMobileSafari(), []);

  const activeItemRef = useRef(activeItem);
  activeItemRef.current = activeItem;
  const customSongRef = useRef(customSong);
  customSongRef.current = customSong;
  const autoCountedKeyRef = useRef<string | null>(null);

  const activeYoutubeId = customSong?.videoId ?? activeItem.youtubeVideoId ?? null;
  const activeSongKey = customSong
    ? `yt-${customSong.videoId}`
    : activeItem.category === 'song'
      ? activeItem.id
      : null;
  const isCurrentSongCountedToday = Boolean(activeSongKey && todaySongs.includes(activeSongKey));

  // Cleanup audio & live now-playing indicator on unmount
  useEffect(() => {
    return () => {
      audioEngine.stop();
      setAudioNowPlaying(null, false);
    };
  }, [setAudioNowPlaying]);

  // Publish live now-playing title to AppState -> synced to Admin in near-real-time
  useEffect(() => {
    const activelyListening =
      (isPlaying && !isPaused) || (Boolean(activeYoutubeId) && youtubeTracking);
    if (activelyListening) {
      const title = customSong ? customSong.title : activeItem.title;
      setAudioNowPlaying(title, true);
    } else {
      setAudioNowPlaying(null, false);
    }
  }, [isPlaying, isPaused, activeYoutubeId, youtubeTracking, customSong, activeItem, setAudioNowPlaying]);

  // Fetch non-blocking iTunes direct MP3/M4A audio preview for any active song
  const fetchDirectPreview = async (query: string) => {
    try {
      const clean = query
        .replace(/\(.*?\)|\[.*?\]|lyrics?|official|video|music|audio/gi, '')
        .replace(/—/g, ' ')
        .trim();
      if (!clean) {
        setDirectPreview(null);
        return;
      }
      const res = await fetch(
        `https://itunes.apple.com/search?term=${encodeURIComponent(clean)}&media=music&entity=song&limit=1`
      );
      if (!res.ok) {
        setDirectPreview(null);
        return;
      }
      const data = (await res.json()) as {
        results?: {
          trackName?: string;
          artistName?: string;
          previewUrl?: string;
          artworkUrl100?: string;
        }[];
      };
      const first = data.results?.[0];
      if (first?.previewUrl) {
        setDirectPreview({
          trackName: first.trackName ?? clean,
          artistName: first.artistName ?? '',
          previewUrl: first.previewUrl,
          artworkUrl: first.artworkUrl100,
        });
      } else {
        setDirectPreview(null);
      }
    } catch {
      setDirectPreview(null);
    }
  };

  // Load direct audio preview automatically when switching built-in songs
  useEffect(() => {
    if (customSong) {
      void fetchDirectPreview(customSong.title);
    } else if (activeItem.category === 'song') {
      void fetchDirectPreview(activeItem.title);
    } else {
      setDirectPreview(null);
    }
  }, [customSong, activeItem]);

  // Live listening tracker: records 30m/day target AND auto-counts 5 songs/day after 20s!
  useEffect(() => {
    const activelyListening =
      (isPlaying && !isPaused) || (Boolean(activeYoutubeId) && youtubeTracking);
    if (!activelyListening) return;

    const timer = window.setInterval(() => {
      const curr = activeItemRef.current;
      const custom = customSongRef.current;

      recordAudioListeningSeconds({
        itemId: custom ? `yt-${custom.videoId}` : curr.id,
        title: custom ? custom.title : curr.title,
        category: custom ? 'song' : curr.category,
        genre: custom ? 'music' : curr.genre,
        seconds: 5,
        videoId: custom?.videoId ?? curr.youtubeVideoId,
        channel: custom?.channel ?? curr.artistOrHost,
        duration: custom?.duration,
        thumbnail: custom?.thumbnail,
      });

      if (custom || curr.category === 'song') {
        setSongSessionSec((prev) => prev + 5);
      }
    }, 5000);

    return () => window.clearInterval(timer);
  }, [
    isPlaying,
    isPaused,
    activeYoutubeId,
    youtubeTracking,
    recordAudioListeningSeconds,
  ]);

  // Separate effect for auto-counting the 5-songs/day goal once 10s of listening is reached
  // (keeps state updates cleanly outside of setState updaters)
  useEffect(() => {
    if (songSessionSec < 10) return;
    const curr = activeItemRef.current;
    const custom = customSongRef.current;
    if (!custom && curr.category !== 'song') return;
    const songKey = custom ? `yt-${custom.videoId}` : curr.id;
    if (autoCountedKeyRef.current === songKey) return;
    autoCountedKeyRef.current = songKey;
    recordDailySongPlayed({
      songKey,
      title: custom ? custom.title : curr.title,
      videoId: custom?.videoId ?? curr.youtubeVideoId,
      channel: custom?.channel ?? curr.artistOrHost,
      duration: custom?.duration,
      thumbnail: custom?.thumbnail,
    });
  }, [songSessionSec, recordDailySongPlayed]);

  const filteredItems = useMemo(() => {
    return AUDIO_HUB_ITEMS.filter((item) => {
      if (categoryTab !== 'all' && categoryTab !== 'history' && item.category !== categoryTab) {
        return false;
      }
      if (genreFilter !== 'all' && item.genre !== genreFilter) return false;
      return true;
    }).sort((a, b) => {
      const aPref = preferredGenres.includes(a.genre) ? 1 : 0;
      const bPref = preferredGenres.includes(b.genre) ? 1 : 0;
      return bPref - aPref;
    });
  }, [categoryTab, genreFilter, preferredGenres]);

  const scrollToPlayerOnMobile = () => {
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      playerCardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const selectItem = (item: AudioHubItem) => {
    audioEngine.stop();
    setIsPlaying(false);
    setIsPaused(false);
    setProgress(0);
    setActiveLineIdx(0);
    setQuizChoice(null);
    setPlaybackError(null);
    setCustomSong(null);
    setSongSessionSec(0);
    autoCountedKeyRef.current = null;
    setYoutubeAutoplay(Boolean(item.youtubeVideoId) && allowIframeAutoplay);
    setYoutubeTracking(Boolean(item.youtubeVideoId));
    setActiveItem(item);

    // Record immediately when learner opens a built-in song so Admin sees it right away
    if (item.youtubeVideoId) {
      // Avoid Web Audio SFX colliding with iOS Safari's YouTube media audio session
      audioEngine.suspendSfxForMedia();
      recordAudioListeningSeconds({
        itemId: item.id,
        title: item.title,
        category: item.category,
        genre: item.genre,
        seconds: 5,
        videoId: item.youtubeVideoId,
        channel: item.artistOrHost,
      });
      setSongSessionSec(5);
    } else if (item.genre === 'horror' || item.genre === 'mystery') {
      audioEngine.playSoundEffect('spooky');
    } else {
      audioEngine.playSoundEffect('click');
    }
    scrollToPlayerOnMobile();
  };

  const playCustomVideo = (video: YouTubeSearchResult) => {
    audioEngine.stop();
    // Keep iOS Safari hardware audio session dedicated to YouTube (prevents "second song fails" bug)
    audioEngine.suspendSfxForMedia();
    setIsPlaying(false);
    setIsPaused(false);
    setSearchError(null);
    setCustomSong(video);
    setSongSessionSec(5);
    autoCountedKeyRef.current = null;
    setYoutubeAutoplay(allowIframeAutoplay);
    setYoutubeTracking(true);
    // Immediately record & save searched song so Admin and Playlist see it without waiting
    recordAudioListeningSeconds({
      itemId: `yt-${video.videoId}`,
      title: video.title,
      category: 'song',
      genre: 'music',
      seconds: 5,
      videoId: video.videoId,
      channel: video.channel,
      duration: video.duration,
      thumbnail: video.thumbnail,
    });
    scrollToPlayerOnMobile();
  };

  const cycleNextSearchResult = () => {
    if (searchResults.length < 2) return;
    const currentIdx = searchResults.findIndex((r) => r.videoId === customSong?.videoId);
    const nextIdx = (currentIdx + 1) % searchResults.length;
    playCustomVideo(searchResults[nextIdx]);
  };

  const runSongSearch = async (rawQuery: string) => {
    const q = rawQuery.trim();
    if (!q) return;

    // 1. Direct YouTube URL / Video ID support
    const directId = extractYouTubeId(q);
    if (directId) {
      playCustomVideo({
        videoId: directId,
        title: `YouTube Video (${directId})`,
        channel: 'YouTube',
        duration: '',
        thumbnail: `https://i.ytimg.com/vi/${directId}/hqdefault.jpg`,
      });
      return;
    }

    // 2. Real-time YouTube search by song name -> auto-play #1 result right inside the app!
    setSearching(true);
    setSearchError(null);
    try {
      const effectiveQuery =
        preferLyrics && !/lyric/i.test(q) ? `${q} lyrics` : q;
      const res = await fetch(
        `/api/youtube-search?q=${encodeURIComponent(effectiveQuery)}&limit=6`
      );
      if (!res.ok) {
        throw new Error(`Không tìm được video (HTTP ${res.status})`);
      }
      const data = (await res.json()) as {
        results?: YouTubeSearchResult[];
        error?: string;
      };
      const list = data.results ?? [];
      if (list.length === 0) {
        setSearchResults([]);
        setSearchError('Không tìm thấy video phù hợp. Thử nhập tên bài hát + tên ca sĩ nhé!');
        audioEngine.playSoundEffect('wrong');
        return;
      }
      setSearchResults(list);
      playCustomVideo(list[0]);
    } catch (err) {
      setSearchError(
        err instanceof Error
          ? `${err.message} — bạn vẫn có thể dán thẳng link YouTube vào ô trên!`
          : 'Lỗi tìm kiếm YouTube.'
      );
      audioEngine.playSoundEffect('wrong');
    } finally {
      setSearching(false);
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void runSongSearch(searchInput);
  };

  const handleMarkCurrentSongDone = () => {
    if (!activeSongKey) return;
    recordDailySongPlayed({
      songKey: activeSongKey,
      title: customSong ? customSong.title : activeItem.title,
      videoId: customSong?.videoId ?? activeItem.youtubeVideoId,
      channel: customSong?.channel ?? activeItem.artistOrHost,
      duration: customSong?.duration,
      thumbnail: customSong?.thumbnail,
    });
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
        if (activeItem.category === 'song') {
          recordDailySongPlayed({
            songKey: activeItem.id,
            title: activeItem.title,
            videoId: activeItem.youtubeVideoId,
            channel: activeItem.artistOrHost,
          });
        }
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
      if (activeItem.category === 'song') {
        recordDailySongPlayed({
          songKey: activeItem.id,
          title: activeItem.title,
          videoId: activeItem.youtubeVideoId,
          channel: activeItem.artistOrHost,
        });
      }
    }
  };

  const totalMinutesAllTime = Math.round((hub?.totalSecondsListened ?? 0) / 60);

  return (
    <div className="space-y-4">
      {/* Compact Hero + Dual Daily Targets (30m/day Audio + 5 Songs/day Music Mission) */}
      <section className="hero-mesh relative overflow-hidden rounded-2xl border border-indigo-200/80 p-4 shadow-sm dark:border-indigo-500/25 sm:p-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-pink-500 to-indigo-600 px-3 py-0.5 text-[11px] font-bold text-white shadow-sm">
                <Headphones className="h-3.5 w-3.5" /> Audio Lounge · 30 Phút + 5 Bài Nhạc / Ngày
              </span>
              <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[11px] font-bold text-emerald-600 dark:text-emerald-300">
                Tổng đã nghe: <AnimatedNumber value={totalMinutesAllTime} suffix="m" /> ·{' '}
                {completedIds.length}/{AUDIO_HUB_ITEMS.length} bài
              </span>
            </div>
            <h1 className="mt-2 text-lg font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-xl">
              Nghe Nhạc Anh, Truyện Ngắn &amp; Podcast Trực Tiếp Trên App
            </h1>
            <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
              Gõ tên bất kỳ bài hát tiếng Anh nào để tìm &amp; phát ngay trên app — hoàn thành{' '}
              <strong>5 bài nhạc/ngày (+120 XP)</strong> và <strong>30 phút nghe/ngày (+150 XP)</strong>!
            </p>
          </div>

          {/* Dual Compact Daily Goal Cards */}
          <div className="grid w-full shrink-0 grid-cols-1 gap-2.5 sm:grid-cols-2 lg:w-[440px]">
            {/* Target 1: 5 Songs / Day */}
            <div className="rounded-2xl border border-pink-500/30 bg-white/90 p-3 shadow-sm backdrop-blur dark:bg-slate-950/80">
              <div className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-1.5 font-bold text-slate-800 dark:text-slate-100">
                  <Disc3 className="h-3.5 w-3.5 text-pink-500" />
                  Nhạc hôm nay
                </span>
                <span className="font-mono font-extrabold text-pink-600 dark:text-pink-400">
                  {Math.min(todaySongs.length, songTarget)} / {songTarget} bài
                </span>
              </div>
              <div className="mt-2 flex items-center gap-1.5">
                {Array.from({ length: songTarget }).map((_, idx) => {
                  const filled = idx < todaySongs.length;
                  return (
                    <div
                      key={idx}
                      className={`flex h-6 flex-1 items-center justify-center rounded-lg border text-[10px] font-bold transition-all ${
                        filled
                          ? 'border-pink-500 bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-xs'
                          : 'border-slate-200 bg-slate-100 text-slate-400 dark:border-slate-800 dark:bg-slate-900'
                      }`}
                    >
                      {filled ? '♪' : idx + 1}
                    </div>
                  );
                })}
              </div>
              <div className="mt-1.5 flex items-center justify-between text-[10px] text-slate-500 dark:text-slate-400">
                <span>
                  {todaySongs.length >= songTarget
                    ? '🎉 Xong 5 bài/ngày!'
                    : `Còn ${songTarget - todaySongs.length} bài nữa`}
                </span>
                <span className="font-mono font-bold text-pink-500">+120 XP</span>
              </div>
            </div>

            {/* Target 2: 30 Min / Day */}
            <div className="rounded-2xl border border-indigo-500/25 bg-white/90 p-3 shadow-sm backdrop-blur dark:bg-slate-950/80">
              <div className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-1.5 font-bold text-slate-800 dark:text-slate-100">
                  <Clock className="h-3.5 w-3.5 text-teal-500" />
                  Thời lượng nghe
                </span>
                <span className="font-mono font-extrabold text-indigo-600 dark:text-teal-300">
                  {todayMinutesWhole}m {String(todayRemSecs).padStart(2, '0')}s / {targetMinutes}m
                </span>
              </div>
              <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                <div
                  className="btn-shimmer h-full rounded-full bg-gradient-to-r from-indigo-500 to-teal-400 transition-all duration-500"
                  style={{ width: `${Math.max(goalPct > 0 ? 4 : 0, goalPct)}%` }}
                />
              </div>
              <div className="mt-2 flex items-center justify-between text-[10px] text-slate-500 dark:text-slate-400">
                <span>
                  {goalPct >= 100
                    ? '🎉 Đã đủ 30 phút!'
                    : `Còn ${Math.max(0, targetMinutes - todayMinutesWhole)} phút nữa`}
                </span>
                <span className="font-mono font-bold text-amber-500">+150 XP</span>
              </div>
            </div>
          </div>
        </div>

        {/* User Genre Preferences Bar */}
        <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-slate-200/70 pt-2.5 dark:border-white/10">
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
                className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold transition ${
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

      {/* SMART IN-APP MUSIC SEARCH BAR: Type ANY song name -> Auto-Find YouTube Video & Play Immediately! */}
      <section className="rounded-2xl border border-pink-500/30 bg-white p-3.5 shadow-sm dark:border-pink-500/25 dark:bg-slate-900/85">
        <form onSubmit={handleSearchSubmit} className="flex flex-wrap items-center gap-2">
          <div className="relative min-w-[220px] flex-1">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-pink-500" />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => {
                setSearchInput(e.target.value);
                setSearchError(null);
              }}
              placeholder="Nhập tên bài hát tiếng Anh (VD: Until I Found You, Shape of You...) hoặc dán link YouTube..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs text-slate-900 outline-none focus:border-pink-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            />
          </div>

          <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 text-[11px] font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300">
            <input
              type="checkbox"
              checked={preferLyrics}
              onChange={(e) => setPreferLyrics(e.target.checked)}
              className="h-3.5 w-3.5 accent-pink-500"
            />
            Ưu tiên bản Lyrics
          </label>

          <button
            type="submit"
            disabled={searching}
            className="btn-shimmer inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-rose-600 to-pink-500 px-4 py-2 text-xs font-bold text-white shadow-sm disabled:opacity-60"
          >
            {searching ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" /> Đang tìm...
              </>
            ) : (
              <>
                <Youtube className="h-3.5 w-3.5" /> Tìm &amp; Phát ngay
              </>
            )}
          </button>
        </form>

        {/* 1-Click Popular Song Chips */}
        <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
            Gợi ý nghe nhanh:
          </span>
          {QUICK_SONG_SUGGESTIONS.map((songName) => (
            <button
              key={songName}
              type="button"
              onClick={() => {
                setSearchInput(songName);
                void runSongSearch(songName);
              }}
              className="rounded-full border border-pink-500/20 bg-pink-500/5 px-2.5 py-0.5 text-[11px] font-semibold text-pink-700 transition hover:bg-pink-500/15 dark:text-pink-300"
            >
              ♪ {songName}
            </button>
          ))}
        </div>

        {searchError && <p className="mt-2 text-xs font-medium text-rose-500">{searchError}</p>}

        {/* Live YouTube Search Results Switcher (Pick alternate upload/lyric video in 1 click) */}
        {searchResults.length > 0 && (
          <div className="mt-3 border-t border-slate-200 pt-2.5 dark:border-slate-800">
            <div className="mb-1.5 flex items-center justify-between text-[11px]">
              <span className="font-bold text-slate-700 dark:text-slate-200">
                Kết quả tìm kiếm YouTube (Chạm để đổi bản phát ngay trên App):
              </span>
              <button
                type="button"
                onClick={() => setSearchResults([])}
                className="text-slate-400 hover:text-slate-700 dark:hover:text-white"
              >
                Thu gọn
              </button>
            </div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {searchResults.map((v) => {
                const isNow = customSong?.videoId === v.videoId;
                return (
                  <button
                    key={v.videoId}
                    type="button"
                    onClick={() => playCustomVideo(v)}
                    className={`flex items-center gap-2.5 rounded-xl border p-2 text-left transition ${
                      isNow
                        ? 'border-pink-500 bg-pink-500/10 ring-1 ring-pink-500/30'
                        : 'border-slate-200 bg-slate-50 hover:border-pink-400/50 dark:border-slate-800 dark:bg-slate-950/60'
                    }`}
                  >
                    <img
                      src={v.thumbnail}
                      alt={v.title}
                      className="h-11 w-16 shrink-0 rounded-lg object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="line-clamp-1 text-[11px] font-bold text-slate-900 dark:text-white">
                        {v.title}
                      </div>
                      <div className="mt-0.5 flex items-center justify-between text-[10px] text-slate-500">
                        <span className="truncate">{v.channel}</span>
                        {v.duration && <span className="ml-1 shrink-0 font-mono">{v.duration}</span>}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {/* Main Split Workspace: Player FIRST on Mobile/iPhone (order-1), Sticky Right on Desktop */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* LEFT (Desktop) / BOTTOM (Mobile): Category Tabs + Saved Custom Songs + Curated Cards */}
        <div className="order-2 space-y-3 lg:order-1 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: 'all', label: `Tất cả (${AUDIO_HUB_ITEMS.length})`, icon: Sparkles },
                  { id: 'song', label: `Nhạc Anh (${todaySongs.length}/${songTarget})`, icon: Music },
                  { id: 'story', label: 'Truyện ngắn', icon: BookOpen },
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

          {/* User's Saved Custom Songs (Quick Replay Playlist) */}
          {(categoryTab === 'song' || categoryTab === 'all') && savedCustomSongs.length > 0 && (
            <div className="rounded-2xl border border-pink-500/20 bg-pink-500/5 p-3">
              <div className="mb-2 flex items-center justify-between text-xs font-bold text-pink-700 dark:text-pink-300">
                <span className="inline-flex items-center gap-1.5">
                  <Music className="h-3.5 w-3.5" /> Playlist bài hát bạn đã tìm ({savedCustomSongs.length})
                </span>
                <span className="text-[10px] font-normal opacity-80">Chạm để phát lại</span>
              </div>
              <div className="flex gap-2 overflow-x-auto pb-1">
                {savedCustomSongs.slice(0, 8).map((s) => (
                  <button
                    key={s.videoId}
                    type="button"
                    onClick={() =>
                      playCustomVideo({
                        videoId: s.videoId,
                        title: s.title,
                        channel: s.channel,
                        duration: s.duration ?? '',
                        thumbnail:
                          s.thumbnail ?? `https://i.ytimg.com/vi/${s.videoId}/hqdefault.jpg`,
                      })
                    }
                    className={`flex w-44 shrink-0 items-center gap-2 rounded-xl border p-1.5 text-left transition ${
                      customSong?.videoId === s.videoId
                        ? 'border-pink-500 bg-white dark:bg-slate-900'
                        : 'border-pink-500/20 bg-white/80 hover:border-pink-400 dark:bg-slate-900/70'
                    }`}
                  >
                    <img
                      src={s.thumbnail ?? `https://i.ytimg.com/vi/${s.videoId}/hqdefault.jpg`}
                      alt={s.title}
                      className="h-9 w-12 shrink-0 rounded-md object-cover"
                    />
                    <div className="min-w-0">
                      <div className="line-clamp-1 text-[11px] font-bold text-slate-900 dark:text-white">
                        {s.title}
                      </div>
                      <div className="truncate text-[10px] text-slate-500">{s.channel}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {categoryTab === 'history' ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/80">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Nhật Ký Nghe Gần Đây (Tự động lưu Local &amp; Cloud)
              </h3>
              {recentHistory.length === 0 ? (
                <p className="mt-3 text-xs text-slate-500">
                  Bạn chưa phát bài nghe nào. Tìm tên bài hát ở ô trên hoặc chọn một truyện ngắn / podcast để bắt đầu mục tiêu 5 bài nhạc &amp; 30 phút/ngày nhé!
                </p>
              ) : (
                <div className="mt-3 space-y-2">
                  {recentHistory.map((h, i) => {
                    const matched = AUDIO_HUB_ITEMS.find((x) => x.id === h.itemId);
                    const ytId = h.itemId.startsWith('yt-') ? h.itemId.slice(3) : null;
                    return (
                      <div
                        key={`${h.itemId}-${i}`}
                        className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs dark:border-slate-800 dark:bg-slate-950/60"
                      >
                        <div className="min-w-0">
                          <div className="truncate font-bold text-slate-900 dark:text-white">
                            {AUDIO_GENRE_META[h.genre]?.emoji ?? '🎵'} {h.title}
                          </div>
                          <div className="text-[11px] text-slate-500">
                            {new Date(h.playedAt).toLocaleString('vi-VN')} · Đã nghe{' '}
                            {Math.max(1, Math.round(h.seconds / 60))} phút ({h.seconds}s)
                          </div>
                        </div>
                        {matched ? (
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
                        ) : ytId ? (
                          <button
                            type="button"
                            onClick={() => {
                              playCustomVideo({
                                videoId: ytId,
                                title: h.title,
                                channel: 'YouTube',
                                duration: '',
                                thumbnail: `https://i.ytimg.com/vi/${ytId}/hqdefault.jpg`,
                              });
                              setCategoryTab('song');
                            }}
                            className="shrink-0 rounded-lg bg-pink-600 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-pink-500"
                          >
                            Phát lại
                          </button>
                        ) : null}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {filteredItems.map((item) => {
                const selected = !customSong && activeItem.id === item.id;
                const done = completedIds.includes(item.id) || todaySongs.includes(item.id);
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
                      <span
                        className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-bold ${meta.badgeClass}`}
                      >
                        {meta.emoji} {meta.labelVi}
                      </span>
                      <div className="flex items-center gap-1.5">
                        {item.youtubeVideoId && (
                          <span className="rounded-full bg-rose-500/15 px-1.5 py-0.5 text-[10px] font-bold text-rose-600 dark:text-rose-300">
                            ▶ YouTube
                          </span>
                        )}
                        {isPreferred && !item.youtubeVideoId && (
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
                      <span>
                        ~{item.estimatedMinutes} phút · {item.difficulty}
                      </span>
                      <span className="font-bold text-indigo-500">+{item.xpReward} XP</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* RIGHT (Desktop) / TOP (Mobile): Interactive Studio Player + In-App YouTube + Direct Audio */}
        <div ref={playerCardRef} className="order-1 lg:order-2 lg:col-span-5">
          <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-md dark:border-slate-800 dark:bg-slate-900/90 lg:sticky lg:top-16">
            {activeYoutubeId ? (
              <div className="space-y-2">
                <div className="aspect-video overflow-hidden rounded-xl border border-slate-200 bg-black shadow-sm dark:border-slate-700">
                  <iframe
                    key={`${activeYoutubeId}-${playerReloadNonce}`}
                    src={`https://www.youtube.com/embed/${activeYoutubeId}?rel=0&modestbranding=1&playsinline=1${
                      youtubeAutoplay && allowIframeAutoplay ? '&autoplay=1' : ''
                    }`}
                    title={customSong ? customSong.title : activeItem.title}
                    referrerPolicy="strict-origin-when-cross-origin"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
                    allowFullScreen
                    className="h-full w-full"
                  />
                </div>
                {!allowIframeAutoplay && (
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    📱 Trên iPhone/Safari: chạm nút ▶ trên video để phát mượt không bị lỗi tự phát.
                  </p>
                )}

                {/* Live 30m/day & 5-Songs/day Tracking Bar */}
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-pink-500/25 bg-pink-500/5 px-3 py-2 text-[11px]">
                  <div className="flex flex-wrap items-center gap-1.5">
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
                      {youtubeTracking ? 'Đang tính giờ 30p/ngày' : 'Bật tính giờ'}
                    </button>

                    {activeSongKey &&
                      (isCurrentSongCountedToday ? (
                        <span className="inline-flex items-center gap-1 rounded-lg bg-pink-500/15 px-2 py-1 font-bold text-pink-600 dark:text-pink-300">
                          <CheckCircle2 className="h-3 w-3" /> Đã tính bài hôm nay
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={handleMarkCurrentSongDone}
                          className="inline-flex items-center gap-1 rounded-lg border border-pink-500/40 bg-white px-2 py-1 font-bold text-pink-600 transition hover:bg-pink-500 hover:text-white dark:bg-slate-900 dark:text-pink-300"
                          title="Tự động tính sau 10 giây nghe, hoặc bấm để ghi nhận ngay"
                        >
                          <Music className="h-3 w-3" />
                          {youtubeTracking && songSessionSec > 0 && songSessionSec < 10
                            ? `Tự tính sau ${10 - songSessionSec}s`
                            : 'Tính bài (+1/5)'}
                        </button>
                      ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        audioEngine.suspendSfxForMedia();
                        setPlayerReloadNonce((n) => n + 1);
                      }}
                      className="inline-flex items-center gap-1 font-semibold text-slate-600 hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-400"
                      title="Tải lại khung video nếu iPhone bị đơ"
                    >
                      <RotateCcw className="h-3 w-3" /> Tải lại
                    </button>
                    {searchResults.length > 1 && customSong && (
                      <button
                        type="button"
                        onClick={cycleNextSearchResult}
                        className="inline-flex items-center gap-1 font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
                      >
                        <SkipForward className="h-3 w-3" /> Đổi bản khác
                      </button>
                    )}
                    {customSong && (
                      <button
                        type="button"
                        onClick={() => {
                          setCustomSong(null);
                          setSongSessionSec(0);
                          setYoutubeTracking(Boolean(activeItem.youtubeVideoId));
                        }}
                        className="font-semibold text-slate-500 hover:text-slate-900 dark:hover:text-white"
                      >
                        Về bài học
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

                {/* Native HTML5 Direct Audio Fallback (iTunes Official Audio Preview, preload=none for iOS safety) */}
                {directPreview && (
                  <div className="rounded-xl border border-indigo-500/20 bg-slate-50 p-2.5 dark:bg-slate-950/70">
                    <div className="mb-1 flex items-center justify-between text-[10px]">
                      <span className="inline-flex items-center gap-1 font-bold text-indigo-600 dark:text-indigo-300">
                        <Volume2 className="h-3 w-3" /> Nghe trực tiếp (Audio gốc):{' '}
                        {directPreview.trackName}
                        {directPreview.artistName ? ` — ${directPreview.artistName}` : ''}
                      </span>
                    </div>
                    <audio
                      key={directPreview.previewUrl}
                      controls
                      preload="none"
                      src={directPreview.previewUrl}
                      onPlay={() => {
                        audioEngine.suspendSfxForMedia();
                        setYoutubeTracking(true);
                      }}
                      className="h-8 w-full"
                    />
                  </div>
                )}
              </div>
            ) : (
              <AudioCoverArt
                motif={activeItem.coverMotif}
                playing={isPlaying && !isPaused}
                className="h-28"
              />
            )}

            {/* Active Track / Story Metadata */}
            {customSong ? (
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-bold text-pink-500">
                    {customSong.channel} {customSong.duration ? `· ${customSong.duration}` : ''}
                  </span>
                  <span className="rounded-full bg-pink-500/15 px-2 py-0.5 font-mono text-[10px] font-bold text-pink-600 dark:text-pink-300">
                    +20 XP / bài mới
                  </span>
                </div>
                <h2 className="mt-1 text-base font-extrabold text-slate-900 dark:text-white">
                  {customSong.title}
                </h2>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Mẹo học qua nhạc: Bật phụ đề tiếng Anh hoặc xem lời trên video, nhẩm theo (shadowing) để quen nối âm và ngữ điệu tự nhiên.
                </p>
              </div>
            ) : (
              <>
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

                {/* Spoken Audio Controls */}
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
                            {isPaused
                              ? 'Nghe tiếp'
                              : activeYoutubeId
                                ? 'Nghe đọc phân tích'
                                : 'Nghe ngay'}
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

                    <div className="flex items-center gap-1">
                      {[0.8, 0.95, 1.15].map((spd) => (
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
                    {activeItem.lines.map((line, i) => {
                      const active = isPlaying && activeLineIdx === i;
                      return (
                        <button
                          key={i}
                          type="button"
                          onClick={() => {
                            audioEngine.speakWord(line.text, rate);
                            setActiveLineIdx(i);
                          }}
                          className={`w-full rounded-xl border p-2.5 text-left transition ${
                            active
                              ? 'border-indigo-500 bg-indigo-500/10 shadow-xs'
                              : 'border-slate-200 bg-slate-50/70 hover:border-indigo-300 dark:border-slate-800 dark:bg-slate-950/60'
                          }`}
                        >
                          <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-indigo-500">
                            <Volume2 className="h-3 w-3" /> {line.speaker}
                          </div>
                          <p className="mt-0.5 text-xs font-semibold leading-relaxed text-slate-900 dark:text-white">
                            {line.text}
                          </p>
                          {showViSub && (
                            <p className="mt-0.5 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                              {line.vi}
                            </p>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Key Vocabulary Chips */}
                <div>
                  <div className="mb-1.5 text-xs font-bold text-slate-800 dark:text-slate-200">
                    Từ vựng hay trong bài (Chạm để nghe phát âm)
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {activeItem.vocabulary.map((v) => (
                      <button
                        key={v.word}
                        type="button"
                        onClick={() => audioEngine.speakWord(v.word, 0.9)}
                        className="rounded-xl border border-slate-200 bg-slate-50 p-2 text-left transition hover:border-teal-400 dark:border-slate-800 dark:bg-slate-950/60"
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-xs font-bold text-indigo-600 dark:text-indigo-300">
                            {v.word}
                          </span>
                          <span className="font-mono text-[9px] text-slate-400">
                            {v.partOfSpeech}
                          </span>
                        </div>
                        <div className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-400">
                          {v.meaningVi}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Quick Comprehension Mini Quiz */}
                <div className="rounded-xl border border-teal-500/30 bg-teal-500/5 p-3">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-teal-600 dark:text-teal-300">
                    Mini Quiz hiểu bài (+{activeItem.xpReward} XP)
                  </div>
                  <p className="mt-1 text-xs font-bold text-slate-900 dark:text-white">
                    {activeItem.quiz.prompt}
                  </p>
                  <div className="mt-2 space-y-1.5">
                    {activeItem.quiz.options.map((opt, idx) => {
                      const picked = quizChoice === idx;
                      const isCorrect = idx === activeItem.quiz.correctIndex;
                      let cls =
                        'border-slate-200 bg-white text-slate-700 hover:border-indigo-400 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200';
                      if (quizChoice !== null) {
                        if (isCorrect) {
                          cls =
                            'border-emerald-500 bg-emerald-500/15 font-bold text-emerald-700 dark:text-emerald-300';
                        } else if (picked) {
                          cls =
                            'border-rose-500 bg-rose-500/15 text-rose-700 dark:text-rose-300';
                        }
                      }
                      return (
                        <button
                          key={idx}
                          type="button"
                          disabled={quizChoice !== null}
                          onClick={() => handleQuizAnswer(idx)}
                          className={`w-full rounded-lg border px-2.5 py-1.5 text-left text-xs transition ${cls}`}
                        >
                          ({['A', 'B', 'C', 'D'][idx]}) {opt}
                        </button>
                      );
                    })}
                  </div>
                  {quizChoice !== null && (
                    <p className="mt-2 text-[11px] leading-relaxed text-slate-600 dark:text-slate-300">
                      💡 {activeItem.quiz.explanationVi}
                    </p>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
