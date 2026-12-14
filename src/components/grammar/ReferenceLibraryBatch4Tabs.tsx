import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import {
  BATCH5_TRANSFORM_GUIDES,
  CLAUSE_REDUCTION_MASTER,
  CLAUSE_TO_PHRASE_RULES,
  MEANING_CHANGE_VERBS_12,
  MODAL_STRENGTH_AND_PAST,
  NONFINITE_3_CASES,
  POS_ADJ_ADV_MASTER,
  SUBJUNCTIVE_MASTER,
  VING_HIGH_YIELD,
  WISH_IF_SPECIAL_GUIDE,
} from '../../data/grammar/referenceLibraryBatch4';

export type Batch4TabId =
  | 'nonfinite-ving99'
  | 'subjunctive-reduction'
  | 'pos-osascomp'
  | 'clause-modals-wish';

export const ReferenceLibraryBatch4Tabs: React.FC<{ tab: Batch4TabId }> = ({ tab }) => {
  const [vingCat, setVingCat] = useState<'all' | 'verb' | 'structure' | 'to-ving'>('all');
  const [vingSearch, setVingSearch] = useState('');

  const filteredVing = useMemo(() => {
    const q = vingSearch.trim().toLowerCase();
    return VING_HIGH_YIELD.filter((item) => {
      if (vingCat !== 'all' && item.category !== vingCat) return false;
      if (!q) return true;
      return (
        item.phrase.toLowerCase().includes(q) ||
        item.meaningVi.toLowerCase().includes(q) ||
        (item.note?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [vingCat, vingSearch]);

  if (tab === 'nonfinite-ving99') {
    return (
      <div className="space-y-5">
        {/* 3-Case Decision Tree */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {NONFINITE_3_CASES.map((c) => (
            <div
              key={c.id}
              className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/75"
            >
              <div className="text-xs font-bold text-indigo-600 dark:text-indigo-400">{c.title}</div>
              <div className="mt-1.5 rounded-lg bg-teal-500/10 px-2.5 py-1 font-mono text-xs font-bold text-teal-700 dark:text-teal-300">
                {c.result}
              </div>
              <ul className="mt-2.5 space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                {c.triggers.map((t, i) => (
                  <li key={i}>• {t}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Searchable V-ing 99 Core */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/75">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                Hệ Thống V-ing Cốt Lõi (Lớp 11–12 &amp; TOEIC · Bẫy &ldquo;TO + V-ing&rdquo;)
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Dùng khi câu ĐÃ chia thì chính rồi — lọc nhanh Động từ, Cấu trúc hoặc Cụm &ldquo;TO + V-ing&rdquo;.
              </p>
            </div>
            <div className="relative w-full sm:w-64">
              <Search className="pointer-events-none absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
              <input
                type="text"
                value={vingSearch}
                onChange={(e) => setVingSearch(e.target.value)}
                placeholder="Tìm từ hoặc cấu trúc V-ing..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-8 pr-3 text-xs text-slate-900 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            {(
              [
                { id: 'all', label: `Tất cả (${VING_HIGH_YIELD.length} nhóm)` },
                { id: 'verb', label: 'Động từ + V-ing' },
                { id: 'structure', label: 'Cấu trúc + V-ing' },
                { id: 'to-ving', label: 'Bẫy TO + V-ing' },
              ] as const
            ).map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => setVingCat(g.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  vingCat === g.id
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {g.label}
              </button>
            ))}
          </div>

          <div className="mt-4 grid grid-cols-1 gap-2.5 md:grid-cols-2">
            {filteredVing.map((item) => (
              <div
                key={item.phrase}
                className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs dark:border-slate-800 dark:bg-slate-950/60"
              >
                <div className="font-mono font-bold text-indigo-700 dark:text-indigo-300">{item.phrase}</div>
                <div className="mt-0.5 text-slate-700 dark:text-slate-300">{item.meaningVi}</div>
                {item.note && (
                  <div className="mt-1 text-[11px] font-medium text-teal-700 dark:text-teal-400">{item.note}</div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* 12 Meaning-Changing Verbs */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/75">
          <h4 className="text-sm font-bold text-slate-900 dark:text-white">
            12 Nhóm Ngoại Lệ Đổi Nghĩa (Phải Dịch Nghĩa: V-ing vs TO V0)
          </h4>
          <div className="mt-3 grid grid-cols-1 gap-2.5 md:grid-cols-2 lg:grid-cols-3">
            {MEANING_CHANGE_VERBS_12.map((m) => (
              <div
                key={m.verb}
                className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs dark:border-slate-800 dark:bg-slate-950/60"
              >
                <div className="font-mono font-bold text-rose-600 dark:text-rose-400">{m.verb}</div>
                <p className="mt-1 text-slate-700 dark:text-slate-300">
                  <strong>+ V-ing:</strong> {m.withVing}
                </p>
                <p className="mt-0.5 text-teal-700 dark:text-teal-300">
                  <strong>+ TO V / khác:</strong> {m.withToV}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (tab === 'subjunctive-reduction') {
    return (
      <div className="space-y-5">
        {/* Subjunctive */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/75">
          <h4 className="text-sm font-bold text-slate-900 dark:text-white">
            Câu Giả Định (Subjunctive Mood — Thi ĐH &amp; TOEIC 800+)
          </h4>
          <div className="mt-2.5 space-y-1.5">
            {SUBJUNCTIVE_MASTER.formulas.map((f, i) => (
              <div
                key={i}
                className="rounded-lg bg-indigo-500/10 px-3 py-1.5 font-mono text-xs font-semibold text-indigo-700 dark:text-indigo-300"
              >
                {f}
              </div>
            ))}
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
            <div className="rounded-xl bg-slate-50 p-3.5 text-xs dark:bg-slate-950/60">
              <div className="font-bold text-indigo-600 dark:text-indigo-400">18 Động từ (Verbs)</div>
              <p className="mt-1.5 font-mono leading-relaxed text-slate-700 dark:text-slate-300">
                {SUBJUNCTIVE_MASTER.verbs18.join(', ')}
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 p-3.5 text-xs dark:bg-slate-950/60">
              <div className="font-bold text-teal-600 dark:text-teal-400">18 Tính từ (Adjectives)</div>
              <p className="mt-1.5 font-mono leading-relaxed text-slate-700 dark:text-slate-300">
                {SUBJUNCTIVE_MASTER.adjectives18.join(', ')}
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 p-3.5 text-xs dark:bg-slate-950/60">
              <div className="font-bold text-amber-600 dark:text-amber-400">8 Danh từ (Nouns)</div>
              <p className="mt-1.5 font-mono leading-relaxed text-slate-700 dark:text-slate-300">
                {SUBJUNCTIVE_MASTER.nouns8.join(', ')}
              </p>
            </div>
          </div>

          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {SUBJUNCTIVE_MASTER.idioms.map((id) => (
              <div key={id.expr} className="rounded-lg border border-slate-200 px-3 py-2 text-xs dark:border-slate-800">
                <div className="font-semibold text-slate-900 dark:text-white">{id.expr}</div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">{id.vi}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Clause Reduction + Non-Swappable + Redundant Pairs */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/75">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">
              Rút Gọn Mệnh Đề — Cùng Chủ Ngữ &amp; Khác Chủ Ngữ (Absolute)
            </h4>
            <div className="mt-3 space-y-2">
              {CLAUSE_REDUCTION_MASTER.sameSubject.map((s) => (
                <div key={s.rule} className="rounded-xl bg-slate-50 p-3 text-xs dark:bg-slate-950/60">
                  <div className="font-mono font-bold text-indigo-600 dark:text-indigo-400">{s.rule}</div>
                  <div className="mt-0.5 font-semibold text-slate-800 dark:text-slate-200">{s.mode}</div>
                  <div className="mt-0.5 italic text-slate-600 dark:text-slate-400">{s.example}</div>
                </div>
              ))}
              {CLAUSE_REDUCTION_MASTER.differentSubject.map((d) => (
                <div key={d.pattern} className="rounded-xl border border-teal-500/25 bg-teal-500/5 p-3 text-xs">
                  <div className="font-bold text-teal-700 dark:text-teal-300">{d.pattern}</div>
                  <div className="mt-1 italic text-slate-700 dark:text-slate-300">{d.example}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-2xl border border-rose-500/30 bg-rose-500/5 p-5 text-xs">
              <h4 className="text-sm font-bold text-rose-700 dark:text-rose-300">
                20 Động Từ Bắt Buộc: S + V + Sth + TO + Sb
              </h4>
              <p className="mt-2 leading-relaxed font-mono text-slate-800 dark:text-slate-200">
                {CLAUSE_REDUCTION_MASTER.nonSwappableToSb}
              </p>
            </div>

            <div className="rounded-2xl border border-amber-500/30 bg-amber-500/5 p-5 text-xs">
              <h4 className="text-sm font-bold text-amber-800 dark:text-amber-300">
                10 Cặp Từ Lặp Nghĩa KHÔNG Đi Cùng Nhau (Bẫy Sửa Lỗi Sai)
              </h4>
              <div className="mt-2.5 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                {CLAUSE_REDUCTION_MASTER.redundantPairs11.map((pair) => (
                  <div key={pair} className="rounded-lg bg-white/80 px-2.5 py-1.5 font-medium text-slate-800 dark:bg-slate-900/70 dark:text-slate-200">
                    ✗ {pair}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (tab === 'pos-osascomp') {
    return (
      <div className="space-y-5">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/75">
          <h4 className="text-sm font-bold text-slate-900 dark:text-white">
            Trật Tự 11 Vị Trí Tính Từ (OSASCOMP+)
          </h4>
          <p className="mt-1 text-xs italic text-slate-600 dark:text-slate-400">
            Ví dụ mẫu PDF: &ldquo;He bought those first ten beautiful big round old white English porcelain vases.&rdquo;
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
            {POS_ADJ_ADV_MASTER.osascomp11.map((s) => (
              <div key={s.slot} className="rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-xs dark:border-slate-800 dark:bg-slate-950/60">
                <div className="font-bold text-indigo-600 dark:text-indigo-400">{s.slot}</div>
                <div className="mt-0.5 text-[11px] text-slate-700 dark:text-slate-300">{s.ex}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/75">
          <h4 className="text-sm font-bold text-slate-900 dark:text-white">
            Phân Biệt Linking Verb (+ Adj, không -ing) vs Action Verb (+ Adv, có -ing)
          </h4>
          <div className="mt-3 grid grid-cols-1 gap-2.5 md:grid-cols-2 lg:grid-cols-3">
            {POS_ADJ_ADV_MASTER.linkingVsAction.map((v) => (
              <div key={v.verb} className="rounded-xl bg-slate-50 p-3 text-xs dark:bg-slate-950/60">
                <div className="font-mono font-bold text-indigo-600 dark:text-indigo-400">{v.verb}</div>
                <div className="mt-1 text-teal-700 dark:text-teal-300"><strong>Linking:</strong> {v.linking}</div>
                <div className="mt-0.5 text-slate-700 dark:text-slate-300"><strong>Action:</strong> {v.action}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {POS_ADJ_ADV_MASTER.specialAdjRules.map((r) => (
            <div key={r.label} className="rounded-2xl border border-slate-200 bg-white p-4 text-xs dark:border-slate-800 dark:bg-slate-900/75">
              <div className="font-bold text-slate-900 dark:text-white">{r.label}</div>
              <p className="mt-1 leading-relaxed text-slate-700 dark:text-slate-300">{r.detail}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // tab === 'clause-modals-wish'
  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/75">
        <h4 className="text-sm font-bold text-slate-900 dark:text-white">
          Quy Tắc Chuyển Mệnh Đề → Cụm Danh Từ (Although ⇔ Despite · Because ⇔ Because of)
        </h4>
        <div className="mt-3 grid grid-cols-1 gap-2.5 md:grid-cols-2">
          {CLAUSE_TO_PHRASE_RULES.map((c) => (
            <div key={c.caseType} className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs dark:border-slate-800 dark:bg-slate-950/60">
              <div className="font-bold text-indigo-600 dark:text-indigo-400">{c.caseType}</div>
              <div className="mt-1 font-mono text-[11px] font-semibold text-teal-700 dark:text-teal-300">{c.transform}</div>
              <div className="mt-1 italic text-slate-600 dark:text-slate-400">{c.example}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/75">
        <h4 className="text-sm font-bold text-slate-900 dark:text-white">
          Biến Đổi Câu Đồng Nghĩa &amp; Dấu Câu Liên Từ (Sổ Tay 40 Trang — Batch 5)
        </h4>
        <div className="mt-3 grid grid-cols-1 gap-3 lg:grid-cols-2">
          {BATCH5_TRANSFORM_GUIDES.map((g) => (
            <div key={g.title} className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs dark:border-slate-800 dark:bg-slate-950/60">
              <div className="font-bold text-indigo-600 dark:text-indigo-400">{g.title}</div>
              <div className="mt-1 rounded-md bg-white px-2.5 py-1 font-mono text-[11px] font-semibold text-teal-700 dark:bg-slate-900 dark:text-teal-300">
                {g.formula}
              </div>
              <p className="mt-1.5 text-slate-700 dark:text-slate-300">{g.detail}</p>
              <ul className="mt-1.5 space-y-1 text-[11px] italic text-slate-600 dark:text-slate-400">
                {g.examples.map((ex, i) => (
                  <li key={i}>• {ex}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/75">
          <h4 className="text-sm font-bold text-slate-900 dark:text-white">
            Thang Mức Độ Modal Verbs &amp; Modals Quá Khứ
          </h4>
          <div className="mt-3 space-y-2.5">
            {MODAL_STRENGTH_AND_PAST.map((m) => (
              <div key={m.group} className="rounded-xl bg-slate-50 p-3 text-xs dark:bg-slate-950/60">
                <div className="font-bold text-teal-700 dark:text-teal-300">{m.group}</div>
                <p className="mt-1 leading-relaxed text-slate-700 dark:text-slate-300">{m.scale}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/75">
          <h4 className="text-sm font-bold text-slate-900 dark:text-white">
            IF Toàn Tập (11 Từ Tương Đương, Đảo Ngữ, But for) &amp; 6 Quy Tắc WISH
          </h4>
          <div className="mt-3 space-y-2.5">
            {WISH_IF_SPECIAL_GUIDE.map((w) => (
              <div key={w.title} className="rounded-xl bg-slate-50 p-3 text-xs dark:bg-slate-950/60">
                <div className="font-bold text-indigo-600 dark:text-indigo-400">{w.title}</div>
                <p className="mt-1 leading-relaxed text-slate-700 dark:text-slate-300">{w.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
