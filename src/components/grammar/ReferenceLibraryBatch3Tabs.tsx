import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import {
  CLEFT_SENTENCE_PATTERNS,
  COMPARISON_MASTER_CARDS,
  PASSIVE_SPECIAL_11,
  PASSIVE_SVV_PATTERNS,
  PRONUNCIATION_TRAPS,
  QKD_HTHT_TRANSFORMS,
  REPORTED_EXCLAMATIONS_11,
  REPORTED_NO_BACKSHIFT_9,
  REPORTED_SPEECH_BASIC_4,
  REPORTED_WORD_CHANGES,
  REPORTING_VERBS_83,
  SEVEN_TENSE_TRICKS,
  SILENT_SOUNDS_16,
  STRESS_RULES_MASTER,
  TAG_QUESTION_RULES_19,
  TAG_RESPONSE_GUIDE,
  TENSE_MASTER_ROWS,
  USED_TO_4_FORMS,
  VERBS_AT_START_6,
} from '../../data/grammar/referenceLibraryBatch3';

export type Batch3TabId =
  | 'tenses-passive'
  | 'reported-speech'
  | 'comparison'
  | 'tag-cleft-usedto'
  | 'stress-pronunciation';

export const ReferenceLibraryBatch3Tabs: React.FC<{ tab: Batch3TabId }> = ({ tab }) => {
  const [tpMode, setTpMode] = useState<'tenses' | 'tricks' | 'passive'>('tenses');
  const [rvGroup, setRvGroup] = useState<'all' | 'sb-prep-ving' | 'prep-ving' | 'to-v'>('all');
  const [rvSearch, setRvSearch] = useState('');
  const [silentSearch, setSilentSearch] = useState('');

  const filteredReportingVerbs = useMemo(() => {
    const q = rvSearch.trim().toLowerCase();
    return REPORTING_VERBS_83.filter((v) => {
      if (rvGroup !== 'all' && v.group !== rvGroup) return false;
      if (!q) return true;
      return v.verb.toLowerCase().includes(q) || v.meaningVi.toLowerCase().includes(q);
    });
  }, [rvGroup, rvSearch]);

  const filteredSilent = useMemo(() => {
    const q = silentSearch.trim().toLowerCase();
    if (!q) return SILENT_SOUNDS_16;
    return SILENT_SOUNDS_16.filter(
      (s) =>
        s.letter.toLowerCase().includes(q) ||
        s.ruleVi.toLowerCase().includes(q) ||
        s.examples.toLowerCase().includes(q)
    );
  }, [silentSearch]);

  if (tab === 'tenses-passive') {
    return (
      <div className="space-y-5">
        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: 'tenses', label: '12 Thì & Biến Đổi QKĐ ⇔ HTHT' },
              { id: 'tricks', label: '7 Mẹo Chia Thì & V Đầu Câu' },
              { id: 'passive', label: '11 Dạng Bị Động Đặc Biệt (I–XI)' },
            ] as const
          ).map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setTpMode(m.id)}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                tpMode === m.id
                  ? 'bg-teal-600 text-white'
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        {tpMode === 'tenses' && (
          <div className="space-y-5">
            <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
              {TENSE_MASTER_ROWS.map((row) => (
                <div
                  key={row.code}
                  className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/75"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md bg-indigo-500/15 px-2.5 py-0.5 font-mono text-xs font-bold text-indigo-600 dark:text-indigo-400">
                      {row.code}
                    </span>
                    <span className="text-xs font-bold text-slate-900 dark:text-white">{row.nameVi}</span>
                  </div>
                  <div className="mt-2 rounded-lg bg-slate-100 px-3 py-1.5 font-mono text-[11px] font-semibold text-slate-800 dark:bg-slate-800 dark:text-teal-300">
                    {row.formula}
                  </div>
                  <p className="mt-2 text-xs text-slate-700 dark:text-slate-300">
                    <strong className="text-indigo-600 dark:text-indigo-400">Dấu hiệu (50%):</strong> {row.signals}
                  </p>
                  <p className="mt-1.5 text-xs text-slate-700 dark:text-slate-300">
                    <strong className="text-teal-600 dark:text-teal-400">Cách dùng (50%):</strong> {row.usages}
                  </p>
                  {row.note && (
                    <p className="mt-1.5 rounded-lg bg-amber-500/10 px-2.5 py-1.5 text-[11px] text-amber-800 dark:text-amber-300">
                      <strong>Ghi chú:</strong> {row.note}
                    </p>
                  )}
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/75">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Biến Đổi QKĐ ⇔ HTHT &amp; Takes/Took ⇔ Spend/Spent
              </h3>
              <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2">
                {QKD_HTHT_TRANSFORMS.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950/60"
                  >
                    <div className="text-xs font-bold text-indigo-600 dark:text-indigo-400">{item.label}</div>
                    <div className="mt-1 font-mono text-[11px] font-semibold text-slate-800 dark:text-slate-200">
                      {item.pattern}
                    </div>
                    <p className="mt-1.5 text-xs italic text-slate-600 dark:text-slate-400">{item.example}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {tpMode === 'tricks' && (
          <div className="space-y-5">
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {SEVEN_TENSE_TRICKS.map((trick) => (
                <div
                  key={trick.num}
                  className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/75"
                >
                  <div className="flex items-center gap-2">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-xs font-bold text-white">
                      {trick.num}
                    </span>
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white">{trick.title}</h4>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">{trick.ruleVi}</p>
                  <ul className="mt-2 space-y-1">
                    {trick.examples.map((ex, i) => (
                      <li key={i} className="rounded-md bg-slate-100 px-2.5 py-1 text-[11px] text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                        {ex}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/75">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                6 Dạng Động Từ Đứng Đầu Câu (V-ing / To-V / Having PP / PP / V0)
              </h3>
              <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
                {VERBS_AT_START_6.map((row) => (
                  <div
                    key={row.pattern}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950/60"
                  >
                    <div className="font-mono text-xs font-bold text-teal-600 dark:text-teal-400">{row.pattern}</div>
                    <div className="mt-1 text-xs font-semibold text-slate-900 dark:text-white">{row.meaningVi}</div>
                    <p className="mt-1 text-[11px] text-slate-600 dark:text-slate-400">Dấu hiệu: {row.clueVi}</p>
                    <p className="mt-1.5 text-[11px] italic text-slate-700 dark:text-slate-300">{row.example}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {tpMode === 'passive' && (
          <div className="space-y-5">
            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
              {PASSIVE_SVV_PATTERNS.map((p) => (
                <div
                  key={p.caseLabel}
                  className="rounded-xl border border-indigo-500/25 bg-indigo-500/5 p-3.5 text-xs"
                >
                  <div className="font-bold text-indigo-700 dark:text-indigo-300">{p.caseLabel}</div>
                  <div className="mt-1 text-slate-700 dark:text-slate-300">Chủ động: <code>{p.active}</code></div>
                  <div className="mt-1 font-semibold text-teal-700 dark:text-teal-300">Bị động: <code>{p.passive}</code></div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
              {PASSIVE_SPECIAL_11.map((c) => (
                <div
                  key={c.roman}
                  className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/75"
                >
                  <div className="flex items-center gap-2">
                    <span className="rounded-md bg-rose-500/15 px-2 py-0.5 font-mono text-xs font-bold text-rose-600 dark:text-rose-400">
                      {c.roman}
                    </span>
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white">{c.title}</h4>
                  </div>
                  <div className="mt-2 space-y-1 text-xs">
                    <div className="text-slate-600 dark:text-slate-400">
                      <strong>Chủ động:</strong> <span className="font-mono text-[11px]">{c.active}</span>
                    </div>
                    <div className="text-teal-700 dark:text-teal-300">
                      <strong>Bị động:</strong> <span className="font-mono text-[11px] font-semibold">{c.passive}</span>
                    </div>
                  </div>
                  <p className="mt-2 rounded-lg bg-slate-100 px-2.5 py-1.5 text-[11px] italic text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                    {c.example}
                  </p>
                  {c.note && (
                    <p className="mt-1.5 text-[11px] text-amber-700 dark:text-amber-300">
                      <strong>Lưu ý:</strong> {c.note}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  if (tab === 'reported-speech') {
    return (
      <div className="space-y-5">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {REPORTED_SPEECH_BASIC_4.map((item) => (
            <div
              key={item.type}
              className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/75"
            >
              <h4 className="text-xs font-bold text-indigo-600 dark:text-indigo-400">{item.type}</h4>
              <div className="mt-1.5 rounded-lg bg-slate-100 px-2.5 py-1.5 font-mono text-[11px] font-semibold text-slate-800 dark:bg-slate-800 dark:text-teal-300">
                {item.formula}
              </div>
              <p className="mt-2 text-xs text-slate-700 dark:text-slate-300">{item.steps}</p>
              <p className="mt-1.5 text-xs italic text-slate-600 dark:text-slate-400">{item.example}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/75">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">
              Bảng Đổi Trạng Từ Thời Gian / Nơi Chốn &amp; Modals
            </h4>
            <div className="mt-3 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
              {REPORTED_WORD_CHANGES.map((w) => (
                <div
                  key={w.direct}
                  className="flex items-center justify-between gap-2 rounded-lg bg-slate-50 px-2.5 py-1.5 text-[11px] dark:bg-slate-950/60"
                >
                  <span className="font-semibold text-slate-800 dark:text-slate-200">{w.direct}</span>
                  <span className="text-right font-mono text-teal-600 dark:text-teal-400">→ {w.reported}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-2xl border border-amber-500/30 bg-amber-500/5 p-4">
              <h4 className="text-sm font-bold text-amber-800 dark:text-amber-300">
                9 Trường Hợp KHÔNG Lùi Thì
              </h4>
              <ul className="mt-2 space-y-1 text-xs text-slate-700 dark:text-slate-300">
                {REPORTED_NO_BACKSHIFT_9.map((rule, i) => (
                  <li key={i}>• {rule}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/75">
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                Tường Thuật Câu Cảm Thán &amp; Lời Chào
              </h4>
              <div className="mt-2 space-y-1.5 text-xs">
                {REPORTED_EXCLAMATIONS_11.map((e, i) => (
                  <div key={i} className="rounded-lg bg-slate-50 px-2.5 py-1.5 dark:bg-slate-950/60">
                    <span className="font-semibold text-slate-800 dark:text-slate-200">{e.direct}</span>{' '}
                    <span className="text-teal-600 dark:text-teal-400">→ {e.reported}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 83 Reporting Verbs searchable */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/75">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                3 Bảng Động Từ Tường Thuật Nâng Cao (83 Cấu Trúc)
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Nhớ 4 quy tắc: (1) V luôn ở V2/-ed, (2) kiểm tra có &ldquo;sb&rdquo; hay không, (3) thuộc giới từ đi kèm, (4) đổi ngôi &amp; lùi thì.
              </p>
            </div>
            <div className="relative w-full sm:w-64">
              <Search className="pointer-events-none absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
              <input
                type="text"
                value={rvSearch}
                onChange={(e) => setRvSearch(e.target.value)}
                placeholder="Tìm động từ hoặc nghĩa..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-8 pr-3 text-xs text-slate-900 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            {(
              [
                { id: 'all', label: `Tất cả (${REPORTING_VERBS_83.length})` },
                { id: 'sb-prep-ving', label: '+ sb + Giới từ + V-ing' },
                { id: 'prep-ving', label: '+ (Giới từ) + V-ing' },
                { id: 'to-v', label: '+ (sb) + TO V0' },
              ] as const
            ).map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => setRvGroup(g.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  rvGroup === g.id
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {g.label}
              </button>
            ))}
          </div>

          <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {filteredReportingVerbs.map((item) => (
              <div
                key={item.id}
                className="flex items-start justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-800 dark:bg-slate-950/60"
              >
                <span className="font-mono font-semibold text-indigo-700 dark:text-indigo-300">{item.verb}</span>
                <span className="text-right text-slate-600 dark:text-slate-400">{item.meaningVi}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (tab === 'comparison') {
    return (
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {COMPARISON_MASTER_CARDS.map((card) => (
          <div
            key={card.title}
            className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/75"
          >
            <span className="rounded-md bg-sky-500/15 px-2.5 py-0.5 text-[11px] font-bold text-sky-700 dark:text-sky-300">
              {card.category}
            </span>
            <h4 className="mt-2 text-sm font-bold text-slate-900 dark:text-white">{card.title}</h4>
            <div className="mt-2 rounded-lg bg-slate-100 px-3 py-2 font-mono text-[11px] font-semibold text-slate-800 dark:bg-slate-800 dark:text-teal-300">
              {card.formula}
            </div>
            <p className="mt-2.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">{card.example}</p>
            {card.trapVi && (
              <p className="mt-2 rounded-lg bg-amber-500/10 px-3 py-2 text-[11px] text-amber-800 dark:text-amber-300">
                <strong>Bẫy hay thi:</strong> {card.trapVi}
              </p>
            )}
          </div>
        ))}
      </div>
    );
  }

  if (tab === 'tag-cleft-usedto') {
    return (
      <div className="space-y-5">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/75">
          <h4 className="text-sm font-bold text-slate-900 dark:text-white">
            19 Quy Tắc Câu Hỏi Đuôi (Tag Questions) &amp; Cách Trả Lời
          </h4>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 dark:border-slate-800 dark:text-slate-400">
                  <th className="py-2 pr-3">#</th>
                  <th className="py-2 pr-3">Chủ ngữ / Cấu trúc</th>
                  <th className="py-2 pr-3">Đuôi chuẩn</th>
                  <th className="py-2">Ví dụ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
                {TAG_QUESTION_RULES_19.map((r) => (
                  <tr key={r.num}>
                    <td className="py-2 pr-3 font-mono font-bold text-indigo-600 dark:text-indigo-400">{r.num}</td>
                    <td className="py-2 pr-3 text-slate-800 dark:text-slate-200">{r.subjectOrPattern}</td>
                    <td className="py-2 pr-3 font-mono font-semibold text-teal-700 dark:text-teal-300">{r.tag}</td>
                    <td className="py-2 italic text-slate-600 dark:text-slate-400">{r.example}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
            {TAG_RESPONSE_GUIDE.map((g) => (
              <div key={g.mode} className="rounded-xl border border-indigo-500/25 bg-indigo-500/5 p-3.5 text-xs">
                <div className="font-bold text-indigo-700 dark:text-indigo-300">{g.mode}</div>
                <p className="mt-1 font-medium text-slate-800 dark:text-slate-200">{g.rule}</p>
                <p className="mt-1 italic text-slate-600 dark:text-slate-400">{g.example}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/75">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">
              Câu Chẻ Nhấn Mạnh (Cleft Sentences)
            </h4>
            <div className="mt-3 space-y-2.5">
              {CLEFT_SENTENCE_PATTERNS.map((c) => (
                <div key={c.target} className="rounded-xl bg-slate-50 p-3 text-xs dark:bg-slate-950/60">
                  <div className="font-bold text-indigo-600 dark:text-indigo-400">{c.target}</div>
                  <div className="mt-1 font-mono text-[11px] font-semibold text-teal-700 dark:text-teal-300">{c.pattern}</div>
                  <p className="mt-1 italic text-slate-600 dark:text-slate-400">{c.example}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/75">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">
              Phân Biệt 4 Dạng USED TO
            </h4>
            <div className="mt-3 space-y-2.5">
              {USED_TO_4_FORMS.map((u) => (
                <div key={u.label} className="rounded-xl bg-slate-50 p-3 text-xs dark:bg-slate-950/60">
                  <div className="font-bold text-teal-700 dark:text-teal-300">{u.label}</div>
                  <div className="mt-1 font-mono text-[11px] font-semibold text-slate-800 dark:text-slate-200">{u.formula}</div>
                  <p className="mt-1 text-[11px] text-slate-600 dark:text-slate-400">{u.note}</p>
                  <p className="mt-1 italic text-slate-700 dark:text-slate-300">{u.example}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // tab === 'stress-pronunciation'
  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/75">
        <h4 className="text-sm font-bold text-slate-900 dark:text-white">
          Mẹo Nhấn Trọng Âm (Word Stress — 5 Nhóm Quy Tắc &amp; Ngoại Lệ)
        </h4>
        <div className="mt-3 grid grid-cols-1 gap-3 lg:grid-cols-2">
          {STRESS_RULES_MASTER.map((r) => (
            <div key={r.group} className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs dark:border-slate-800 dark:bg-slate-950/60">
              <div className="font-bold text-indigo-600 dark:text-indigo-400">{r.group}</div>
              <p className="mt-1 text-slate-700 dark:text-slate-300">{r.ruleVi}</p>
              <div className="mt-1.5 rounded-md bg-white px-2.5 py-1 font-mono text-[11px] font-semibold text-teal-700 dark:bg-slate-900 dark:text-teal-300">
                {r.suffixes}
              </div>
              <p className="mt-1.5 text-[11px] text-slate-700 dark:text-slate-300">
                <strong>Ví dụ:</strong> {r.examples}
              </p>
              {r.exceptions && (
                <p className="mt-1 text-[11px] text-rose-600 dark:text-rose-400">
                  <strong>Ngoại lệ:</strong> {r.exceptions}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
        {PRONUNCIATION_TRAPS.map((p) => (
          <div key={p.topic} className="rounded-2xl border border-slate-200 bg-white p-4 text-xs dark:border-slate-800 dark:bg-slate-900/75">
            <h4 className="font-bold text-slate-900 dark:text-white">{p.topic}</h4>
            <ul className="mt-2 space-y-1.5 text-slate-700 dark:text-slate-300">
              {p.rules.map((line, i) => (
                <li key={i} className="rounded-lg bg-slate-50 px-2.5 py-1.5 dark:bg-slate-950/60">
                  {line}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/75">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h4 className="text-sm font-bold text-slate-900 dark:text-white">
            Bảng Âm Câm (Silent Sounds — B đến W)
          </h4>
          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
            <input
              type="text"
              value={silentSearch}
              onChange={(e) => setSilentSearch(e.target.value)}
              placeholder="Tìm chữ cái hoặc từ âm câm..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-8 pr-3 text-xs text-slate-900 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            />
          </div>
        </div>
        <div className="mt-3 grid grid-cols-1 gap-2.5 md:grid-cols-2 lg:grid-cols-3">
          {filteredSilent.map((s) => (
            <div key={s.letter} className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs dark:border-slate-800 dark:bg-slate-950/60">
              <div className="flex items-center gap-2">
                <span className="rounded-md bg-indigo-600 px-2 py-0.5 font-mono text-xs font-bold text-white">
                  {s.letter}
                </span>
                <span className="font-semibold text-slate-800 dark:text-slate-200">{s.ruleVi}</span>
              </div>
              <p className="mt-1.5 text-[11px] text-slate-700 dark:text-slate-300">{s.examples}</p>
              {s.exceptions && (
                <p className="mt-1 text-[11px] text-rose-600 dark:text-rose-400">Ngoại lệ đọc rõ: {s.exceptions}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
