// ============================================================================
// TOEIC QUEST — BATCH 3 PDF GRAMMAR REFERENCE LIBRARY
// Faithfully structured from 9 uploaded Vietnamese grammar study sheets:
//   - Tenses Master (12 Tenses + Future in Past + QKĐ ⇔ HTHT + 7 Tense Tricks)
//   - Verbs at Start of Sentence (6 structures) & Spelling Rules (-s/-es, -ing)
//   - Passive Voice Master (12+ forms + 11 Special Cases + Intransitive Verbs)
//   - Takes/Took ⇔ Spend/Spent & Sentence Transformation
//   - Reported Speech (4 Basic Types + 29 Changes + 9 No-Backshift + 83 Verbs)
//   - Comparison Master (Equality, Comparative, Superlative, Like/As, Double)
//   - Tag Questions (19 Rules + Replies), Cleft Sentences & 4 Used-To Forms
//   - Word Stress, Pronunciation (-ed, -s/-es, ch) & 16-Letter Silent Sounds
// ============================================================================

export interface TenseMasterRow {
  code: string;
  nameVi: string;
  formula: string;
  signals: string;
  usages: string;
  note?: string;
}

export const TENSE_MASTER_ROWS: TenseMasterRow[] = [
  {
    code: 'HTĐ',
    nameVi: 'Hiện tại đơn (Present Simple)',
    formula: 'S + am/is/are | S + V(s/es) · (-) don’t/doesn’t + V0',
    signals:
      'always, usually, often, sometimes, seldom = rarely = hardly ever, never; every day/other day; once/twice a week; occasionally, regularly, frequently; How often...?; Do you mind if I + V(HTĐ)?',
    usages:
      'Thói quen ở hiện tại; sự thật hiển nhiên; đời tư/cuộc sống; lịch trình tàu xe/chiếu phim (tonight, tomorrow); câu cảm thán bắt đầu bằng Here/There (Here comes the teacher!).',
    note: 'Quy tắc thêm -s/-es: tận cùng o, s, ch, x, sh → +es; phụ âm + y → bỏ y + ies; nguyên âm + y → +s; have → has.',
  },
  {
    code: 'QKĐ',
    nameVi: 'Quá khứ đơn (Past Simple)',
    formula: 'S + was/were | S + V2/-ed · (-) didn’t + V0',
    signals:
      'yesterday, last, ago, in 1991, this morning (đã qua), in the past, in those days, once upon a time, formerly, previously; when I was young/born; It is (high/about) time + S + V(QKĐ); would rather/sooner + S + V(QKĐ); Would you mind if I + V(QKĐ)?',
    usages:
      'Hành động đã xảy ra và kết thúc hoàn toàn ở quá khứ; thói quen quá khứ (used to, would); chuỗi hành động liên tiếp trong quá khứ.',
    note: 'It is (high/about) time + S + V(QKĐ) = + to V0 = + for sb + to V0.',
  },
  {
    code: 'HTTD',
    nameVi: 'Hiện tại tiếp diễn (Present Continuous)',
    formula: 'S + am/is/are + V-ing',
    signals:
      'now, right now, at present, at the moment, currently; Look!, Listen!, Keep silent!; It’s 10 o’clock; địa điểm cụ thể (The children are in the yard); always/constantly/forever (phàn nàn); getting/becoming + adj; but today/this week; tonight/tomorrow (99%).',
    usages:
      'Đang xảy ra; phàn nàn; dần dần trở nên; thói quen thay đổi đột ngột; hành động tạm thời; kế hoạch chắc chắn 99% ở tương lai; cách cư xử nhất thời (He is being so selfish).',
    note: 'Độ chắc chắn tương lai: HTTD (99%) > Tương lai gần (75%) > Tương lai đơn (50%). Quy tắc -ing: bỏ e (trừ ee/oe/ye/singe); ie → ying; ic → cking; 1 âm tiết p-n-p gấp đôi (trừ w,x,y); 2 âm tiết nhấn âm 2 mới gấp đôi (prefer → preferring; listen → listening).',
  },
  {
    code: 'QKTD',
    nameVi: 'Quá khứ tiếp diễn (Past Continuous)',
    formula: 'S + was/were + V-ing',
    signals:
      'at 9pm yesterday, at this/that time last year, at midnight, between 9am and 10am yesterday, the whole of yesterday, all day yesterday; as/when/while.',
    usages:
      'Đang xảy ra tại thời điểm xác định trong QK; 2 hành động song song (QKTD, QKTD); 1 hành động DÀI đang xảy ra (QKTD) thì 1 hành động NGẮN chen vào (QKĐ suddenly); phàn nàn trong QK.',
    note: 'When + S + V = On/Upon + V-ing/N.',
  },
  {
    code: 'HTHT',
    nameVi: 'Hiện tại hoàn thành (Present Perfect)',
    formula: 'S + have/has + V3/ed (PP)',
    signals:
      'ever, never (...before), already, just, (not)...yet, recently = lately, several; FOR + khoảng thời gian; SINCE + mốc thời gian / S+V(QKĐ); How long/How many times?; so far = up to now = until now = to date; Over/In/During/For + the last/past 10 years; so sánh nhất; số lần; all my life; It/This is the first/second time + S + have/has + PP.',
    usages:
      'Hành động vừa mới xảy ra (just); xảy ra trong QK kéo dài đến hiện tại; không rõ thời gian; nhấn mạnh KẾT QUẢ / số lượng / số lần; đưa tin tức vừa xảy ra.',
    note: 'He has been to Paris (đã đến và đã về) ≠ He has gone to Paris (đang ở đó hoặc đang trên đường tới). John has yet to learn = John hasn’t learnt yet.',
  },
  {
    code: 'HTHTTD',
    nameVi: 'Hiện tại hoàn thành tiếp diễn (KHÔNG có bị động)',
    formula: 'S + have/has + been + V-ing',
    signals:
      'all..., whole..., during..., for...now, still, almost every day this week; thường đi với: cry, drive, keep, learn, lie, live, play, rain, run, sit, snow, sleep, speak, stand, stay, study, walk, wait, work.',
    usages:
      'Nhấn mạnh QUÁ TRÌNH / khoảng thời gian liên tục (How long...); hành động chưa kết thúc; tình huống tạm thời.',
    note: 'KHÔNG dùng với Stative verbs, yet, số lần (twice, 3 times), số lượng.',
  },
  {
    code: 'QKHT',
    nameVi: 'Quá khứ hoàn thành (Past Perfect)',
    formula: 'S + had + V3/ed (PP)',
    signals:
      'after QKHT, QKĐ; before / by the time + QKĐ, QKHT; by the age of 20, prior to that time; If 3; Wish 3; It was not until... that...; No sooner + had + S + PP + than + QKĐ; Hardly/Scarcely/Barely + had + S + PP + when + QKĐ; It was the first time...; would rather + S + V(QKHT).',
    usages: '2 hành động trong quá khứ: hành động xảy ra TRƯỚC chia QKHT, hành động xảy ra SAU chia QKĐ.',
  },
  {
    code: 'TLĐ / TLG',
    nameVi: 'Tương lai đơn (50%) & Tương lai gần (75%)',
    formula: 'TLĐ: S + will/shall + V0 | TLG: S + am/is/are + going to + V0',
    signals:
      'TLĐ: tomorrow, soon, in + khoảng thời gian (in 4 months), I think/hope/believe/promise/expect, perhaps, probably, If 1. TLG: think hard, as planned, dấu hiệu thời tiết (dark clouds).',
    usages:
      'TLĐ: quyết định tức thì, lời hứa/mời/đề nghị, dự đoán cá nhân (50%). TLG: dự định đã lên kế hoạch (= plan to / intend to), dự đoán có căn cứ (75%).',
    note: 'TLG KHÔNG đi với "go, come" → dùng HTTD (They are coming back next month; She is going to the movie tonight).',
  },
  {
    code: 'TLTD / TLHT',
    nameVi: 'Tương lai tiếp diễn & Tương lai hoàn thành',
    formula: 'TLTD: S + will be + V-ing | TLHT: S + will have + PP',
    signals:
      'TLTD: at 9pm tomorrow, at this time next year, all day tomorrow. TLHT: by the time + HTĐ, by this time next week, by then, by the end of this year, by tomorrow morning.',
    usages:
      'TLTD: đang diễn ra tại thời điểm xác định ở TL; hỏi lịch sự về dự định (Will you be seeing Anna?). TLHT: hoàn tất TRƯỚC 1 mốc/hành động khác ở tương lai.',
  },
  {
    code: 'TL trong QK & Sắp sửa',
    nameVi: 'Tương lai trong quá khứ & Cấu trúc "Sắp sửa"',
    formula: 'S + would / was(were) going to / was(were) to / was(were) supposed to + V0',
    signals:
      'be about to + V0 = be ready to = be due to = be ON the point OF + V-ing = be ON the verge/brink OF + V-ing.',
    usages: 'Dự định trong quá khứ (nhưng thường không xảy ra) hoặc hành động sắp sửa diễn ra ngay lập tức.',
  },
];

export interface QkdHthtTransform {
  id: string;
  label: string;
  pattern: string;
  example: string;
}

export const QKD_HTHT_TRANSFORMS: QkdHthtTransform[] = [
  {
    id: 't-once',
    label: 'Note A — Once + HTHT',
    pattern: 'S + will + V and then S + will = Once + S + have/has + PP, S + will + V',
    example: 'Once my daughter has reached the age of 18, she will be able to drive.',
  },
  {
    id: 't-howlong',
    label: 'Note B — How long ⇔ When',
    pattern: 'When did you (first) buy...? = How long have you bought...? = How long is it since you bought...?',
    example: 'When did you last meet him? = How long haven’t you met him?',
  },
  {
    id: 't-started',
    label: 'Note E — started / began (Khẳng định)',
    pattern: 'S + started/began + V-ing/to V + time + ago ⇔ S + have/has + PP (hoặc been V-ing) + since/for + time (nhớ bỏ started/began)',
    example: 'Tom began playing the piano 4 years ago → Tom has played/been playing the piano for 4 years. (when/in → since; ago → for; last → since last)',
  },
  {
    id: 't-last',
    label: 'Note F — The last time / last / It is...since (Phủ định)',
    pattern: 'It is + time + since + S + (last) V2 = S + last + V2 + time ago = The last time + S + V2 + was + time ago ⇔ S + haven’t/hasn’t + PP + since/for + time',
    example: 'It’s 5 years since I (last) saw her = I last saw her 5 years ago = The last time I saw her was 5 years ago = I haven’t seen her for 5 years.',
  },
  {
    id: 't-first',
    label: 'Note G — Lần đầu tiên / So sánh nhất / Đảo ngữ Never',
    pattern: 'This/It is the first time + S + have/has + PP (bỏ not/never/before) ⇔ S + have/has + never + PP + ... before ⇔ Never + have/has + S + PP + ... before ⇔ This is the + so sánh nhất + S + have/has ever PP',
    example: 'This is the most interesting movie I have ever seen = I have never seen such an interesting movie before = Never have I seen such an interesting movie before.',
  },
  {
    id: 't-takes',
    label: 'Takes / Took ⇔ Spend / Spent',
    pattern: 'It takes/took + O + time + to V0 ⇔ S + spend/spent + time/money + (in) V-ing / on sth · waste + V-ing = It’s a waste of time/money + V-ing',
    example: 'It took my mother 10 minutes to take me to school ⇔ My mother spent 10 minutes taking me to school.',
  },
];

export interface TenseTrickRule {
  num: number;
  title: string;
  ruleVi: string;
  examples: string[];
}

export const SEVEN_TENSE_TRICKS: TenseTrickRule[] = [
  {
    num: 1,
    title: 'Động từ trạng thái (Stative Verbs) KHÔNG chia thì tiếp diễn',
    ruleVi:
      '7 nhóm: (a) Giác quan (hear, see [thấy ≠ gặp], smell [có mùi ≠ ngửi], taste [có vị ≠ nếm], feel, look [trông có vẻ ≠ look at]), (b) Tình cảm (love, hate, like, want, wish, prefer, need, mind...), (c) Sở hữu/Trạng thái (have [có ≠ ăn/tắm], own, owe, belong to, consist of, contain, include, cost), (d) Nhận thức (agree, deny, understand, remember, forget, know, realize), (e) Ý kiến (think [cho là ≠ suy nghĩ], believe, doubt, suppose), (f) Diện mạo (be, appear, seem, resemble, weigh [nặng ≠ cân]), (g) Mối quan hệ (depend on, exist, fit, matter, suit, involve).',
    examples: [
      'This soup tastes delicious. (KHÔNG dùng is tasting) vs She is tasting the soup. (đang nếm)',
      'I think he is right. (cho là) vs I am thinking about my future. (đang suy nghĩ)',
    ],
  },
  {
    num: 2,
    title: 'Sau UNLESS và từ chỉ thời gian ("khi") → KHÔNG chia TLĐ, TLG, HTTD',
    ruleVi:
      'Sau unless, by the time, before, after, when, while, until/till, as soon as, once, the moment, in case, now that, as long as, provided that, the first/last time → chỉ chia HTĐ, HTHT hoặc QKĐ (tuyệt đối KHÔNG dùng will / be going to).',
    examples: ['I will call you as soon as I arrive / have arrived. (KHÔNG: will arrive)'],
  },
  {
    num: 3,
    title: 'Không được cách thì quá xa (Phối hợp thì)',
    ruleVi: 'Mệnh đề chính ở Quá khứ thường đi với Quá khứ (QKĐ/QKTD/QKHT/would); Hiện tại đi với Hiện tại/Tương lai.',
    examples: ['He said that he had finished the report. (KHÔNG: has finished)'],
  },
  {
    num: 4,
    title: 'Không có 2 "WILL" trong cùng 1 câu (mệnh đề phụ thời gian/điều kiện)',
    ruleVi: 'Nếu mệnh đề chính đã có will, mệnh đề phụ sau if/when/until/as soon as chia Hiện tại đơn.',
    examples: ['When he comes, we will start. (KHÔNG: When he will come, we will start)'],
  },
  {
    num: 5,
    title: 'Tân ngữ câu 1 KHÔNG thể tự làm chủ ngữ câu 2',
    ruleVi: 'Phải tách câu hoặc dùng liên từ / đại từ quan hệ.',
    examples: ['SAI: I love Lan is beautiful → ĐÚNG: I love Lan who/that is beautiful.'],
  },
  {
    num: 6,
    title: 'Hai câu đơn KHÔNG được nối nhau chỉ bằng dấu phẩy (Comma Splice)',
    ruleVi: 'Phải có liên từ (and, but, so, although...) hoặc mệnh đề quan hệ / rút gọn phân từ.',
    examples: ['SAI: The girl is beautiful, she doesn’t study hard → ĐÚNG: The girl is beautiful, but she doesn’t study hard.'],
  },
  {
    num: 7,
    title: 'Không có 2 phủ định trong cùng 1 câu (+ 3 ngoại lệ nâng cao)',
    ruleVi:
      'Các từ mang nghĩa phủ định: not, never, no, none, nor, nothing, nobody, neither, too...to, little, hardly/scarcely/barely/rarely/seldom (KHÔNG viết "hardly never"). Ngoại lệ: (7a) NOT + tính từ phủ định = khẳng định (not impossible); (7b) Phủ định + much less/still less (huống hồ gì); (7c) Phủ định lịch sự sau I shouldn’t be surprised / I wonder whether.',
    examples: [
      'These students don’t like reading novels, much less textbooks.',
      'It’s not impossible that he will succeed. (= Anh ấy có thể thành công)',
    ],
  },
];

export interface VerbAtStartRow {
  pattern: string;
  meaningVi: string;
  clueVi: string;
  example: string;
}

export const VERBS_AT_START_6: VerbAtStartRow[] = [
  {
    pattern: '1) V-ing / To V0 (= What with V-ing)',
    meaningVi: 'Làm Chủ ngữ số ÍT',
    clueVi: 'Sau cụm từ luôn có động từ chính chia thì số ít (is/seems...)',
    example: 'Reading many books is a good habit. / To study English seems difficult.',
  },
  {
    pattern: '2) To V0 ..., S + V',
    meaningVi: 'Chỉ mục đích ("Để...")',
    clueVi: 'Lược bỏ cùng chủ ngữ, có dấu phẩy ở giữa câu',
    example: 'To pass the exam, he worked very hard.',
  },
  {
    pattern: '3) V-ing / Having + PP ..., S + V',
    meaningVi: 'Rút gọn mang nghĩa CHỦ ĐỘNG (Having PP nhấn mạnh xảy ra trước)',
    clueVi: 'Cùng chủ ngữ ở 2 vế, có dấu phẩy (Judging from..., Knowing that...)',
    example: 'Having finished his task, Nam went to bed. (Khác chủ ngữ không rút gọn)',
  },
  {
    pattern: '4) PP (V3/ed) / Being PP / Having been PP ..., S + V',
    meaningVi: 'Rút gọn mang nghĩa BỊ ĐỘNG',
    clueVi: 'Cùng chủ ngữ ở 2 vế, có dấu phẩy ở giữa câu',
    example: 'Built in 1900, the house is now still in good condition.',
  },
  {
    pattern: '5) V0 ... (!)',
    meaningVi: 'Câu mệnh lệnh, chỉ đường',
    clueVi: 'Phía sau không có động từ chia thì; thường có dấu chấm than',
    example: 'Raise your hands! / Go straight and turn right.',
  },
  {
    pattern: '6) V0 ... or + S + will + V0',
    meaningVi: 'Câu mệnh lệnh điều kiện ("...nếu không thì...")',
    clueVi: 'Giữa câu có từ "or"',
    example: 'Study hard or you will fail the exam. / Hurry up or we will be late!',
  },
];

export interface SpecialPassiveCase {
  roman: string;
  title: string;
  active: string;
  passive: string;
  example: string;
  note?: string;
}

export const PASSIVE_SPECIAL_11: SpecialPassiveCase[] = [
  {
    roman: 'I',
    title: 'Nội động từ (Intransitive Verbs) — KHÔNG chia bị động',
    active: 'S + V (nội động từ)',
    passive: 'KHÔNG CÓ BỊ ĐỘNG',
    example: 'The accident happened last night. (KHÔNG: was happened) · Prices have risen sharply.',
    note: 'Nhóm hay bẫy TOEIC/THPT: appear, arrive, become, belong to, break out, come, consist of, die, disappear, exist, fall, happen, lack, lie, live, occur, remain, rise, seem, sit, sleep, stand, stay, suit, take place, wait, work.',
  },
  {
    roman: 'II',
    title: 'Thể truyền khiến (Causative) & "be made TO V"',
    active: 'have + Người + V0 | get/force + Người + to V | make + Người + V0 | help + Người + (to) V',
    passive: 'have/get + Vật + PP | be made TO V0 | be forced TO V0 | be helped TO V0',
    example: 'He will have his car repaired. · They make her study hard → She is made to study hard.',
  },
  {
    roman: 'III',
    title: 'Động từ giác quan (see, watch, hear, notice, observe, feel...)',
    active: 'S + V(giác quan) + O + V-ing (1 phần) | + V0 (toàn bộ)',
    passive: 'S + be + V3(giác quan) + V-ing | + TO V0',
    example: 'He watched them playing football → They were watched playing football. · I heard her cry → She was heard to cry.',
  },
  {
    roman: 'IV',
    title: 'Động từ có 2 tân ngữ (S + V + sb + sth)',
    active: 'give/send/show/tell/offer/lend/teach + sb + sth | buy/make/cook/get/find/build/order + sb + sth',
    passive: 'Nhóm 1: sth + be PP + TO sb | Nhóm 2: sth + be PP + FOR sb',
    example: 'This book will be given TO me by John. · A rose was bought FOR her by him.',
  },
  {
    roman: 'V',
    title: 'Bị động tường thuật (SA + VA + that + SB + VB)',
    active: 'People say/think/believe/report/expect/estimate/claim/rumour + that + SB + VB',
    passive: 'It + be + VA3 + that + SB + VB · HOẶC SB + be + VA3 + to V0 (cùng thì) / to have PP (VB xảy ra trước VA)',
    example: 'People think that he drove fast → It is thought that he drove fast = He is thought to have driven fast.',
  },
  {
    roman: 'VI',
    title: 'Câu mệnh lệnh & Câu cho phép (Imperative)',
    active: '(+) V + O · (-) Don’t + V + O · Cấm: Don’t touch... · S + let + O + V0 · Don’t let sb + V + you',
    passive: 'Let + O + be + PP · Let + O + NOT + be + PP · S + mustn’t be PP · S + be allowed to V0 · Don’t let yourself be PP',
    example: 'Put your pen down → Let your pen be put down. · Don’t let the others see you → Don’t let yourself be seen.',
  },
  {
    roman: 'VII',
    title: 'Tính từ, "impossible" & "covered/crowded/filled WITH"',
    active: 'It is adj + to V + sth · It is impossible to V + sth · Clouds cover the sky',
    passive: 'It is adj + for sth + to be PP · Sth can’t be PP · be covered WITH / crowded WITH / filled WITH (KHÔNG dùng by)',
    example: 'It is important for this exercise to be finished. · The sky is covered WITH clouds.',
  },
  {
    roman: 'VIII–XI',
    title: 'Tag Question, WHO, Bổn phận & Động từ đề nghị (advise/suggest...)',
    active: 'Who wrote this novel? · It is your duty to V · He advised me to accept this job',
    passive: 'By whom was this novel written? · You are supposed to V · He advised me this job should be accepted (= I was advised to accept...)',
    example: 'He does it, doesn’t he? → It is done by him, isn’t it? · It’s your duty to lock the doors → You are supposed to lock the doors.',
    note: 'Thứ tự câu bị động: Địa điểm → by + tác nhân → Thời gian. Nếu chủ ngữ là Nobody/No one → thêm "not" vào câu bị động. QKHTTD & TLHTTD không có bị động.',
  },
];

export const PASSIVE_SVV_PATTERNS = [
  { caseLabel: 'TH1: Modal (can, could, will, would...)', active: 'S + V + V0 / have PP', passive: 'S + V + be PP / have been PP' },
  { caseLabel: 'TH2: Gerund (avoid, enjoy, suggest...)', active: 'S + V + V-ing / having PP', passive: 'S + V + being PP / having been PP' },
  { caseLabel: 'TH3: To-V (the first/last/only, so sánh nhất)', active: 'S + V + to V0 / to have PP', passive: 'S + V + to be PP / to have been PP' },
];

// ---- REPORTED SPEECH ----
export interface ReportingVerbItem {
  id: number;
  verb: string;
  meaningVi: string;
  group: 'sb-prep-ving' | 'prep-ving' | 'to-v';
  note?: string;
}

export const REPORTED_SPEECH_BASIC_4 = [
  {
    type: 'Dạng 1: Statement (Câu trần thuật)',
    formula: 'A said (that) + S + V | A said to B (that) + S + V | A told B (that) + S + V (KHÔNG: said B / told to B)',
    steps: 'B1: Chọn said/told theo có hay không người nghe → B2: Đổi ngôi hàng dọc + Lùi thì + Đổi trạng từ.',
    example: '“I am doing my homework,” said Peter → Peter told me that he was doing his homework.',
  },
  {
    type: 'Dạng 2: Yes/No Question',
    formula: 'A asked B / wanted to know / wondered + if / whether + S + V (trần thuật, bỏ ?)',
    steps: 'Không có Do/Does/Did: giữ trợ động từ/be đặt sau S + lùi thì. Có Do/Does/Did: BỎ luôn Do/Does/Did, lấy động từ chính lùi thì.',
    example: '“Do you drink black coffee?” → He asked me if I drank black coffee.',
  },
  {
    type: 'Dạng 3: Wh-Question',
    formula: 'A asked B / wanted to know + Wh-word + S + V (trần thuật, bỏ ?)',
    steps: 'Lặp lại từ hỏi Wh → Chủ ngữ (đổi ngôi) → Động từ (bỏ Do/Does/Did nếu có) + lùi thì.',
    example: '“Where do you live?” → The interviewer asked me where I lived.',
  },
  {
    type: 'Dạng 4: Imperative (Câu mệnh lệnh / Yêu cầu)',
    formula: 'A asked / told B + to / not to + V0',
    steps: 'Dấu hiệu: V0 / Don’t / Please / Can you? / Could you? / Would you mind + V-ing? → Bỏ "please", đổi ngôi.',
    example: '“Could you pass me the box?” → He told me to pass him the box.',
  },
];

export const REPORTED_WORD_CHANGES: Array<{ direct: string; reported: string }> = [
  { direct: 'today / tonight', reported: 'that day / that night' },
  { direct: 'this / these', reported: 'that / those' },
  { direct: 'here / over here', reported: 'there / over there' },
  { direct: 'now / at the moment', reported: 'then / at that moment' },
  { direct: 'ago', reported: 'before / earlier' },
  { direct: 'tomorrow', reported: 'the next day / the following day / the day after' },
  { direct: 'yesterday', reported: 'the previous day / the day before' },
  { direct: 'last + N / next + N', reported: 'the previous N / the N before · the following N / the N after' },
  { direct: 'the day after tomorrow', reported: 'in two days’ time / two days after' },
  { direct: 'the day before yesterday', reported: 'two days before' },
  { direct: 'will / shall / may / can', reported: 'would / should / might / could' },
  { direct: 'must / have to · needn’t', reported: 'had to · didn’t have to' },
  { direct: 'don’t/doesn’t → didn’t + V0', reported: 'didn’t → hadn’t + PP' },
  { direct: 'If 1 (HTĐ, will)', reported: 'If 2 (QKĐ, would) · (If 2 & If 3 KHÔNG lùi)' },
];

export const REPORTED_NO_BACKSHIFT_9: string[] = [
  'A. Động từ tường thuật trước ngoặc kép ở thì Hiện tại / Tương lai (says, has said, will say).',
  '1. Câu điều kiện loại 2 (If 2) và loại 3 (If 3).',
  '2. Câu ước Wish / If only + S + QKĐ / QKHT.',
  '3. Cấu trúc as if, as though, would rather, would sooner.',
  '4. Các động từ khiếm khuyết: would, could, should, might, had to, had better, ought to, used to.',
  '5. Cấu trúc It’s (high/about) time + S + V(QKĐ).',
  '6. Must chỉ lời khuyên (You must read it → I must read it).',
  '7. Sự thật hiển nhiên, chân lý (The sun is hot).',
  '8. Thói quen ở hiện tại và 9. Sự kiện đi kèm mốc thời gian quá khứ cụ thể (“I was born in 1994” → was born in 1994).',
];

export const REPORTED_EXCLAMATIONS_11: Array<{ direct: string; reported: string }> = [
  { direct: '“What a lovely dress!”', reported: 'He exclaimed that it was a lovely dress.' },
  { direct: '“How beautiful she is!”', reported: 'He exclaimed that she was beautiful.' },
  { direct: '“Thank you!” / “Welcome!”', reported: 'He thanked me. / He welcomed me.' },
  { direct: '“Good morning!”', reported: 'He greeted me.' },
  { direct: '“Happy Christmas!” / “Congratulations!”', reported: 'He wished me a happy Christmas. / He congratulated me.' },
  { direct: '“Liar!” / “Damn!” / “Good!”', reported: 'He called me a liar. / He swore. / He gave an exclamation with pleasure.' },
];

export const REPORTING_VERBS_83: ReportingVerbItem[] = [
  // Group 1: + sb + PREPOSITION + V-ing (1-23)
  { id: 1, verb: 'absolve sb FROM / OF', meaningVi: 'bỏ qua, xóa tội', group: 'sb-prep-ving' },
  { id: 2, verb: 'accuse sb OF', meaningVi: 'buộc tội ai', group: 'sb-prep-ving' },
  { id: 3, verb: 'blame sb FOR sth (= blame sth ON sb)', meaningVi: 'đổ lỗi', group: 'sb-prep-ving' },
  { id: 4, verb: 'compliment sb ON', meaningVi: 'khen ngợi ai', group: 'sb-prep-ving' },
  { id: 5, verb: 'congratulate sb ON', meaningVi: 'chúc mừng ai', group: 'sb-prep-ving' },
  { id: 6, verb: 'criticize sb FOR (= charge sb WITH)', meaningVi: 'phê phán, chỉ trích', group: 'sb-prep-ving' },
  { id: 7, verb: 'discourage sb FROM', meaningVi: 'làm nản lòng, can ngăn', group: 'sb-prep-ving' },
  { id: 8, verb: 'excuse sb FOR (= forgive sb FOR)', meaningVi: 'thứ lỗi, tha thứ', group: 'sb-prep-ving' },
  { id: 9, verb: 'excuse sb FROM', meaningVi: 'miễn cho ai', group: 'sb-prep-ving' },
  { id: 10, verb: 'inform sb ABOUT', meaningVi: 'thông báo cho ai về', group: 'sb-prep-ving' },
  { id: 11, verb: 'praise sb FOR', meaningVi: 'tán dương, ca tụng', group: 'sb-prep-ving' },
  { id: 12, verb: 'prevent / deter / stop sb FROM', meaningVi: 'ngăn chặn, ngăn cản', group: 'sb-prep-ving' },
  { id: 13, verb: 'prohibit sb FROM', meaningVi: 'cấm đoán, ngăn cản', group: 'sb-prep-ving' },
  { id: 14, verb: 'punish sb FOR', meaningVi: 'phạt ai vì', group: 'sb-prep-ving' },
  { id: 15, verb: 'reproach / scold sb FOR', meaningVi: 'trách móc, la rầy', group: 'sb-prep-ving' },
  { id: 17, verb: 'suspect sb OF', meaningVi: 'nghi ngờ ai', group: 'sb-prep-ving' },
  { id: 18, verb: 'thank sb FOR', meaningVi: 'cảm ơn ai vì', group: 'sb-prep-ving' },
  { id: 19, verb: 'warn sb ABOUT', meaningVi: 'cảnh báo về điều gì', group: 'sb-prep-ving' },
  { id: 20, verb: 'warn sb AGAINST (= warn sb NOT TO V)', meaningVi: 'cảnh báo KHÔNG làm gì', group: 'sb-prep-ving' },
  { id: 21, verb: 'apologize (TO sb) FOR', meaningVi: 'xin lỗi ai vì', group: 'sb-prep-ving' },
  { id: 22, verb: 'complain (TO sb) ABOUT', meaningVi: 'phàn nàn về', group: 'sb-prep-ving' },
  { id: 23, verb: 'grumble (TO sb) ABOUT', meaningVi: 'cằn nhằn, càu nhàu', group: 'sb-prep-ving' },
  // Group 2: + (PREPOSITION) + V-ing (24-41)
  { id: 24, verb: 'approve OF + V-ing', meaningVi: 'ủng hộ', group: 'prep-ving' },
  { id: 25, verb: 'boast ABOUT + V-ing', meaningVi: 'khoe khoang', group: 'prep-ving' },
  { id: 26, verb: 'confess TO + V-ing', meaningVi: 'thừa nhận, thú nhận', group: 'prep-ving' },
  { id: 27, verb: 'dream OF / ABOUT + V-ing', meaningVi: 'mơ ước', group: 'prep-ving' },
  { id: 28, verb: 'insist ON + V-ing (= insist THAT + S + V0 = persist IN)', meaningVi: 'khăng khăng, nhất quyết', group: 'prep-ving' },
  { id: 29, verb: 'plead WITH sb TO V0', meaningVi: 'cầu xin, nài xin', group: 'prep-ving' },
  { id: 30, verb: 'think OF + V-ing', meaningVi: 'nghĩ ngợi, suy nghĩ', group: 'prep-ving' },
  { id: 31, verb: 'tell sb ABOUT + V-ing', meaningVi: 'nói về', group: 'prep-ving' },
  { id: 32, verb: 'admit (TO) + V-ing', meaningVi: 'thừa nhận', group: 'prep-ving' },
  { id: 33, verb: 'allow / permit + V-ing', meaningVi: 'cho phép (khi không có sb)', group: 'prep-ving' },
  { id: 35, verb: 'deny + V-ing', meaningVi: 'chối bỏ (bỏ not trong câu gốc)', group: 'prep-ving' },
  { id: 36, verb: 'look forward TO + V-ing', meaningVi: 'mong chờ, mong ngóng', group: 'prep-ving' },
  { id: 37, verb: 'object TO + V-ing', meaningVi: 'phản đối', group: 'prep-ving' },
  { id: 38, verb: 'propose + V-ing', meaningVi: 'đề nghị', group: 'prep-ving' },
  { id: 39, verb: 'recommend / advise + V-ing', meaningVi: 'đề xuất, khuyên nhủ (không có sb)', group: 'prep-ving' },
  { id: 40, verb: 'regret + V-ing', meaningVi: 'ân hận, hối hận (đã làm)', group: 'prep-ving' },
  { id: 41, verb: 'suggest + V-ing (= suggest THAT + S + V0)', meaningVi: 'đề xuất, đề nghị', group: 'prep-ving' },
  // Group 3: (sb) + TO V0 (42-83)
  { id: 42, verb: 'advise / recommend sb + TO V', meaningVi: 'khuyên, đề xuất ai', group: 'to-v' },
  { id: 43, verb: 'allow / permit sb + TO V', meaningVi: 'cho phép ai', group: 'to-v' },
  { id: 44, verb: 'ask / call ON / request sb + TO V', meaningVi: 'yêu cầu, đòi hỏi ai', group: 'to-v' },
  { id: 45, verb: 'beg / implore sb + TO V', meaningVi: 'nài nỉ ai', group: 'to-v' },
  { id: 46, verb: 'challenge sb + TO V', meaningVi: 'thử thách ai', group: 'to-v' },
  { id: 47, verb: 'command / order sb + TO V', meaningVi: 'ra lệnh cho ai', group: 'to-v' },
  { id: 48, verb: 'encourage sb + TO V', meaningVi: 'khuyến khích, động viên', group: 'to-v' },
  { id: 50, verb: 'forbid sb + TO V', meaningVi: 'cấm ai', group: 'to-v' },
  { id: 51, verb: 'force sb + TO V', meaningVi: 'ép buộc ai', group: 'to-v' },
  { id: 52, verb: 'instruct / invite sb + TO V', meaningVi: 'hướng dẫn / mời ai', group: 'to-v' },
  { id: 54, verb: 'persuade sb + TO V', meaningVi: 'thuyết phục ai', group: 'to-v' },
  { id: 55, verb: 'remind sb + TO V', meaningVi: 'nhắc nhở ai (bỏ "don’t forget")', group: 'to-v' },
  { id: 59, verb: 'urge / warn sb + TO V', meaningVi: 'thúc giục / cảnh báo ai', group: 'to-v' },
  { id: 62, verb: 'agree / claim / decide + TO V', meaningVi: 'đồng ý / tuyên bố / quyết định', group: 'to-v' },
  { id: 65, verb: 'demand / guarantee + TO V', meaningVi: 'đòi hỏi / đảm bảo', group: 'to-v' },
  { id: 67, verb: 'hope / long / wish + TO V', meaningVi: 'hi vọng / mong mỏi / ước mong', group: 'to-v' },
  { id: 69, verb: 'offer / promise / propose + TO V', meaningVi: 'đề nghị giúp / hứa / đề xuất', group: 'to-v' },
  { id: 72, verb: 'refuse + TO V', meaningVi: 'từ chối (bỏ not trong câu gốc)', group: 'to-v' },
  { id: 74, verb: 'threaten / volunteer + TO V', meaningVi: 'đe dọa / tình nguyện', group: 'to-v' },
  { id: 77, verb: 'want / expect / help / would like / would prefer + (sb) + TO V', meaningVi: 'muốn / mong chờ / giúp / thích hơn', group: 'to-v' },
];

// ---- COMPARISON MASTER ----
export interface ComparisonRuleCard {
  category: string;
  title: string;
  formula: string;
  example: string;
  trapVi?: string;
}

export const COMPARISON_MASTER_CARDS: ComparisonRuleCard[] = [
  {
    category: 'Ngoại lệ & Đuôi ngắn',
    title: 'Tính từ bất quy tắc & 2 âm tiết đuôi -er, -ow, -y, -te, -le',
    formula:
      'good/well → better → best | bad/ill/badly → worse → worst | little → less → least (≠ few/fewer/fewest) | far → farther (khoảng cách) / further (hơn nữa) | old → older / elder (người thân)',
    example: 'clever → cleverer · narrow → narrower · quiet → quieter · simple → simpler · common/cruel/pleasant/handsome/sincere (vừa ngắn vừa dài).',
  },
  {
    category: 'Giống nhau — Like vs As',
    title: 'Phân biệt LIKE (giống như) vs AS (với tư cách / mệnh đề)',
    formula: 'LIKE + N/Pronoun (so sánh tương đồng, KHÔNG phải thật) · AS + S+V / cụm giới từ / nghề nghiệp thực sự',
    example: 'He worked LIKE a slave (làm cực như nô lệ, không phải nô lệ) ≠ He worked AS a slave (thực sự là nô lệ). · Like your brother (không phải anh bạn) ≠ As your brother (với tư cách anh bạn).',
    trapVi: 'Alike chỉ đứng sau "to be" hoặc sau danh từ số nhiều (KHÔNG viết "Tom is alike Bill"). Các cụm AS hay thi: as far as I know, as soon as possible, as cool as a cucumber, as busy as a bee, regard/classify/serve/identify as.',
  },
  {
    category: 'So sánh bằng & Bội số',
    title: 'Bội số, No less...than & The same + N + as',
    formula:
      'half / twice / three times + as + adj/adv + as · NO LESS...THAN = AS...AS · as + adj + (a/an) + N + as · AS + adj + AS = The same + N + as',
    example: 'She’s twice as lively as her sister. · Tom is as efficient a worker as Jack. · heavy/light → weight; wide/narrow → width; deep/shallow → depth; long/short → length; big/small → size; old → age.',
  },
  {
    category: 'So sánh hơn — Bẫy thi',
    title: 'Bổ ngữ nhấn mạnh, "Of the two", Latin "TO" & Sở hữu song song',
    formula:
      'Nhấn mạnh: much, far, a lot, slightly, even (KHÔNG dùng very/too) · junior/senior/superior/inferior + TO · Of the two + N + THE + so sánh hơn · Phủ định + So sánh hơn = Tuyệt đối',
    example: 'Of the two books, this one is THE more interesting. · A hen’s egg is different from a pigeon’s. · I couldn’t agree with you less (= hoàn toàn đồng ý). · Homer was greater than all the OTHER Greek poets.',
    trapVi: 'So sánh 1 đối tượng với chính nó: dùng "more + ngắn + than" (He’s more lazy than stupid). Tính từ tuyệt đối không so sánh: unique, perfect, supreme, absolute, matchless, dead, circular.',
  },
  {
    category: 'So sánh kép',
    title: 'Càng ngày càng... & Càng..., càng...',
    formula: '1 câu đơn: ngắn-er and ngắn-er / more and more + dài · 2 câu ghép: The + [more+S+V / more+N / more+adj / ngắn-er / less+Nít / fewer+Nnhiều], the + ...',
    example: 'It gets darker and darker. · The harder you study, the better results you will get.',
  },
  {
    category: 'So sánh nhất — IN / OF & Bỏ THE',
    title: 'Giới từ IN vs OF và 3 trường hợp KHÔNG dùng "THE"',
    formula: 'IN + nơi chốn/nhóm (in the world, in class) · OF + thời gian/số nhiều/the lot · Bỏ THE khi: (1) cùng 1 đối tượng, (2) trạng từ, (3) có sở hữu',
    example: 'August is the wettest month OF the year. · The stars are brightest when there is no moon. · Tokyo is Japan’s largest city (KHÔNG: Japan’s the largest). · most + adj = very (That is most kind of you).',
  },
];

// ---- TAG QUESTIONS, CLEFT SENTENCES & USED TO ----
export interface TagQuestionRule {
  num: string;
  subjectOrPattern: string;
  tag: string;
  example: string;
}

export const TAG_QUESTION_RULES_19: TagQuestionRule[] = [
  { num: '1', subjectOrPattern: 'This / That / Something / Anything / Everything / Nothing / MĐ danh từ', tag: '... it?', example: 'What you have said is wrong, isn’t it?' },
  { num: '2', subjectOrPattern: 'These / Those / Someone / Everyone / Nobody / All of / None of / The rich / The Smiths', tag: '... they?', example: 'Everyone is ready, aren’t they?' },
  { num: '3–4', subjectOrPattern: 'One → one/you? · There → there?', tag: 'one / you / there?', example: 'There is a meeting today, isn’t there?' },
  { num: '5a–c', subjectOrPattern: 'Let’s (rủ rê) · Let us/me (xin phép) · Let me (đề nghị giúp)', tag: 'shall we? · will you? · may I?', example: 'Let’s go out, shall we? · Let me help you, may I?' },
  { num: '6–7', subjectOrPattern: 'Câu mệnh lệnh (Do.../Don’t...) · I am...', tag: 'will you? · aren’t I? (= am I not?)', example: 'Don’t be late, will you? · I am sick, aren’t I? (KHÔNG: amn’t I)' },
  { num: '8–9', subjectOrPattern: 'I/People think/believe/suppose + MĐ2 ≠ She thinks + MĐ2', tag: 'Chủ ngữ I → theo MĐ2 · Chủ ngữ khác → theo MĐ1', example: 'I think he will join, won’t he? ≠ She thinks he will join, doesn’t she?' },
  { num: '10–11', subjectOrPattern: 'I wish · used to · ought to · ’d rather · ’d better', tag: 'may I? · didn’t · oughtn’t/should · wouldn’t · hadn’t', example: 'I wish to study English, may I? · You’d better go, hadn’t you?' },
  { num: '12', subjectOrPattern: 'Câu cảm thán (What a...! / How...!)', tag: 'am/is/are + he/she/it?', example: 'What a beautiful dress, isn’t it?' },
  { num: '13a–e', subjectOrPattern: 'Must cấm đoán · Must cần thiết · Must dự đoán HT · Must have PP · Modal have PP', tag: 'must? · needn’t? · theo V sau must · haven’t/hasn’t? · modal+n’t?', example: 'They must study hard, needn’t they? · He must be smart, isn’t he? · You must have stolen it, haven’t you?' },
  { num: '14–15', subjectOrPattern: 'Từ phủ định (rarely, seldom, hardly, barely, little, never, no, neither...nor)', tag: 'ĐUÔI KHẲNG ĐỊNH', example: 'Neither you nor I am a doctor, are we? · He rarely smiles, does he?' },
  { num: '16–19', subjectOrPattern: 'need/dare (V thường) vs needn’t/daren’t · Cùng cực (ngạc nhiên/thách thức) · Tỉnh lược', tag: 'don’t? vs need? · Cùng dấu · Theo câu đầy đủ', example: 'You needn’t do that, need you? · Awful weather, isn’t it?' },
];

export const TAG_RESPONSE_GUIDE = [
  {
    mode: 'Đồng ý (Agreement — KHÔNG xét phần đuôi)',
    rule: 'Câu gốc Khẳng định → YES · Câu gốc Phủ định → NO (+ I hope/suppose/think so · I’m afraid so)',
    example: '“You are not going out today, are you?” — “No, I’m not.” (= Đúng, tôi không đi)',
  },
  {
    mode: 'Không đồng ý (Disagreement — KHÔNG xét phần đuôi)',
    rule: 'Câu gốc Khẳng định → NO · Câu gốc Phủ định → Oh, yes / YES (+ I don’t think so · I’m afraid not)',
    example: '“He never comes on time.” — “Oh, yes, he does.” (= Có chứ, anh ấy đến đúng giờ mà)',
  },
];

export const CLEFT_SENTENCE_PATTERNS = [
  { target: 'Nhấn mạnh Chủ ngữ', pattern: 'It is/was + S + that/who + V...', example: 'It was she that/who bought this present from the shop yesterday.' },
  { target: 'Nhấn mạnh Tân ngữ (Chủ động / Bị động)', pattern: 'It is/was + O + that + S + V / that + be + PP', example: 'It was this present that she bought... / It was this present that was bought from the shop.' },
  { target: 'Nhấn mạnh Trạng ngữ (Nơi chốn / Thời gian)', pattern: 'It is/was + Giới từ + N + that + S + V (hoặc Nơi chốn + where)', example: 'It was from the shop that she bought it. · It was the shop near my school WHERE I bought the book.' },
  { target: 'Câu hỏi & Đối lập', pattern: 'Is/Was it + ... + who/that...? · It was A, not B that...', example: 'Was it you who chose the furniture? · It was wine, not beer that I ordered.' },
];

export const USED_TO_4_FORMS = [
  {
    label: '1. Đã từng (thói quen QK, giờ bỏ)',
    formula: '(+) S + used to + V0 · (-) didn’t use to / used not to · (?) Did S use to...? · Passive: used to be PP',
    note: 'Tương đương: no longer, not...any more, gave up, once/often + V2. Lưu ý: "would" cũng chỉ thói quen QK nhưng KHÔNG dùng với động từ trạng thái (like, live, have).',
    example: 'He used to smoke. · I used to like tennis (KHÔNG dùng: I would like tennis).',
  },
  {
    label: '2. Đã quen với việc gì',
    formula: 'S + be used to + V-ing / sth (= be accustomed to) · Không quen: not be used to (= feel strange to)',
    note: 'Bị động: S + be used to + being + PP (hoặc be used to + sth).',
    example: 'I am used to getting up early (= I often get up early).',
  },
  {
    label: '3. Dần dần quen với việc gì',
    formula: 'S + get / grow / become used to + V-ing / sth (= become accustomed to)',
    note: 'Diễn tả quá trình thích nghi dần.',
    example: 'He got used to the noise here.',
  },
  {
    label: '4. Công dụng của vật (Bị động của "use")',
    formula: 'S(vật) + be used TO + V0 = S(vật) + be used FOR + V-ing',
    note: 'Đừng nhầm với "be used to + V-ing" (quen với — chủ ngữ là người)!',
    example: 'This pen is used to write = This pen is used for writing.',
  },
];

// ---- STRESS, PRONUNCIATION & SILENT SOUNDS ----
export interface StressRuleGroup {
  group: string;
  ruleVi: string;
  suffixes: string;
  examples: string;
  exceptions?: string;
}

export const STRESS_RULES_MASTER: StressRuleGroup[] = [
  {
    group: '1. Nhấn LIỀN TRƯỚC hậu tố',
    ruleVi: 'Trọng âm rơi ngay vào âm tiết đứng trước các đuôi sau:',
    suffixes: '-tion, -sion, -shion · -ity, -ety, -iar · -ic, -ics, -ical, -ience, -ient · -tial, -cial, -ual, -cian, -rian · -ative, -eous, -uous, -ious · -logy, -sophy, -graphy, -metry, -nomy · -how/-what/-where',
    examples: 'sug’gestion, uni’versity, eco’nomic, of’ficial, de’licious, psy’chology, pho’tography, ‘anywhere',
    exceptions: '‘television, question’naire, ‘politic, ‘lunatic, a’rithmetic, ‘catholic, ‘arabic, ‘rhetoric',
  },
  {
    group: '2. Nhấn NGAY tại hậu tố',
    ruleVi: 'Trọng âm rơi chính vào âm tiết chứa các đuôi sau:',
    suffixes: '-ee, -oo · -esque, -ese, -ence, -ere · -ette, -ever · -ain · -ade, -aire, -self · -ique · -mental',
    examples: 'volun’teer, bal’loon, Vietna’mese, ciga’rette, main’tain, lemo’nade, u’nique, funda’mental',
    exceptions: '‘coffee (1), com’mittee (2), ‘reindeer (1), ‘igloo (1), ‘decade (1), ‘etiquette (1), em’ployee (2), ‘mountain (1), ‘captain (1)',
  },
  {
    group: '3. Đuôi -ate, -ite, -ute, -ude, -fy & Tiền tố',
    ruleVi: 'Đuôi -ate (≥3 âm) & -ite/-ute/-ude/-fy → lùi 2 âm tính từ cuối. Từ -ate 2 âm → nhấn âm 1. Tiền tố (dis, un, im, in, ir, re, mis, extra) KHÔNG đổi trọng âm.',
    suffixes: '-ate, -ite, -ute, -ude, -fy · tiền tố dis-, un-, im-, re-...',
    examples: 'com’municate, im’mediately, ‘institute, ‘classify · ‘climate, ‘private · ap’pear → disap’pear',
    exceptions: 'in’filtrate (2), de’hydrate (2), ‘migrate (1), at’tribute (2), con’tribute (1,2), dis’tribute (1,2), cre’ate (2)',
  },
  {
    group: '4. Danh từ âm 1 – Động từ âm 2 & Từ ghép',
    ruleVi: 'Từ 2 âm tiết vừa N vừa V: Noun nhấn 1, Verb nhấn 2. Danh từ ghép → âm 1 (trừ từ trước là chất liệu: paper ‘bag). Tính từ ghép đuôi -ed → âm 2. Động từ ghép (giới từ + V) → âm 2.',
    suffixes: 'present, record, export, import, contrast, permit, suspect, transfer, transport',
    examples: '‘raincoat, ‘airport · ‘home-sick, bad-’tempered, well-’dressed · under’stand, over’come (≠ ‘underground, ‘understatement âm 1)',
  },
  {
    group: '5. Nhấn âm 3 & âm 4 hay thi',
    ruleVi: 'Các từ đa âm tiết xuất hiện dày đặc trong đề thi:',
    suffixes: 'Âm 3 & Âm 4',
    examples: 'Âm 3: anni’versary, corre’spond, docu’mentary, enter’tainment, maga’zine, manu’facture, recom’mend, repre’sent, per’sonnel, under’stand · Âm 4: character’istic, disadvan’tageous, enthusi’astic, humani’tarian, mathema’tician',
  },
];

export interface SilentSoundRow {
  letter: string;
  ruleVi: string;
  examples: string;
  exceptions?: string;
}

export const SILENT_SOUNDS_16: SilentSoundRow[] = [
  { letter: 'B', ruleVi: 'm + b · b + t → b câm', examples: 'crumb, numb, limb, lamb, thumb, climb, comb, bomb, tomb · doubt, debt, subtle', exceptions: 'lumber, tumbler' },
  { letter: 'C', ruleVi: 'scle → c câm', examples: 'muscle, sclerosis (cũng câm trong black, duck)' },
  { letter: 'D', ruleVi: 'd + g → d câm + từ đặc biệt', examples: 'handsome, handkerchief, Wednesday, grandmother, sandwich · pledge, dodge, grudge, hedge' },
  { letter: 'G / GH', ruleVi: 'g+n đầu/cuối, g+m → g câm · gh cuối từ / gh+t → gh câm', examples: 'gnaw, sign, design, resign, campaign, foreign, champagne, diaphragm · high, sigh, though, weigh, height, daughter, caught', exceptions: 'magnet, cognitive · doghouse, foghorn' },
  { letter: 'H', ruleVi: 'g+h, r+h, ex+h, w+h, h cuối từ → h câm', examples: 'ghost, rhythm, rhyme, exhaust, exhibit, heir, hour, honour, honest, what, when, white, vehicle' },
  { letter: 'K', ruleVi: 'k + n → k câm', examples: 'knee, kneel, knit, know, knife, knock, knob' },
  { letter: 'L', ruleVi: 'l + k, m, f, d (mẹo: "Kó Một Fòng Đơn") → l câm', examples: 'talk, walk, chalk, folk, yolk · calm, palm, almond, salmon · half, calf · could, would, should', exceptions: 'bulk, sulk, film, hold, sold' },
  { letter: 'M / N', ruleVi: 'm+n đầu từ (m câm) · m+n cuối từ (n câm)', examples: 'mnemonic (m câm) · autumn, condemn, hymn, column, solemn (n câm)' },
  { letter: 'P', ruleVi: 'p + n/s/t → p câm + vài từ vay mượn', examples: 'pneumonia, psychology, psalm, pseudonym, cupboard, receipt, corps, coup' },
  { letter: 'S / T', ruleVi: 's trong island/aisle · s+t+en / s+t+le → t câm', examples: 'corps, island, isle, aisle, viscount · fasten, hasten, listen, often, soften, Christmas, castle, whistle, wrestle' },
  { letter: 'U / W', ruleVi: 'g+u / u+nguyên âm → u câm · w+r → w câm', examples: 'guard, guarantee, guess, guest, guitar, dialogue, build, biscuit, circuit, suite · wrap, wreck, write, wrong, wrist, sword, two, whole, who, answer' },
];

export const PRONUNCIATION_TRAPS = [
  {
    topic: 'Phát âm đuôi -ed',
    rules: [
      '/t/: tận cùng k, s, x, ch, ph, c, p, gh, sh (surfed, ached, used [adj /juːst/], blessed/cursed [verb])',
      '/ɪd/: tận cùng t, d + 18 tính từ/trạng từ đặc biệt: aged, beloved, blessed (adj), crooked, cursed (adj), dogged, hatred, learned (adj), naked, ragged, rugged, sacred, wicked, wretched, allegedly, deservedly, markedly, supposedly',
      '/d/: các âm còn lại (advised, amused, closed, raised, realised, used [verb /juːzd/], weighed, hundred /ˈhʌndrəd/)',
    ],
  },
  {
    topic: 'Phát âm đuôi -s / -es',
    rules: [
      '/s/: tận cùng k, p, f, t, gh, th, ic (waltz /wɔːls/, cloths /klɒθs/, paths)',
      '/ɪz/: tận cùng ces, ges, ses, xes, ches, shes, zes (Rose’s, buzzes, recognizes, houses /ˈhaʊzɪz/)',
      '/z/: các âm còn lại (corps /kɔːz/, says /sez/, does /dʌz/, clothes, baths /bɑːðz/, mouths, youths)',
    ],
  },
  {
    topic: '4 cách phát âm "ch" & cặp âm hay bẫy',
    rules: [
      'CH → /tʃ/ (child) · /k/ (character, chemistry, mechanic, chaos, orchestra, scheme, scholar, technique, psychology, stomach, headache) · /ʃ/ (champagne, chef, machine, parachute, chauffeur, moustache) · /kw/ (choir)',
      '/ʊ/ (woman, wolf, wood, wool, should, would, book, foot, full, pull, push, put) vs /ʌ/ (flood, blood, one, come, done, does, tough, enough, young, cousin, trouble)',
      '/θ/ (cloth, bath, breath, both, teeth, strength, south) vs /ð/ (clothes, bathe, breathe, mouth, with, without, southern)',
    ],
  },
];
