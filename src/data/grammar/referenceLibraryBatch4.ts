// ============================================================================
// TOEIC QUEST — BATCH 4 PDF GRAMMAR REFERENCE LIBRARY
// Faithfully structured from 7 uploaded Vietnamese grammar sheets & drill banks:
//   - Non-Finite Verbs 3-Case Tree (V0 / V-ing / To-V) + 99 V-ing Structures
//   - 12 Meaning-Changing Verbs, Subjunctive Mood (18V/18Adj/8N + Idioms)
//   - Clause Reduction (Same & Different Subject / Absolute Constructions)
//   - Redundant Pairs to Avoid (11 pairs) & S + V + Sth + TO + Sb (20 verbs)
//   - Parts of Speech Master (11 Noun Pos, 18 Adj/Adv Rules, OSASCOMP, Linking vs Action)
//   - Clause-to-Phrase Conversion (Although⇔Despite, Because⇔Because of), Modals & Wish/If
// ============================================================================

export interface NonFiniteCase {
  id: string;
  title: string;
  result: string;
  triggers: string[];
}

export const NONFINITE_3_CASES: NonFiniteCase[] = [
  {
    id: 'th1-v0',
    title: 'TH1: Động từ nguyên mẫu KHÔNG TO (+ V0 / have PP)',
    result: '+ V0 (hoặc + have PP thi ĐH)',
    triggers: [
      'Modal verbs: can, could, will, would, shall, should, may, might, must, ought to (won’t, shan’t)',
      'let, help, know, bid/bade/bidden · would rather (’d rather) · had better (’d better not)',
      'have + Người + V0 · make + Người + V0 (≠ have/get + Vật + PP)',
      'Why / Why not + V0...? · Câu giả định (Subjunctive: S + V + that + S + V0)',
      'can’t help / do anything / do everything / do nothing + but / except / other than + V0',
    ],
  },
  {
    id: 'th2-ving',
    title: 'TH2: Danh động từ (+ V-ing / having PP)',
    result: '+ V-ing (hoặc + having PP)',
    triggers: [
      '99 động từ & cấu trúc V-ing phải học thuộc lòng (bảng tra cứu bên dưới)',
      'Sau GIỚI TỪ: of, at, on, in, into, up, for, from, after, before, with, without, against, about',
      'Sau liên từ thời gian (rút gọn cùng S): when, while, after, before',
      'NO + V-ing (No smoking, No parking) · DO + V-ing (do shopping/ironing/sightseeing) · GO + V-ing (go fishing/hiking/camping) · COME + V-ing (come dancing)',
      'Would you mind / Do you mind + V-ing? (≠ Would you mind if I + V2? / Do you mind if I + V1?)',
    ],
  },
  {
    id: 'th3-tov',
    title: 'TH3: Động từ nguyên mẫu CÓ TO (+ TO V0 / to have PP)',
    result: '+ TO V0 (hoặc + to have PP)',
    triggers: [
      'Would like / love / prefer / hate / care + to V · Wh-word (when/where/who/what/how/whether — trừ WHY) + to V',
      'the first / the last / the second / the only / so sánh nhất + to V',
      'Bị động "be made to V", "be helped to V", bị động giác quan ("be heard/seen to V")',
      'It’s + adj + (for/of + sb) + to V · enough / too ... (for sb) + to V · be about to · dare to',
      'have no choice / option / alternative + BUT + to V0 · All / The only thing / What + S + V + is/was + (to) V0',
    ],
  },
];

export interface VingItem {
  phrase: string;
  meaningVi: string;
  category: 'verb' | 'structure' | 'to-ving';
  note?: string;
}

export const VING_HIGH_YIELD: VingItem[] = [
  // Core verbs
  { phrase: 'abhor / detest / loathe / despise', meaningVi: 'căm ghét, ghê tởm', category: 'verb' },
  { phrase: 'acknowledge / admit (to) / confess to', meaningVi: 'công nhận, thừa nhận', category: 'verb' },
  { phrase: 'advocate / encourage', meaningVi: 'ủng hộ, tán thành', category: 'verb' },
  { phrase: 'anticipate / imagine / fancy', meaningVi: 'tiên đoán, tưởng tượng', category: 'verb' },
  { phrase: 'appreciate / enjoy / relish', meaningVi: 'biết ơn, tận hưởng, thích thú', category: 'verb' },
  { phrase: 'avoid / escape / shun / shirk', meaningVi: 'tránh, trốn thoát, né tránh', category: 'verb' },
  { phrase: 'consider / contemplate', meaningVi: 'cân nhắc, suy ngẫm', category: 'verb', note: 'consider + O + to V / adj / N' },
  { phrase: 'delay / defer / postpone / put off', meaningVi: 'trì hoãn', category: 'verb' },
  { phrase: 'deny / omit / quit / risk', meaningVi: 'phủ nhận / bỏ sót / từ bỏ / liều lĩnh', category: 'verb' },
  { phrase: 'discuss / mention / justify / explain', meaningVi: 'thảo luận (KHÔNG discuss about!) / đề cập / biện minh', category: 'verb' },
  { phrase: 'endure / tolerate / resent / resist', meaningVi: 'cam chịu / khoan dung / bực tức / kháng cự', category: 'verb' },
  { phrase: 'involve / include / necessitate / practise', meaningVi: 'liên quan / bao gồm / đòi hỏi / thực hành', category: 'verb' },
  { phrase: 'keep (on) / go on / carry on / resume', meaningVi: 'tiếp tục, nối lại', category: 'verb' },
  { phrase: 'mind / miss / recall / recollect / repent', meaningVi: 'phiền / bỏ lỡ / nhớ lại / ăn năn', category: 'verb' },
  { phrase: 'suggest / report / understand / grudge', meaningVi: 'đề nghị / báo cáo / hiểu / miễn cưỡng', category: 'verb', note: 'suggest that + S + (should) + V0' },
  { phrase: 'can’t help / can’t resist / can’t stand / can’t bear / can’t face', meaningVi: 'không thể không / không thể chịu nổi / không thể đối mặt', category: 'verb' },
  { phrase: 'find / catch / prevent / leave + O + V-ing', meaningVi: 'bắt gặp / để lại ai đang làm gì', category: 'verb' },
  { phrase: 'lie / sit / stand + nơi chốn + V-ing', meaningVi: 'nằm / ngồi / đứng ở đâu làm gì', category: 'verb' },
  // Structures
  { phrase: 'It’s no good / no use / not worth + V-ing', meaningVi: 'thật vô ích / không đáng', category: 'structure', note: '= It’s useless / pointless + TO V0' },
  { phrase: 'There is no point (in) / no use + V-ing', meaningVi: 'chẳng ích gì', category: 'structure', note: '= There is no need + TO V0' },
  { phrase: 'There is no harm in + V-ing / It’s a nuisance + V-ing', meaningVi: 'vô hại / thật phiền toái', category: 'structure' },
  { phrase: 'have no business + V-ing', meaningVi: 'không có quyền làm gì', category: 'structure', note: '= have no right + TO V0' },
  { phrase: 'have difficulty (in) / trouble / problem / a hard time + V-ing', meaningVi: 'gặp khó khăn, rắc rối', category: 'structure' },
  { phrase: 'have fun / have a good time / be busy (with) + V-ing', meaningVi: 'vui vẻ / bận rộn', category: 'structure' },
  { phrase: 'spend / waste + thời gian/tiền + (in) V-ing', meaningVi: 'dành / lãng phí thời gian, tiền bạc', category: 'structure', note: '= It’s a waste of time/money + V-ing' },
  { phrase: 'feel like + V-ing', meaningVi: 'muốn làm gì', category: 'structure', note: '= would like + TO V0' },
  { phrase: 'prefer V-ing TO V-ing (= prefer V-ing rather than V-ing)', meaningVi: 'thích làm gì hơn làm gì', category: 'structure', note: '= would rather V0 THAN V0 = would prefer TO V rather than V0' },
  { phrase: 'worth + V-ing / worthless', meaningVi: 'đáng giá / vô giá trị', category: 'structure' },
  // "TO" + V-ing traps!
  { phrase: 'look forward TO + V-ing', meaningVi: 'mong chờ, nóng lòng', category: 'to-ving', note: '= be excited ABOUT + V-ing = expect/hope + TO V0' },
  { phrase: 'object TO / have an objection TO / have no objection TO + V-ing', meaningVi: 'phản đối / không phản đối', category: 'to-ving' },
  { phrase: 'be opposed TO / be committed TO / contribute TO + V-ing', meaningVi: 'phản đối / cam kết / đóng góp vào', category: 'to-ving' },
  { phrase: 'dedicate / devote (oneself) TO + V-ing', meaningVi: 'cống hiến cho', category: 'to-ving' },
  { phrase: 'be/get/grow/become used TO (= accustomed TO) + V-ing', meaningVi: 'đã quen / dần quen với', category: 'to-ving', note: '≠ Vật + be used TO + V0 (công dụng)' },
  { phrase: 'get round TO + V-ing / come close TO + V-ing', meaningVi: 'thu xếp thời gian làm gì / suýt đạt được', category: 'to-ving' },
  { phrase: 'in addition TO / subject TO / when it comes TO + V-ing', meaningVi: 'thêm vào / tùy thuộc vào / khi đề cập đến', category: 'to-ving' },
  { phrase: 'with an eye TO / with a view TO + V-ing', meaningVi: 'với mục đích để', category: 'to-ving', note: '= with the aim OF / for the purpose OF + V-ing' },
  { phrase: 'There is no short cut TO + V-ing / obsess TO', meaningVi: 'không có đường tắt nào để / ám ảnh', category: 'to-ving' },
];

export interface MeaningChangeVerb {
  verb: string;
  withVing: string;
  withToV: string;
  note?: string;
}

export const MEANING_CHANGE_VERBS_12: MeaningChangeVerb[] = [
  { verb: 'stop', withVing: 'ngừng hẳn việc đang làm', withToV: 'dừng lại ĐỂ làm việc khác' },
  { verb: 'go on', withVing: 'tiếp tục việc đang làm', withToV: 'chuyển sang làm việc khác' },
  { verb: 'remember / forget', withVing: 'việc ĐÃ làm rồi (still remember / never forget)', withToV: 'việc CHƯA làm, nhắc nhở (Don’t forget to...)' },
  { verb: 'regret', withVing: 'hối hận vì ĐÃ làm', withToV: 'rất tiếc khi phải thông báo (= be sorry to tell/inform/announce)' },
  { verb: 'try / attempt', withVing: 'thử làm xem sao', withToV: 'cố gắng nỗ lực làm' },
  { verb: 'advise / recommend / allow / permit / forbid', withVing: 'KHÔNG có tân ngữ → + V-ing', withToV: 'CÓ tân ngữ (hoặc bị động) → + (sb) + TO V0' },
  { verb: 'need / want / require / deserve', withVing: 'Chủ ngữ là VẬT → + V-ing (= to be PP)', withToV: 'Chủ ngữ là NGƯỜI → + TO V0' },
  { verb: 'propose', withVing: 'đề nghị, đề xuất (= suggest + V-ing)', withToV: 'dự định, ý định (= intend to / mean to)' },
  { verb: 'mean', withVing: 'có nghĩa là, kéo theo việc', withToV: 'dự định, cố ý (= intend to)' },
  { verb: 'dread', withVing: 'sợ làm / sợ bị việc gì', withToV: 'dread to think / to imagine (sợ khi nghĩ về)' },
  { verb: 'see / watch / hear / notice / feel', withVing: 'thấy 1 phần hành động đang diễn ra', withToV: '+ V0 (chủ động) / + TO V0 (bị động): thấy toàn bộ hành động' },
  { verb: 'make + oneself + PP & excuse/forgive/pardon', withVing: 'excuse/forgive/pardon + O + (for) V-ing / sở hữu + V-ing', withToV: 'make oneself heard / understood / disliked (khiến người khác nghe/hiểu mình)' },
];

export const SUBJUNCTIVE_MASTER = {
  formulas: [
    'S1 + V + THAT + S2 + (should) + V0  |  Bị động: S1 + V + THAT + S2 + (should) + be + PP',
    'It + be + Adj / Noun + THAT + S + (should) + V0 (bắt buộc có THAT; V0 không chia dù chủ ngữ He/She/It hay quá khứ!)',
  ],
  verbs18: [
    'advise', 'ask', 'command', 'decree', 'demand', 'desire', 'insist', 'move', 'order',
    'prefer', 'propose', 'recommend', 'request', 'require', 'rule', 'stipulate', 'suggest', 'urge',
  ],
  adjectives18: [
    'advisable', 'anxious', 'best', 'crucial', 'desirable', 'essential', 'imperative', 'important',
    'mandatory', 'necessary', 'obligatory', 'preferable', 'proposed', 'recommended', 'requested', 'required', 'urgent', 'a good/bad idea',
  ],
  nouns8: ['demand', 'insistence', 'preference', 'proposal', 'recommendation', 'request', 'suggestion', 'wish'],
  idioms: [
    { expr: 'God save the King/Queen! / God be with you!', vi: 'Chúa phù hộ...! / Tạm biệt!' },
    { expr: 'Come what may, we will stand by you.', vi: 'Dù có chuyện gì đi nữa...' },
    { expr: 'If need be, we can take another road.', vi: 'Nếu cần (= if necessary)' },
    { expr: 'Be that as it may (= whether that is true or not)', vi: 'Cho dù thực hư thế nào đi nữa' },
    { expr: 'Then so be it. / If this be proven right...', vi: 'Cứ phải vậy thôi. / Nếu điều này được chứng minh là đúng...' },
  ],
};

export const CLAUSE_REDUCTION_MASTER = {
  sameSubject: [
    { rule: 'if, unless, whether, although, though, when', mode: 'Rút gọn ĐƯỢC CẢ Chủ động (V-ing) & Bị động (PP)', example: 'Although tired / Built in 1900...' },
    { rule: 'after, before, since, while', mode: 'Chỉ rút gọn ở thể CHỦ ĐỘNG (V-ing / Having PP)', example: '(After) having finished his task, Nam went to bed.' },
    { rule: 'once, until, whenever, where, wherever, as', mode: 'Chỉ rút gọn ở thể BỊ ĐỘNG (PP)', example: 'Once finished, your test should be double-checked.' },
  ],
  differentSubject: [
    { pattern: '1) N + V-ing (Chủ động — Cấu trúc độc lập)', example: 'Weather permitting, we shall meet. · There being nothing else to do, we went home. · The visitors having left, we went to bed.' },
    { pattern: '2) N + PP (Bị động)', example: 'He sat by himself, his back turned to the window. · Her room cleaned, she could go to the cinema.' },
    { pattern: '3) N + cụm giới từ / tính từ', example: 'A girl came in, book in hand. · He was waiting, his eyes on her back.' },
    { pattern: '4) WITH + S + V-ing / adj / prep', example: 'Don’t sleep with the windows open. · With my mother being ill, I won’t be able to go on holiday.' },
  ],
  nonSwappableToSb:
    'add, admit, announce, confess, declare, deliver, demonstrate, describe, dictate, entrust, explain, introduce, mention, propose, prove, repeat, report, return, say/speak, suggest  (BẮT BUỘC: S + V + sth + TO + sb — KHÔNG viết "explain me this"!)',
  redundantPairs11: [
    'advance/proceed/progress forward (bỏ forward)',
    'compete/join together (bỏ together)',
    'identical same (chỉ dùng 1 từ)',
    'innovation new (bỏ new)',
    'matinee performance (bỏ performance)',
    'reason ... because (dùng reason ... that)',
    'repeat again (bỏ again)',
    'return/revert back (bỏ back)',
    'sufficient enough (chỉ dùng 1 từ)',
    'twins two (bỏ two)',
  ],
};

// ---- PARTS OF SPEECH, ADJ vs ADV, OSASCOMP ----
export const POS_ADJ_ADV_MASTER = {
  linkingVsAction: [
    { verb: 'look', linking: 'look + adj (trông có vẻ): She looks beautiful', action: 'look at/after/forward to + adv: She looks at the board carefully' },
    { verb: 'smell / taste', linking: 'Vật + smell/taste + adj (có mùi / có vị)', action: 'Người + smell/taste + adv (ngửi / nếm — chia được tiếp diễn)' },
    { verb: 'appear / seem', linking: 'appear/seem + adj (dường như)', action: 'appear + adv (xuất hiện)' },
    { verb: 'stay / remain', linking: 'stay/remain + adj (vẫn giữ trạng thái)', action: 'stay/remain + adv (ở lại địa điểm)' },
    { verb: 'grow / turn / go / come', linking: 'grow old, turn pale, go bad (xấu), come true (tốt)', action: 'grow plants (trồng), turn the handle (xoay)' },
  ],
  specialAdjRules: [
    { label: 'Đuôi -ly nhưng là TÍNH TỪ', detail: 'friendly, costly, cowardly, likely (= probably), lovely, lonely, manly, fatherly, silly, timely, ugly (KHÔNG thêm -ly lần nữa!).' },
    { label: 'Vừa Tính vừa Trạng (giữ nguyên)', detail: 'hard, fast, last, long, late, low, early, sure, well, ill, high, straight, daily, weekly, monthly, yearly, quarterly. (Lưu ý: hardly = hiếm khi ≠ hard = chăm chỉ/khó khăn!)' },
    { label: 'Almost vs Mostly vs Most', detail: 'Almost + adj/adv/V/every/all (gần như / suýt nữa: almost died) · Mostly + V (phần lớn) · Most + Nnhiều (đa số).' },
    { label: 'Chỉ đứng TRƯỚC Danh từ', detail: 'main, chief, elder, eldest, only, former, upper, outer, inner, indoor, outdoor, countless, occasional, mere, lone.' },
    { label: 'KHÔNG đứng trước Danh từ (chỉ sau to be)', detail: 'afraid, asleep, awake, aware, alive, alone, alike, ashamed, afloat, ill, well, unable, upset, glad, ready, sure, pleased. (SAI: an afraid boy / an well boy → ĐÚNG: a frightened boy / a healthy boy)' },
    { label: 'Tính từ đứng SAU Danh từ (3 ngoại lệ)', detail: '(A) Đuôi -able/-ible (all the tickets available); (B) Cặp and/but (poor but proud); (C) So sánh (a house bigger than yours); + sau đại từ bất định (something new) & đo lường (5 years old, 10 storeys high).' },
    { label: '-ed vs -ing (99% & 1% ngoại lệ)', detail: '99% Người -ed / Vật -ing · 1% ngoại lệ: -ed chỉ bị tác động (polluted water), -ing chỉ bản chất (an interesting person, an amusing storyteller).' },
    { label: 'Thứ tự Trạng từ cuối câu', detail: 'Cách thức → Nơi chốn → Phương tiện → Tần suất → Thời gian (He went to Vietnam by plane once a week last year).' },
  ],
  osascomp11: [
    { slot: '1. Từ hạn định', ex: 'a, an, the, this, those, my, some' },
    { slot: '2. Số thứ tự → Đếm', ex: 'first, second, third → one, three, ten' },
    { slot: '3. Đánh giá (Opinion)', ex: 'beautiful, lovely, terrific, wonderful' },
    { slot: '4. Kích thước (Size)', ex: 'big, small, long, large, tall, short' },
    { slot: '5. Phẩm chất (Quality)', ex: 'quiet, shiny, famous, modern, wise' },
    { slot: '6. Tuổi tác (Age)', ex: 'new, old, young, elderly' },
    { slot: '7. Hình dáng (Shape)', ex: 'round, oval, square, triangular' },
    { slot: '8. Màu sắc (Color)', ex: 'white, red, blue, black, brown' },
    { slot: '9. Nguồn gốc (Origin)', ex: 'English, American, Japanese, Chinese' },
    { slot: '10. Chất liệu (Material)', ex: 'porcelain, stone, plastic, steel, leather' },
    { slot: '11. Mục đích (Purpose)', ex: 'V-ing / V-ed (sleeping bag, dining table)' },
  ],
};

// ---- CLAUSE -> PHRASE, MODALS STRENGTH, IF / WISH ----
export const CLAUSE_TO_PHRASE_RULES = [
  { caseType: 'Cùng S: S + be + adj', transform: 'Sở hữu (his/her/my...) + Noun  hoặc  being + adj', example: 'Although he was seriously ill → In spite of his serious illness / being seriously ill' },
  { caseType: 'Cùng S: S + V', transform: 'Bỏ S → V-ing (phủ định: not V-ing)', example: 'Because Jack didn’t go by car → Because of not going by his car' },
  { caseType: 'Khác S: There be + N', transform: 'Bỏ There be → giữ lại N', example: 'Although there was an accident → Despite an accident' },
  { caseType: 'Khác S: It + be + adj (thời tiết)', transform: 'the + N (foggy→the fog, rainy→the rain, stormy→the storm, dark→the darkness)', example: 'Although it was foggy → In spite of the fog' },
  { caseType: 'Khác S: S(vật/người) + be + adj', transform: 'a/an/the/sở hữu + adj + N  |  S(người)’s + N', example: 'Because the price was very high → Because of the very high price · Because Jim was sick → Because of Jim’s sickness' },
  { caseType: 'Câu Bị Động: N + be + PP', transform: 'the + Danh từ hóa(PP) + OF + N', example: 'Although television was invented → Despite the invention of television' },
  { caseType: 'Có Trạng từ (-ly / well)', transform: 'Đổi Trạng từ → Tính từ + Danh từ hóa(V)', example: 'Because she behaves well → Because of her good behavior' },
  { caseType: 'Nâng cao: LEST / FOR FEAR THAT / NO MATTER', transform: 'in order that...not = lest + S + (should) + V0 = for fear that · However / No matter how + adj/adv + S + V · Adj/Adv + as/though + S + V', example: 'He wore a thick coat lest he should catch cold. · Beautiful as she is, ...' },
];

export const MODAL_STRENGTH_AND_PAST = [
  { group: 'Bắt buộc → Nên (Giảm dần)', scale: 'MUST (nghĩa vụ nội tại / mandatory) > HAVE TO (bên ngoài / obliged to / uniform) > SHOULD = OUGHT TO = HAD BETTER (lời khuyên)' },
  { group: 'Cấm → Không cần → Không nên', scale: 'MUSTN’T (cấm / forbidden / prohibited) ≠ DON’T HAVE TO = NEEDN’T (không cần thiết) ≠ SHOULDN’T (không nên)' },
  { group: 'Quá khứ của Modals (Suy đoán & Trách móc)', scale: 'must have PP (ắt hẳn đã) · can’t have PP (chắc chắn đã không) · should/ought to have PP (lẽ ra nên làm nhưng không làm) · HAD TO (quá khứ của must)' },
  { group: 'Bẫy cực hay thi: needn’t have PP vs didn’t need to', scale: 'needn’t have + PP = không cần làm nhưng ĐÃ LÀM RỒI ≠ didn’t need to + V0 = không cần làm và ĐÃ KHÔNG LÀM' },
];

export const WISH_IF_SPECIAL_GUIDE = [
  {
    title: '11 Cụm Từ Tương Đương "IF"',
    detail: 'Provided (that), Providing (that), Supposed / Supposing (that), What if?, On condition that, Assuming, In the event if, In case (phòng khi), Imagine, As long as / So long as (miễn là).',
  },
  {
    title: 'Đảo Ngữ IF (Bỏ IF → Đặt Should / Were / Had đầu câu)',
    detail: 'If 1: Should + S + (not) + V0 · If 2: Were + S + ... / Were + S + to V0 · If 3 & Mix: Had + S + (not) + PP (KHÔNG viết "Hadn’t S PP"!).',
  },
  {
    title: 'Without / But for + N & "but for that"',
    detail: 'Without / But for + N = If it weren’t for (If 2) / If it hadn’t been for (If 3) = Had it not been for... · Mệnh đề giữa câu: "My car broke down, but for that I could have come in time."',
  },
  {
    title: '6 Quy Tắc Vàng Khi Viết Lại WISH / IF ONLY',
    detail: '(1) S1 = S2 → dùng COULD (KHÔNG dùng would: He wishes he could go home); (2) Phàn nàn người khác → dùng WOULD; (3) Có regret / should have PP / be sorry for V-ing → dùng HAD + PP; (4) LƯỢC BỎ want to / be sorry / be afraid / it’s a pity / regret; (5) Có It’s high time / would rather / If → GIỮ NGUYÊN thì; (6) to be luôn chia WERE cho mọi ngôi.',
  },
];

// ---- BATCH 5 ADDITIONS (40-Page Transformation & 200-Q Conjunction Workbook) ----
export const BATCH5_TRANSFORM_GUIDES = [
  {
    title: 'Động Từ + Trạng Từ ⇔ Tính Từ + Danh Từ Chỉ Người (Tr. 7–8)',
    formula: 'S + V + ADV  ⇔  S + be + (a/an) + ADJ + N(người)',
    detail:
      'Thường thêm -er (drive→driver, teach→teacher, work→worker, run→runner). Ngoại lệ hay bẫy: study→student, type→typist, cycle→cyclist, COOK→COOK (KHÔNG phải cooker!), play guitar→guitarist, play + môn thể thao → [môn] + player (football player).',
    examples: [
      'She cooks very well. ⇔ She is a good cook.',
      'He types carefully. ⇔ He is a careful typist. · He cycles very slowly. ⇔ He is a very slow cyclist.',
      'Tom swims very fast. ⇔ Tom is a very fast swimmer. · He works very hard. ⇔ He is a very hard worker.',
    ],
  },
  {
    title: 'Chuyển Đổi Qua Lại: So Sánh Hơn / Bằng / Nhất (Tr. 7)',
    formula: 'A hơn B ⇔ B không bằng A  |  No one / Nobody ... as + adj + as A ⇔ A is the + so sánh nhất',
    detail: 'Giữ đúng thì động từ và đối chiếu 2 vế khi đổi giữa so sánh hơn ↔ so sánh bằng phủ định ↔ so sánh nhất.',
    examples: [
      'Tom is taller than Mary. ⇔ Mary is not as/so tall as Tom.',
      'No student in the school is noisier than I am. ⇔ I am the noisiest in the school.',
      'Volleyball is not as exciting as football. ⇔ Football is more exciting than volleyball.',
    ],
  },
  {
    title: 'Đổi BECAUSE (+ want to) sang Mục Đích "(Not) To V / So that" (Tr. 9)',
    formula: 'Because + S + want(s) to + V0, S + V  ⇔  (Not) To V0, S + V  ⇔  S + V + so that + S + V',
    detail: 'Rút ngắn câu nguyên nhân mang ý muốn thành cụm mục đích (To V / Not to V) hoặc mệnh đề mục đích (so that).',
    examples: [
      'Because I want to get good marks, I try very hard. ⇔ To get good marks, I try very hard.',
      'Because Nam doesn’t want to fail the exam, he tries hard. ⇔ Not to fail the exam, Nam tries hard.',
    ],
  },
  {
    title: 'Dấu Câu & Phân Biệt: SO / BUT vs THEREFORE / HOWEVER (Tr. 17–18)',
    formula: ', so / , but + S + V  |  ; therefore, / . Therefore, / S + shall, therefore, + V  |  ; however, / . However, / ..., however, ...',
    detail:
      'SO & BUT là liên từ kết hợp (đứng sau dấu phẩy, nối trực tiếp 2 mệnh đề). THEREFORE & HOWEVER là trạng từ liên kết (đứng sau dấu chấm / chấm phẩy hoặc kẹp giữa 2 dấu phẩy trong câu).',
    examples: [
      'There is still much to discuss. We shall, therefore, return to this item at our next meeting.',
      'Prices have been rising. It is unlikely, however, that this increase will continue.',
      'The highway was under construction, so we had to take a different route to work.',
    ],
  },
];

