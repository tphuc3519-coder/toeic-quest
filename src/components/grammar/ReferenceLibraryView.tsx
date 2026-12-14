import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookMarked,
  CheckCircle2,
  FileText,
  HelpCircle,
  Link2,
  ListChecks,
  Play,
  Search,
  Sparkles,
  Table,
} from 'lucide-react';
import {
  CONFUSING_VERB_PAIRS,
  CONJUNCTION_TABLE,
  ED_SPELLING_RULES,
  GRAMMAR_ABBREVIATIONS,
  IRREGULAR_GROUPS,
  IRREGULAR_VERBS_133,
  IrregularGroupId,
  MODAL_VERB_GUIDE,
  PREPOSITION_COMBINATIONS,
  QUESTION_PATTERNS_40,
  WORD_FAMILIES_88,
} from '../../data/grammar/referenceLibrary';
import {
  ARTICLES_MASTER_GUIDE,
  PHRASAL_GROUPS,
  PHRASAL_VERBS_ENCYCLOPEDIA,
  PhrasalGroupId,
  RELATIVE_CLAUSE_RULES,
  SVA_TABLES,
  DUAL_MEANING_NOUNS_17,
} from '../../data/grammar/referenceLibraryBatch2';
import { PDF_DRILL_DECKS, PdfDrillDeck } from '../../data/grammar/pdfExerciseBank';
import { Batch3TabId, ReferenceLibraryBatch3Tabs } from './ReferenceLibraryBatch3Tabs';
import { Batch4TabId, ReferenceLibraryBatch4Tabs } from './ReferenceLibraryBatch4Tabs';
import { useAppState } from '../../context/AppStateContext';
import { audioEngine } from '../../utils/audioEngine';

type RefSubTab =
  | 'drills'
  | Batch4TabId
  | Batch3TabId
  | 'phrasal-4'
  | 'relative'
  | 'sva'
  | 'articles'
  | 'irregular'
  | 'prepositions'
  | 'word-families'
  | 'conj-modals'
  | 'questions-abbr';

export const ReferenceLibraryView: React.FC = () => {
  const { recordAnswer, pushToast } = useAppState();
  const [subTab, setSubTab] = useState<RefSubTab>('drills');

  // Search & filter states
  const [irrGroup, setIrrGroup] = useState<IrregularGroupId | 'all'>('all');
  const [irrSearch, setIrrSearch] = useState('');
  const [pvGroup, setPvGroup] = useState<PhrasalGroupId | 'all'>('all');
  const [pvSearch, setPvSearch] = useState('');
  const [wfSearch, setWfSearch] = useState('');
  const [prepType, setPrepType] = useState<'all' | 'verb' | 'adjective' | 'noun'>('all');
  const [prepFilter, setPrepFilter] = useState<string>('ALL');
  const [prepSearch, setPrepSearch] = useState('');

  // Active PDF Drill runner
  const [activeDeck, setActiveDeck] = useState<PdfDrillDeck | null>(null);
  const [qIdx, setQIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  const filteredIrregular = useMemo(() => {
    const q = irrSearch.trim().toLowerCase();
    return IRREGULAR_VERBS_133.filter((v) => {
      if (irrGroup !== 'all' && v.group !== irrGroup) return false;
      if (!q) return true;
      return (
        v.v1.toLowerCase().includes(q) ||
        v.v2.toLowerCase().includes(q) ||
        v.v3.toLowerCase().includes(q) ||
        v.meaningVi.toLowerCase().includes(q)
      );
    });
  }, [irrGroup, irrSearch]);

  const filteredPhrasal = useMemo(() => {
    const q = pvSearch.trim().toLowerCase();
    return PHRASAL_VERBS_ENCYCLOPEDIA.filter((item) => {
      if (pvGroup !== 'all' && item.group !== pvGroup) return false;
      if (!q) return true;
      return (
        item.phrase.toLowerCase().includes(q) ||
        item.meaningVi.toLowerCase().includes(q) ||
        (item.synonyms?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [pvGroup, pvSearch]);

  const filteredWordFamilies = useMemo(() => {
    const q = wfSearch.trim().toLowerCase();
    if (!q) return WORD_FAMILIES_88;
    return WORD_FAMILIES_88.filter(
      (w) =>
        w.noun.toLowerCase().includes(q) ||
        w.adj.toLowerCase().includes(q) ||
        w.verb.toLowerCase().includes(q) ||
        w.meaningVi.toLowerCase().includes(q)
    );
  }, [wfSearch]);

  const filteredPreps = useMemo(() => {
    const q = prepSearch.trim().toLowerCase();
    return PREPOSITION_COMBINATIONS.filter((item) => {
      if (prepType !== 'all' && item.wordType !== prepType) return false;
      if (prepFilter !== 'ALL' && item.prep !== prepFilter) return false;
      if (!q) return true;
      return (
        item.phrase.toLowerCase().includes(q) ||
        item.meaningVi.toLowerCase().includes(q)
      );
    });
  }, [prepType, prepFilter, prepSearch]);

  const startDeck = (deck: PdfDrillDeck) => {
    setActiveDeck(deck);
    setQIdx(0);
    setSelected(null);
    setCorrectCount(0);
    setFinished(false);
  };

  // --- ACTIVE PDF DRILL QUIZ ---
  if (activeDeck) {
    if (finished) {
      const pct = Math.round((correctCount / activeDeck.questions.length) * 100);
      return (
        <div className="mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-slate-900/80">
          <Award className="mx-auto h-12 w-12 text-emerald-500" />
          <h2 className="mt-3 text-xl font-bold text-slate-900 dark:text-white">
            {activeDeck.titleVi}
          </h2>
          <p className="mt-1 text-xs text-slate-500">{activeDeck.sourceLabel}</p>
          <div className="mt-3 font-mono text-4xl font-extrabold text-indigo-600 dark:text-indigo-400">
            {correctCount} / {activeDeck.questions.length} ({pct}%)
          </div>
          <div className="mt-6 flex justify-center gap-3">
            <button
              type="button"
              onClick={() => setActiveDeck(null)}
              className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold dark:border-slate-700"
            >
              Danh sách bộ đề
            </button>
            <button
              type="button"
              onClick={() => startDeck(activeDeck)}
              className="rounded-xl bg-indigo-600 px-5 py-2 text-xs font-semibold text-white hover:bg-indigo-500"
            >
              Làm lại bộ đề
            </button>
          </div>
        </div>
      );
    }

    const q = activeDeck.questions[qIdx];
    return (
      <div className="mx-auto max-w-3xl space-y-4">
        <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/80">
          <button
            type="button"
            onClick={() => setActiveDeck(null)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900 dark:hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" /> Thoát bộ đề
          </button>
          <span className="font-mono text-xs font-bold text-indigo-600 dark:text-indigo-400">
            Câu {qIdx + 1} / {activeDeck.questions.length} · Đúng: {correctCount}
          </span>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/80">
          <div className="text-xs font-semibold text-teal-600 dark:text-teal-400">
            {activeDeck.sourceLabel}
          </div>
          <h3 className="mt-3 text-lg font-semibold leading-relaxed text-slate-900 dark:text-white">
            {q.prompt}
          </h3>
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {q.options.map((opt, idx) => {
              const isCorrect = idx === q.correctIndex;
              let cls =
                'border-slate-200 bg-slate-50 hover:border-indigo-500/50 dark:border-slate-800 dark:bg-slate-950/60';
              if (selected !== null) {
                if (isCorrect)
                  cls = 'border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300';
                else if (selected === idx)
                  cls = 'border-rose-500 bg-rose-500/15 text-rose-700 dark:text-rose-300';
              }
              return (
                <button
                  key={idx}
                  type="button"
                  disabled={selected !== null}
                  onClick={() => {
                    setSelected(idx);
                    const ok = idx === q.correctIndex;
                    audioEngine.playSoundEffect(ok ? 'correct' : 'wrong');
                    if (ok) setCorrectCount((c) => c + 1);
                    recordAnswer({
                      questionId: q.id,
                      source: 'grammar',
                      lessonId: q.lessonId,
                      topicTag: activeDeck.title,
                      prompt: q.prompt,
                      options: q.options,
                      correctIndex: q.correctIndex,
                      selectedIndex: idx,
                      explanationVi: q.explanationVi,
                    });
                  }}
                  className={`flex items-center gap-3 rounded-xl border p-4 text-left text-sm font-medium transition ${cls}`}
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-current/25 font-mono text-xs font-bold">
                    {['A', 'B', 'C', 'D'][idx]}
                  </span>
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>

          {selected !== null && (
            <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/70">
              <div
                className={`text-xs font-bold ${
                  selected === q.correctIndex ? 'text-emerald-500' : 'text-rose-500'
                }`}
              >
                {selected === q.correctIndex ? 'Chính xác!' : `Đáp án đúng: (${['A', 'B', 'C', 'D'][q.correctIndex]}) ${q.options[q.correctIndex]}`}
              </div>
              <p className="mt-1.5 text-sm text-slate-700 dark:text-slate-300">{q.explanationVi}</p>
              <div className="mt-4 flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    if (qIdx + 1 < activeDeck.questions.length) {
                      setQIdx((i) => i + 1);
                      setSelected(null);
                    } else {
                      setFinished(true);
                      pushToast('Hoàn thành bộ đề PDF!', `${correctCount}/${activeDeck.questions.length} câu đúng`, 'emerald');
                    }
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-5 py-2 text-xs font-semibold text-white hover:bg-indigo-500"
                >
                  {qIdx + 1 < activeDeck.questions.length ? 'Câu tiếp theo' : 'Xem kết quả'}
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Sub-tabs */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            { id: 'drills', label: `Bộ Đề PDF (${PDF_DRILL_DECKS.reduce((s, d) => s + d.questions.length, 0)} câu)`, icon: ListChecks },
            { id: 'nonfinite-ving99', label: 'V0 / 99 V-ing / To-V', icon: ListChecks },
            { id: 'subjunctive-reduction', label: 'Giả Định & Rút Gọn', icon: Sparkles },
            { id: 'pos-osascomp', label: 'Tính–Trạng & OSASCOMP', icon: Table },
            { id: 'clause-modals-wish', label: 'Đổi Mệnh Đề, Modals & IF/Wish', icon: Link2 },
            { id: 'tenses-passive', label: '12 Thì, 7 Mẹo & Bị Động', icon: Table },
            { id: 'reported-speech', label: 'Tường Thuật (83 V)', icon: Sparkles },
            { id: 'comparison', label: 'So Sánh Toàn Tập', icon: BookMarked },
            { id: 'tag-cleft-usedto', label: 'Câu Hỏi Đuôi, Chẻ & Used To', icon: HelpCircle },
            { id: 'stress-pronunciation', label: 'Trọng Âm, Phát Âm & Âm Câm', icon: FileText },
            { id: 'phrasal-4', label: `Cụm Động Từ (${PHRASAL_VERBS_ENCYCLOPEDIA.length})`, icon: Sparkles },
            { id: 'relative', label: 'Mệnh Đề Quan Hệ & Rút Gọn', icon: Link2 },
            { id: 'sva', label: 'Hòa Hợp S-V (A–K)', icon: Table },
            { id: 'articles', label: 'Mạo Từ A/An/The', icon: BookMarked },
            { id: 'irregular', label: '133 Bất Quy Tắc & -ed', icon: Table },
            { id: 'prepositions', label: 'V / Adj / N + Giới Từ', icon: Link2 },
            { id: 'word-families', label: '88 Gia Đình Từ', icon: BookMarked },
            { id: 'conj-modals', label: 'Liên Từ & Modals', icon: Sparkles },
            { id: 'questions-abbr', label: '40 Mẫu Câu Hỏi & Ký Hiệu', icon: HelpCircle },
          ] as const
        ).map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setSubTab(t.id)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                subTab === t.id
                  ? 'bg-indigo-600 text-white'
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {t.label}
            </button>
          );
        })}
      </div>

      {/* 1. PLAYABLE PDF DRILLS */}
      {subTab === 'drills' && (
        <div className="space-y-4">
          <div className="rounded-xl border border-teal-500/30 bg-teal-500/5 px-4 py-3 text-xs text-teal-700 dark:text-teal-300">
            <FileText className="mr-1.5 inline h-4 w-4" />
            <strong>Tài liệu đã tích hợp (Batch 1–5 — 35 PDF · 214 câu luyện tập):</strong> Sổ tay 40 trang biến đổi câu (V+Adv⇔Adj+N, dấu câu So/But/Therefore/However, 200 câu Liên từ), V0 / 99 Cấu trúc V-ing / To-V + 12 Động từ đổi nghĩa, Câu giả định (Subjunctive) &amp; Rút gọn cùng/khác chủ ngữ, Từ loại + OSASCOMP + Linking vs Action Verb, Đổi Mệnh đề (Although⇔Despite) + Thang Modals + IF/Wish, 12 Thì + 7 Mẹo + 11 Dạng Bị động, Tường thuật (83 Động từ + 65 câu), So sánh, Câu hỏi đuôi (19 luật) + Câu chẻ + Used to, Trọng âm &amp; Âm câm, Phrasal Verbs 4 Nhóm, Mệnh đề quan hệ + 6 rút gọn A–F, Hòa hợp S-V (A–K), Mạo từ A/An/The, 133 Bất quy tắc và 40 Mẫu câu hỏi.
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {PDF_DRILL_DECKS.map((deck) => (
              <div
                key={deck.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/75"
              >
                <div>
                  <span className="rounded-md bg-indigo-500/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-indigo-600 dark:text-indigo-400">
                    {deck.sourceLabel}
                  </span>
                  <h3 className="mt-2.5 text-base font-bold text-slate-900 dark:text-white">
                    {deck.titleVi}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {deck.description}
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 dark:border-slate-800">
                  <span className="font-mono text-xs text-slate-500">
                    {deck.questions.length} câu hỏi · Có giải thích tiếng Việt
                  </span>
                  <button
                    type="button"
                    onClick={() => startDeck(deck)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-500"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" /> Luyện ngay
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 1B. PHRASAL VERBS 4 GROUPS ENCYCLOPEDIA */}
      {subTab === 'phrasal-4' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setPvGroup('all')}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                  pvGroup === 'all' ? 'bg-indigo-600 text-white' : 'border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
                }`}
              >
                Tất cả ({PHRASAL_VERBS_ENCYCLOPEDIA.length})
              </button>
              {PHRASAL_GROUPS.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setPvGroup(g.id)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                    pvGroup === g.id ? 'bg-indigo-600 text-white' : 'border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
                  }`}
                >
                  {g.label}
                </button>
              ))}
            </div>
            <div className="relative w-64">
              <Search className="pointer-events-none absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
              <input
                type="text"
                value={pvSearch}
                onChange={(e) => setPvSearch(e.target.value)}
                placeholder="Tìm cụm động từ (VD: take off, hủy)..."
                className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-8 pr-3 text-xs outline-none focus:border-indigo-500 dark:border-slate-800 dark:bg-slate-900"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
            {filteredPhrasal.map((pv, idx) => (
              <div key={idx} className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/75">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-sm font-extrabold text-indigo-600 dark:text-indigo-400">
                    {pv.phrase}
                  </span>
                  <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] uppercase text-slate-500 dark:bg-slate-800">
                    {pv.group}
                  </span>
                </div>
                <div className="mt-1.5 text-xs font-semibold text-slate-900 dark:text-slate-100">
                  {pv.meaningVi}
                </div>
                {pv.synonyms && (
                  <div className="mt-1 font-mono text-[11px] text-teal-600 dark:text-teal-400">
                    {pv.synonyms}
                  </div>
                )}
                {pv.example && (
                  <p className="mt-1.5 text-[11px] italic text-slate-500 dark:text-slate-400">
                    “{pv.example}”
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 1C. RELATIVE CLAUSES & 6 REDUCTIONS */}
      {subTab === 'relative' && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/75">
              <h3 className="text-sm font-bold text-indigo-600 dark:text-indigo-400">
                I. 7 Trường Hợp Bắt Buộc Dùng “THAT”
              </h3>
              <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                {RELATIVE_CLAUSE_RULES.mustUseThat.map((r, i) => (
                  <li key={i}>{r}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/75">
              <h3 className="text-sm font-bold text-teal-600 dark:text-teal-400">
                II. 6 Trường Hợp Bắt Buộc Dùng Dấu Phẩy (Không dùng THAT / Không lược bỏ)
              </h3>
              <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                {RELATIVE_CLAUSE_RULES.mustUseComma.map((r, i) => (
                  <li key={i}>{r}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-2xl border border-amber-500/30 bg-white p-5 dark:bg-slate-900/75">
            <h3 className="text-sm font-bold text-amber-600 dark:text-amber-400">
              Mẹo Khoanh Trắc Nghiệm & Bẫy Đại Học / TOEIC
            </h3>
            <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              {RELATIVE_CLAUSE_RULES.examTraps.map((t, i) => (
                <li key={i} className="flex gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-500" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/75">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              6 Dạng Rút Gọn Mệnh Đề Quan Hệ (A → F)
            </h3>
            <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2">
              {RELATIVE_CLAUSE_RULES.reductionsAF.map((item) => (
                <div key={item.code} className="rounded-xl bg-slate-50 p-3.5 text-xs dark:bg-slate-950/60">
                  <div className="font-mono font-bold text-indigo-600 dark:text-indigo-400">
                    Dạng {item.code}: {item.rule}
                  </div>
                  <div className="mt-1.5 text-slate-700 dark:text-slate-300">{item.result}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 1D. SUBJECT-VERB AGREEMENT (TABLES A-K) & 17 DUAL-MEANING NOUNS */}
      {subTab === 'sva' && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {SVA_TABLES.map((t) => (
              <div key={t.code} className="rounded-2xl border border-slate-200 bg-white p-4 text-xs dark:border-slate-800 dark:bg-slate-900/75">
                <div className="flex items-center gap-2">
                  <span className="rounded-md bg-indigo-600 px-2 py-0.5 font-mono text-[11px] font-bold text-white">
                    Bảng {t.code}
                  </span>
                  <span className="font-bold text-slate-900 dark:text-white">{t.title}</span>
                </div>
                <p className="mt-2 leading-relaxed text-slate-700 dark:text-slate-300">{t.items}</p>
                <p className="mt-1.5 font-mono text-[11px] text-teal-600 dark:text-teal-400">
                  VD: {t.example}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/75">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              Các Cặp Danh Từ Thay Đổi Nghĩa Khi Đếm Được vs Không Đếm Được
            </h3>
            <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {DUAL_MEANING_NOUNS_17.map((n, i) => (
                <div key={i} className="rounded-xl bg-slate-50 p-3 text-xs dark:bg-slate-950/60">
                  <div className="font-semibold text-slate-700 dark:text-slate-200">{n.uncountable}</div>
                  <div className="mt-1 font-mono text-indigo-600 dark:text-indigo-400">≠ {n.countable}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 1E. ARTICLES A / AN / THE MASTER GUIDE */}
      {subTab === 'articles' && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {ARTICLES_MASTER_GUIDE.aVsAnExceptions.map((ex, i) => (
              <div key={i} className="rounded-2xl border border-amber-500/30 bg-white p-5 text-xs dark:bg-slate-900/75">
                <div className="font-bold text-amber-600 dark:text-amber-400">{ex.group}</div>
                <div className="mt-2 font-mono leading-relaxed text-slate-800 dark:text-slate-200">{ex.examples}</div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <div className="rounded-2xl border border-emerald-500/30 bg-white p-5 text-xs dark:bg-slate-900/75">
              <h3 className="text-sm font-bold text-emerald-600 dark:text-emerald-400">
                Địa Danh & Tổ Chức BẮT BUỘC Dùng “THE”
              </h3>
              <ul className="mt-3 space-y-2 leading-relaxed text-slate-700 dark:text-slate-300">
                {ARTICLES_MASTER_GUIDE.geographyWithThe.map((r, i) => (
                  <li key={i}>• {r}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-rose-500/30 bg-white p-5 text-xs dark:bg-slate-900/75">
              <h3 className="text-sm font-bold text-rose-600 dark:text-rose-400">
                Địa Danh & Danh Từ KHÔNG Dùng “THE”
              </h3>
              <ul className="mt-3 space-y-2 leading-relaxed text-slate-700 dark:text-slate-300">
                {ARTICLES_MASTER_GUIDE.geographyNoThe.map((r, i) => (
                  <li key={i}>• {r}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/75">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              Phân Biệt Sắc Thái Có “THE” vs Không Có “THE”
            </h3>
            <div className="mt-3 space-y-2 text-xs">
              {ARTICLES_MASTER_GUIDE.nuancePairs.map((pair, i) => (
                <div key={i} className="grid grid-cols-1 gap-2 rounded-xl bg-slate-50 p-3 md:grid-cols-2 dark:bg-slate-950/60">
                  <div className="font-mono text-indigo-600 dark:text-indigo-300">✓ {pair.withThe}</div>
                  <div className="font-mono text-teal-600 dark:text-teal-400">≠ {pair.withoutThe}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 2. 133 IRREGULAR VERBS + 7 CONFUSING PAIRS + -ED RULES */}
      {subTab === 'irregular' && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setIrrGroup('all')}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                  irrGroup === 'all' ? 'bg-indigo-600 text-white' : 'bg-white border border-slate-200 dark:bg-slate-900 dark:border-slate-800'
                }`}
              >
                Tất cả (133)
              </button>
              {IRREGULAR_GROUPS.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setIrrGroup(g.id)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                    irrGroup === g.id ? 'bg-indigo-600 text-white' : 'bg-white border border-slate-200 dark:bg-slate-900 dark:border-slate-800'
                  }`}
                >
                  Nhóm {g.id}
                </button>
              ))}
            </div>
            <div className="relative w-64">
              <Search className="pointer-events-none absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
              <input
                type="text"
                value={irrSearch}
                onChange={(e) => setIrrSearch(e.target.value)}
                placeholder="Tìm động từ (VD: rise, laid, mua)..."
                className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-8 pr-3 text-xs outline-none focus:border-indigo-500 dark:border-slate-800 dark:bg-slate-900"
              />
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/75">
            <div className="max-h-[420px] overflow-y-auto">
              <table className="w-full text-left text-xs">
                <thead className="sticky top-0 bg-slate-100 text-[11px] uppercase text-slate-600 dark:bg-slate-950 dark:text-slate-400">
                  <tr>
                    <th className="px-4 py-2.5">#</th>
                    <th className="px-4 py-2.5">Nhóm</th>
                    <th className="px-4 py-2.5">V1 (Nguyên mẫu)</th>
                    <th className="px-4 py-2.5">V2 (Quá khứ)</th>
                    <th className="px-4 py-2.5">V3 / PP</th>
                    <th className="px-4 py-2.5">Nghĩa tiếng Việt</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {filteredIrregular.map((v) => (
                    <tr key={v.no} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                      <td className="px-4 py-2 font-mono text-slate-400">{v.no}</td>
                      <td className="px-4 py-2 font-mono font-bold text-indigo-500">{v.group}</td>
                      <td className="px-4 py-2 font-mono font-semibold text-slate-900 dark:text-white">{v.v1}</td>
                      <td className="px-4 py-2 font-mono text-teal-600 dark:text-teal-400">{v.v2}</td>
                      <td className="px-4 py-2 font-mono text-indigo-600 dark:text-indigo-300">{v.v3}</td>
                      <td className="px-4 py-2 text-slate-600 dark:text-slate-300">{v.meaningVi}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 7 Confusing Verb Pairs + -ed Rules */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <div className="rounded-2xl border border-amber-500/30 bg-white p-5 dark:bg-slate-900/75">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                7 Cặp Động Từ Dễ Nhầm Lẫn Kinh Điển
              </h3>
              <div className="mt-3 space-y-2.5 text-xs">
                {CONFUSING_VERB_PAIRS.map((p, i) => (
                  <div key={i} className="rounded-xl bg-slate-50 p-3 dark:bg-slate-950/60">
                    <div className="font-mono font-bold text-amber-600 dark:text-amber-400">{p.pair}</div>
                    <div className="mt-1 text-slate-600 dark:text-slate-300">{p.detailVi}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/75">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Quy Tắc Thêm Đuôi “-ed” Cho Động Từ
              </h3>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                {ED_SPELLING_RULES.map((rule, i) => (
                  <li key={i} className="flex gap-2">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* 3. PREPOSITION COMBINATIONS */}
      {subTab === 'prepositions' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {(['all', 'verb', 'adjective', 'noun'] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setPrepType(t)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold capitalize ${
                    prepType === t ? 'bg-indigo-600 text-white' : 'border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
                  }`}
                >
                  {t === 'all' ? 'Tất cả' : t === 'verb' ? 'Động từ +' : t === 'adjective' ? 'Tính từ +' : 'Danh từ +'}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap gap-1">
              {['ALL', 'OF', 'FOR', 'AT', 'WITH', 'ABOUT', 'ON', 'FROM', 'IN', 'AGAINST', 'TO'].map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPrepFilter(p)}
                  className={`rounded-md px-2.5 py-1 font-mono text-[11px] font-bold ${
                    prepFilter === p ? 'bg-teal-600 text-white' : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          <div className="relative max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
            <input
              type="text"
              value={prepSearch}
              onChange={(e) => setPrepSearch(e.target.value)}
              placeholder="Tìm cụm giới từ (VD: comply, eligible, behalf)..."
              className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-8 pr-3 text-xs outline-none focus:border-indigo-500 dark:border-slate-800 dark:bg-slate-900"
            />
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {filteredPreps.map((item, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/75"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-md bg-indigo-500/10 px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-indigo-600 dark:text-indigo-400">
                    {item.wordType} + {item.prep}
                  </span>
                  {item.note && (
                    <span className="font-mono text-[10px] font-semibold text-amber-600 dark:text-amber-400">
                      {item.note}
                    </span>
                  )}
                </div>
                <div className="mt-2 font-mono text-sm font-bold text-slate-900 dark:text-white">
                  {item.phrase}
                </div>
                <div className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                  {item.meaningVi}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. 88 WORD FAMILIES */}
      {subTab === 'word-families' && (
        <div className="space-y-4">
          <div className="relative max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
            <input
              type="text"
              value={wfSearch}
              onChange={(e) => setWfSearch(e.target.value)}
              placeholder="Tìm từ loại (VD: convenience, success, rộng)..."
              className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-8 pr-3 text-xs outline-none focus:border-indigo-500 dark:border-slate-800 dark:bg-slate-900"
            />
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/75">
            <div className="max-h-[480px] overflow-y-auto">
              <table className="w-full text-left text-xs">
                <thead className="sticky top-0 bg-slate-100 text-[11px] uppercase text-slate-600 dark:bg-slate-950 dark:text-slate-400">
                  <tr>
                    <th className="px-4 py-2.5">#</th>
                    <th className="px-4 py-2.5">Noun (Danh từ)</th>
                    <th className="px-4 py-2.5">Adjective (Tính từ)</th>
                    <th className="px-4 py-2.5">Verb (Động từ)</th>
                    <th className="px-4 py-2.5">Nghĩa</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {filteredWordFamilies.map((w) => (
                    <tr key={w.no} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                      <td className="px-4 py-2 font-mono text-slate-400">{w.no}</td>
                      <td className="px-4 py-2 font-mono font-semibold text-indigo-600 dark:text-indigo-300">{w.noun}</td>
                      <td className="px-4 py-2 font-mono text-teal-600 dark:text-teal-400">{w.adj}</td>
                      <td className="px-4 py-2 font-mono text-slate-800 dark:text-slate-200">{w.verb}</td>
                      <td className="px-4 py-2 text-slate-600 dark:text-slate-400">{w.meaningVi}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* 5. CONJUNCTIONS & MODAL VERBS */}
      {subTab === 'conj-modals' && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/75">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Bảng Tổng Hợp Liên Từ (Conjunctions)
            </h3>
            <div className="mt-3 space-y-2.5 text-xs">
              {CONJUNCTION_TABLE.map((c, idx) => (
                <div key={idx} className="rounded-xl bg-slate-50 p-3.5 dark:bg-slate-950/60">
                  <div className="font-bold text-indigo-600 dark:text-indigo-400">{c.group}</div>
                  <div className="mt-1 font-mono font-semibold text-slate-900 dark:text-slate-100">{c.expressions}</div>
                  <div className="mt-1 text-slate-600 dark:text-slate-400">{c.meaningVi}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/75">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Động Từ Khiếm Khuyết (Modal Verbs — Hiện Tại & Mạch Văn Quá Khứ)
            </h3>
            <div className="mt-3 space-y-2.5 text-xs">
              {MODAL_VERB_GUIDE.map((m, idx) => (
                <div key={idx} className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
                  <div className="font-mono text-sm font-bold text-teal-600 dark:text-teal-400">{m.modal}</div>
                  <div className="mt-1 text-slate-700 dark:text-slate-200">
                    <strong>Hiện tại:</strong> {m.presentUseVi}
                  </div>
                  {m.pastFormVi !== '—' && (
                    <div className="mt-1 text-amber-700 dark:text-amber-300">
                      <strong>Mạch văn quá khứ:</strong> {m.pastFormVi}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 6. 40 QUESTION PATTERNS & ABBREVIATIONS */}
      {subTab === 'questions-abbr' && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/75">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Các Mẫu Đặt Câu Hỏi Thông Dụng (How ↔ What & Câu Đề Nghị)
            </h3>
            <div className="mt-3 space-y-2.5 text-xs">
              {QUESTION_PATTERNS_40.map((q, idx) => (
                <div key={idx} className="grid grid-cols-1 gap-2 rounded-xl bg-slate-50 p-3.5 md:grid-cols-3 dark:bg-slate-950/60">
                  <div className="font-bold text-indigo-600 dark:text-indigo-400">{q.category}</div>
                  <div className="font-mono text-slate-800 dark:text-slate-200">{q.howPattern}</div>
                  <div className="font-mono text-teal-600 dark:text-teal-400">{q.whatPattern}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/75">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Bảng Ký Hiệu Viết Tắt Ngữ Pháp (Abbreviations)
            </h3>
            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {GRAMMAR_ABBREVIATIONS.map((a, idx) => (
                <div key={idx} className="rounded-xl bg-slate-50 p-3 text-xs dark:bg-slate-950/60">
                  <div className="font-mono font-bold text-indigo-600 dark:text-indigo-400">{a.symbol}</div>
                  <div className="mt-0.5 font-semibold text-slate-800 dark:text-slate-200">{a.meaningVi}</div>
                  <div className="mt-1 text-[11px] text-slate-500">{a.examples}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* BATCH 3 TABS (Tenses/Passive, Reported Speech, Comparison, Tag/Cleft/UsedTo, Stress/Pronunciation) */}
      {(subTab === 'tenses-passive' ||
        subTab === 'reported-speech' ||
        subTab === 'comparison' ||
        subTab === 'tag-cleft-usedto' ||
        subTab === 'stress-pronunciation') && <ReferenceLibraryBatch3Tabs tab={subTab} />}

      {/* BATCH 4 TABS (V0/V-ing99/To-V, Subjunctive & Reduction, POS & OSASCOMP, Clause->Phrase/Modals/Wish) */}
      {(subTab === 'nonfinite-ving99' ||
        subTab === 'subjunctive-reduction' ||
        subTab === 'pos-osascomp' ||
        subTab === 'clause-modals-wish') && <ReferenceLibraryBatch4Tabs tab={subTab} />}
    </div>
  );
};
