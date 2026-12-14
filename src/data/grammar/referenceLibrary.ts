// ============================================================================
// Structured Reference Library extracted from uploaded Grammar PDFs (Batch 1)
// Sources:
// 1. Abbreviations, 88 Word Families, Enough/Too/So/Such, Although/Despite, Because/Because of
// 2. Verb + Preposition (10 groups)
// 3. Adjective + Preposition (9 groups) & Noun + Preposition (4 groups)
// 4. Conditionals, Inversion (8 types), Wish/If only
// 5. 133 Irregular Verbs (5 groups), 7 Confusing Verb Pairs, -ed Rules
// 6. Conjunctions & Modal Verbs (Present + Past)
// 7. 40 Question Formation Patterns
// ============================================================================

export interface AbbreviationEntry {
  symbol: string;
  meaningVi: string;
  examples: string;
}

export const GRAMMAR_ABBREVIATIONS: AbbreviationEntry[] = [
  { symbol: 'n / Nít / Nnhiều', meaningVi: 'Danh từ (số ít / số nhiều / không đếm được)', examples: 'Nít: book, news, Maths, advice, information, luggage | Nnhiều: books, men, children, police, people' },
  { symbol: 'v / Vinf / Vngmẫu', meaningVi: 'Động từ nguyên mẫu (cột 1, không chia s/es/ed/ing)', examples: 'go, work, study, approve' },
  { symbol: 'Ving / TO V', meaningVi: 'Danh động từ (V-ing) / Động từ nguyên mẫu có to', examples: 'working, studying / to work, to study' },
  { symbol: 'adj / a', meaningVi: 'Tính từ (chỉ tính chất sự vật, sự việc, con người)', examples: 'beautiful, convenient, reliable' },
  { symbol: 'adv', meaningVi: 'Trạng từ (bổ nghĩa cho động từ, tính từ, cả câu)', examples: 'carefully, promptly, unanimously' },
  { symbol: 'S / O', meaningVi: 'Chủ ngữ (đứng trước V) / Tân ngữ (đứng sau V)', examples: 'Tom (S) drives a car (O).' },
  { symbol: 'pre', meaningVi: 'Giới từ (theo sau bởi N / cụm N / V-ing)', examples: 'in, on, at, for, from, about, with, within, without' },
  { symbol: 'sb / so / sth / one’s', meaningVi: 'ai đó (somebody/someone) / cái gì đó (something) / của ai đó', examples: 'remind sb of sth; make up one’s mind' },
  { symbol: 'be', meaningVi: 'Động từ to be', examples: 'am, is, are, was, were, be, been' },
  { symbol: 'PP (Vcột 3)', meaningVi: 'Quá khứ phân từ (Past Participle)', examples: 'eat – ate – eaten; write – wrote – written' },
  { symbol: "’s", meaningVi: 'is / has (+ PP) / sở hữu cách (của)', examples: "She's beautiful (is) | She's just gone (has) | Lisa's bag (của)" },
  { symbol: "’d", meaningVi: 'would (+ Vinf) / had (+ PP)', examples: "I'd like an apple (would) | I'd done it before bed (had)" },
];

export interface WordFamilyEntry {
  no: number;
  noun: string;
  adj: string;
  verb: string;
  meaningVi: string;
}

export const WORD_FAMILIES_88: WordFamilyEntry[] = [
  { no: 1, noun: 'absence', adj: 'absent', verb: '—', meaningVi: 'vắng mặt' },
  { no: 2, noun: 'act / action / activity', adj: 'active', verb: 'act', meaningVi: 'hoạt động' },
  { no: 3, noun: 'amusement', adj: 'amusing / amused', verb: 'amuse', meaningVi: 'vui chơi, giải trí' },
  { no: 4, noun: 'anxiety', adj: 'anxious', verb: '—', meaningVi: 'lo lắng' },
  { no: 5, noun: 'anger', adj: 'angry', verb: 'anger', meaningVi: 'giận dữ' },
  { no: 6, noun: 'attraction', adj: 'attractive', verb: 'attract', meaningVi: 'hấp dẫn, thu hút' },
  { no: 7, noun: 'beauty', adj: 'beautiful', verb: 'beautify', meaningVi: 'vẻ đẹp, đẹp' },
  { no: 8, noun: 'behavior', adj: 'behavioral', verb: 'behave', meaningVi: 'cách cư xử, cư xử' },
  { no: 9, noun: 'business', adj: 'busy', verb: '—', meaningVi: 'bận rộn, kinh doanh' },
  { no: 10, noun: 'carefulness', adj: 'careful', verb: 'care', meaningVi: 'cẩn thận' },
  { no: 11, noun: 'carelessness', adj: 'careless', verb: '—', meaningVi: 'bất cẩn, ẩu' },
  { no: 12, noun: 'celebration', adj: 'celebrative', verb: 'celebrate', meaningVi: 'tổ chức, ăn mừng' },
  { no: 13, noun: 'center', adj: 'central', verb: 'center', meaningVi: 'trung tâm' },
  { no: 14, noun: 'collection', adj: 'collective', verb: 'collect', meaningVi: 'thu thập, sưu tầm' },
  { no: 15, noun: 'comfort', adj: 'comfortable', verb: 'comfort', meaningVi: 'tiện nghi, thoải mái' },
  { no: 16, noun: 'communication', adj: 'communicative', verb: 'communicate', meaningVi: 'giao tiếp, thông tin' },
  { no: 17, noun: 'convenience', adj: 'convenient', verb: '—', meaningVi: 'tiện lợi, thuận tiện' },
  { no: 18, noun: 'curiosity', adj: 'curious', verb: '—', meaningVi: 'tò mò' },
  { no: 19, noun: 'danger', adj: 'dangerous', verb: 'endanger', meaningVi: 'nguy hiểm' },
  { no: 20, noun: 'darkness', adj: 'dark', verb: 'darken', meaningVi: 'bóng tối, tối' },
  { no: 21, noun: 'deafness', adj: 'deaf', verb: 'deafen', meaningVi: 'bị điếc' },
  { no: 22, noun: 'death', adj: 'dead', verb: 'die', meaningVi: 'chết, cái chết' },
  { no: 23, noun: 'dependence', adj: 'dependent', verb: 'depend', meaningVi: 'phụ thuộc' },
  { no: 24, noun: 'depth', adj: 'deep', verb: 'deepen', meaningVi: 'độ sâu, sâu' },
  { no: 25, noun: 'difference', adj: 'different', verb: 'differ', meaningVi: 'khác nhau, khác biệt' },
  { no: 26, noun: 'difficulty', adj: 'difficult', verb: '—', meaningVi: 'khó khăn' },
  { no: 27, noun: 'disappointment', adj: 'disappointing / disappointed', verb: 'disappoint', meaningVi: 'thất vọng' },
  { no: 28, noun: 'economy', adj: 'economic / economical', verb: 'economize', meaningVi: 'kinh tế, tiết kiệm' },
  { no: 29, noun: 'electricity', adj: 'electrical / electric', verb: 'electrify', meaningVi: 'điện' },
  { no: 30, noun: 'excitement', adj: 'exciting / excited', verb: 'excite', meaningVi: 'hào hứng, phấn khích' },
  { no: 31, noun: 'explanation', adj: 'explanatory', verb: 'explain', meaningVi: 'giải thích' },
  { no: 32, noun: 'fascination', adj: 'fascinating', verb: 'fascinate', meaningVi: 'lôi cuốn, mê hoặc' },
  { no: 33, noun: 'fluency', adj: 'fluent', verb: '—', meaningVi: 'trôi chảy' },
  { no: 34, noun: 'friend / friendship', adj: 'friendly', verb: 'befriend', meaningVi: 'bạn bè, tình bạn, thân thiện' },
  { no: 35, noun: 'generosity', adj: 'generous', verb: '—', meaningVi: 'hào phóng, rộng rãi' },
  { no: 36, noun: 'good-heartedness', adj: 'good-hearted', verb: '—', meaningVi: 'tốt bụng' },
  { no: 37, noun: 'greenness', adj: 'green', verb: '—', meaningVi: 'màu xanh' },
  { no: 38, noun: 'happiness', adj: 'happy', verb: '—', meaningVi: 'niềm vui, hạnh phúc' },
  { no: 39, noun: 'harm', adj: 'harmful >< harmless', verb: 'harm', meaningVi: 'có hại >< vô hại' },
  { no: 40, noun: 'health', adj: 'healthy', verb: '—', meaningVi: 'sức khỏe, mạnh khỏe' },
  { no: 41, noun: 'height', adj: 'high', verb: 'heighten', meaningVi: 'chiều cao, cao' },
  { no: 42, noun: 'history', adj: 'historic / historical', verb: '—', meaningVi: 'lịch sử' },
  { no: 43, noun: 'honesty', adj: 'honest', verb: '—', meaningVi: 'chân thành, trung thực' },
  { no: 44, noun: 'hunger', adj: 'hungry', verb: '—', meaningVi: 'đói bụng' },
  { no: 45, noun: 'illness', adj: 'ill', verb: '—', meaningVi: 'ốm đau' },
  { no: 46, noun: 'importance', adj: 'important', verb: '—', meaningVi: 'quan trọng' },
  { no: 47, noun: 'information', adj: 'informative', verb: 'inform', meaningVi: 'thông tin, thông báo' },
  { no: 48, noun: 'innocence', adj: 'innocent', verb: '—', meaningVi: 'vô tội, ngây thơ' },
  { no: 49, noun: 'invention', adj: 'inventive', verb: 'invent', meaningVi: 'phát minh' },
  { no: 50, noun: 'kindness', adj: 'kind', verb: '—', meaningVi: 'tốt bụng' },
  { no: 51, noun: 'lateness', adj: 'late', verb: '—', meaningVi: 'trễ, muộn' },
  { no: 52, noun: 'laziness', adj: 'lazy', verb: '—', meaningVi: 'lười biếng' },
  { no: 53, noun: 'length', adj: 'long', verb: 'lengthen', meaningVi: 'chiều dài, dài' },
  { no: 54, noun: 'movement', adj: 'movable', verb: 'move', meaningVi: 'di chuyển' },
  { no: 55, noun: 'nation / nationality', adj: 'national', verb: 'nationalize', meaningVi: 'quốc gia, quốc tịch' },
  { no: 56, noun: 'nature', adj: 'natural', verb: 'naturalize', meaningVi: 'thiên nhiên, tự nhiên' },
  { no: 57, noun: 'nervousness', adj: 'nervous', verb: '—', meaningVi: 'lo lắng, hồi hộp' },
  { no: 58, noun: 'noise', adj: 'noisy', verb: '—', meaningVi: 'ồn ào' },
  { no: 59, noun: 'old age', adj: 'old', verb: '—', meaningVi: 'già, lớn tuổi' },
  { no: 60, noun: 'pleasure', adj: 'pleasant / pleased', verb: 'please', meaningVi: 'vui vẻ, hài lòng' },
  { no: 61, noun: 'pollution', adj: 'polluted', verb: 'pollute', meaningVi: 'ô nhiễm' },
  { no: 62, noun: 'possession', adj: 'possessive', verb: 'possess', meaningVi: 'sở hữu' },
  { no: 63, noun: 'poverty', adj: 'poor', verb: 'live in poverty', meaningVi: 'nghèo, sự nghèo đói' },
  { no: 64, noun: 'practice', adj: 'practical', verb: 'practise / practice', meaningVi: 'thực hành, thực tế' },
  { no: 65, noun: 'preparation', adj: 'preparatory', verb: 'prepare', meaningVi: 'chuẩn bị' },
  { no: 66, noun: 'prevention', adj: 'preventable', verb: 'prevent', meaningVi: 'ngăn ngừa, ngăn cấm' },
  { no: 67, noun: 'product / production', adj: 'productive', verb: 'produce', meaningVi: 'sản phẩm, sản xuất, năng suất' },
  { no: 68, noun: 'protection', adj: 'protective', verb: 'protect', meaningVi: 'bảo vệ' },
  { no: 69, noun: 'reason', adj: 'reasonable', verb: 'reason', meaningVi: 'lý do, hợp lý' },
  { no: 70, noun: 'refusal', adj: '—', verb: 'refuse', meaningVi: 'từ chối' },
  { no: 71, noun: 'richness', adj: 'rich', verb: 'enrich', meaningVi: 'sự giàu có' },
  { no: 72, noun: 'sadness', adj: 'sad', verb: 'sadden', meaningVi: 'buồn' },
  { no: 73, noun: 'science', adj: 'scientific', verb: '—', meaningVi: 'khoa học' },
  { no: 74, noun: 'shortage', adj: 'short', verb: 'shorten', meaningVi: 'ngắn, thiếu hụt' },
  { no: 75, noun: 'sickness', adj: 'sick', verb: '—', meaningVi: 'ốm đau' },
  { no: 76, noun: 'society', adj: 'social / sociable', verb: 'socialize', meaningVi: 'xã hội, hòa đồng' },
  { no: 77, noun: 'strength', adj: 'strong', verb: 'strengthen', meaningVi: 'sức mạnh, mạnh' },
  { no: 78, noun: 'success', adj: 'successful', verb: 'succeed', meaningVi: 'thành công' },
  { no: 79, noun: 'tiredness', adj: 'tired', verb: 'tire', meaningVi: 'mệt mỏi' },
  { no: 80, noun: 'the invention of', adj: 'inventive', verb: 'invent', meaningVi: 'sự phát minh ra' },
  { no: 81, noun: 'value', adj: 'valuable', verb: 'value', meaningVi: 'giá trị, quý giá' },
  { no: 82, noun: 'variety', adj: 'various', verb: 'vary', meaningVi: 'đa dạng' },
  { no: 83, noun: 'violence', adj: 'violent', verb: 'violate', meaningVi: 'bạo lực, vi phạm' },
  { no: 84, noun: 'warmth', adj: 'warm', verb: 'warm', meaningVi: 'ấm áp' },
  { no: 85, noun: 'weakness', adj: 'weak', verb: 'weaken', meaningVi: 'yếu đuối' },
  { no: 86, noun: 'width', adj: 'wide', verb: 'widen', meaningVi: 'chiều rộng, mở rộng' },
  { no: 87, noun: 'wisdom', adj: 'wise', verb: '—', meaningVi: 'thông thái, khôn ngoan' },
  { no: 88, noun: 'wonder', adj: 'wonderful', verb: 'wonder', meaningVi: 'kỳ diệu, tự hỏi' },
];

// ============================================================================
// 133 IRREGULAR VERBS (5 Groups from PDF 6)
// ============================================================================
export type IrregularGroupId = 'I' | 'II' | 'III' | 'IV' | 'V';

export interface IrregularVerbEntry {
  no: number;
  group: IrregularGroupId;
  v1: string;
  v2: string;
  v3: string;
  meaningVi: string;
}

export const IRREGULAR_GROUPS: { id: IrregularGroupId; title: string }[] = [
  { id: 'I', title: 'Nhóm I: Cả 3 hình thức giống nhau (17 từ)' },
  { id: 'II', title: 'Nhóm II: Nguyên thể giống Quá khứ (1 từ)' },
  { id: 'III', title: 'Nhóm III: Nguyên thể giống Quá khứ phân từ (4 từ)' },
  { id: 'IV', title: 'Nhóm IV: Quá khứ giống Quá khứ phân từ (67 từ)' },
  { id: 'V', title: 'Nhóm V: Cả 3 hình thức khác nhau (44 từ)' },
];

type RawIrr = [number, IrregularGroupId, string, string, string, string];

const RAW_IRREGULAR: RawIrr[] = [
  // Group I
  [1, 'I', 'bet', 'bet', 'bet', 'đánh cuộc'],
  [2, 'I', 'bid', 'bid', 'bid', 'thầu, trả giá'],
  [3, 'I', 'broadcast', 'broadcast', 'broadcast', 'phát thanh'],
  [4, 'I', 'burst', 'burst', 'burst', 'nổ, vỡ ra'],
  [5, 'I', 'cast', 'cast', 'cast', 'liệng, ném, quăng'],
  [6, 'I', 'cost', 'cost', 'cost', 'trị giá'],
  [7, 'I', 'cut', 'cut', 'cut', 'cắt, chặt'],
  [8, 'I', 'hit', 'hit', 'hit', 'đánh đập, đụng'],
  [9, 'I', 'hurt', 'hurt', 'hurt', 'làm bị thương, làm hại'],
  [10, 'I', 'let', 'let', 'let', 'để cho'],
  [11, 'I', 'put', 'put', 'put', 'để, đặt'],
  [12, 'I', 'read /riːd/', 'read /red/', 'read /red/', 'đọc'],
  [13, 'I', 'set', 'set', 'set', 'thành lập, đề, đặt'],
  [14, 'I', 'shut', 'shut', 'shut', 'đóng lại'],
  [15, 'I', 'split', 'split', 'split', 'chia, tách'],
  [16, 'I', 'spread', 'spread', 'spread', 'trải, lan ra'],
  [17, 'I', 'upset', 'upset', 'upset', 'đánh đổ, lật đổ'],
  // Group II
  [18, 'II', 'beat', 'beat', 'beaten', 'đánh, đánh bại'],
  // Group III
  [19, 'III', 'become', 'became', 'become', 'trở nên, trở thành'],
  [20, 'III', 'come', 'came', 'come', 'đến, tới'],
  [21, 'III', 'overcome', 'overcame', 'overcome', 'vượt qua, khắc phục'],
  [22, 'III', 'run', 'ran', 'run', 'chạy'],
  // Group IV
  [23, 'IV', 'awake', 'awoke', 'awoke', 'thức dậy, đánh thức'],
  [24, 'IV', 'bend', 'bent', 'bent', 'cúi, cong xuống'],
  [25, 'IV', 'bind', 'bound', 'bound', 'buộc, ràng buộc'],
  [26, 'IV', 'bleed', 'bled', 'bled', 'chảy máu'],
  [27, 'IV', 'breed', 'bred', 'bred', 'nuôi nấng'],
  [28, 'IV', 'bring', 'brought', 'brought', 'mang đến'],
  [29, 'IV', 'build', 'built', 'built', 'xây dựng'],
  [30, 'IV', 'burn', 'burnt / burned', 'burnt / burned', 'đốt, cháy'],
  [31, 'IV', 'buy', 'bought', 'bought', 'mua'],
  [32, 'IV', 'catch', 'caught', 'caught', 'bắt, đuổi kịp'],
  [33, 'IV', 'creep', 'crept', 'crept', 'bò, lẻn'],
  [34, 'IV', 'deal /diːl/', 'dealt /delt/', 'dealt /delt/', 'buôn bán, giao dịch'],
  [35, 'IV', 'dig', 'dug', 'dug', 'đào'],
  [36, 'IV', 'dive', 'dove / dived', 'dove / dived', 'lặn'],
  [37, 'IV', 'dream', 'dreamt / dreamed', 'dreamt / dreamed', 'nằm mơ, mơ tưởng'],
  [38, 'IV', 'feed', 'fed', 'fed', 'cho ăn'],
  [39, 'IV', 'feel', 'felt', 'felt', 'cảm thấy'],
  [40, 'IV', 'fight', 'fought', 'fought', 'chiến đấu, đánh'],
  [41, 'IV', 'find', 'found', 'found', 'tìm thấy'],
  [42, 'IV', 'flee', 'fled', 'fled', 'bỏ trốn'],
  [43, 'IV', 'get', 'got', 'got / gotten', 'nhận, kiếm được, có'],
  [44, 'IV', 'grind', 'ground', 'ground', 'xay, nghiền nhỏ'],
  [45, 'IV', 'hang', 'hung', 'hung', 'treo'],
  [46, 'IV', 'have', 'had', 'had', 'có'],
  [47, 'IV', 'hear', 'heard', 'heard', 'nghe'],
  [48, 'IV', 'hold', 'held', 'held', 'cầm, nắm, giữ, tổ chức'],
  [49, 'IV', 'keep', 'kept', 'kept', 'giữ'],
  [50, 'IV', 'kneel', 'knelt', 'knelt', 'quỳ gối'],
  [51, 'IV', 'lay', 'laid', 'laid', 'để, đặt, đẻ trứng'],
  [52, 'IV', 'lead', 'led', 'led', 'dẫn đường, lãnh đạo'],
  [53, 'IV', 'lean', 'leant / leaned', 'leant / leaned', 'dựa, chống vào'],
  [54, 'IV', 'learn', 'learnt / learned', 'learnt / learned', 'học'],
  [55, 'IV', 'leave', 'left', 'left', 'bỏ lại, rời đi'],
  [56, 'IV', 'lend', 'lent', 'lent', 'cho vay, cho mượn'],
  [57, 'IV', 'light', 'lit / lighted', 'lit / lighted', 'đốt, thắp'],
  [58, 'IV', 'lose', 'lost', 'lost', 'mất, thua, thua lỗ'],
  [59, 'IV', 'make', 'made', 'made', 'làm, chế tạo'],
  [60, 'IV', 'mean', 'meant /ment/', 'meant /ment/', 'có nghĩa, muốn nói'],
  [61, 'IV', 'meet', 'met', 'met', 'gặp'],
  [62, 'IV', 'pay', 'paid', 'paid', 'trả tiền'],
  [63, 'IV', 'say', 'said', 'said', 'nói'],
  [64, 'IV', 'seek', 'sought', 'sought', 'tìm kiếm'],
  [65, 'IV', 'sell', 'sold', 'sold', 'bán'],
  [66, 'IV', 'send', 'sent', 'sent', 'gửi'],
  [67, 'IV', 'shine', 'shone', 'shone', 'chiếu sáng'],
  [68, 'IV', 'shoot', 'shot', 'shot', 'bắn'],
  [69, 'IV', 'sit', 'sat', 'sat', 'ngồi'],
  [70, 'IV', 'sleep', 'slept', 'slept', 'ngủ'],
  [71, 'IV', 'slide', 'slid', 'slid', 'trượt, lướt'],
  [72, 'IV', 'smell', 'smelt / smelled', 'smelt / smelled', 'ngửi'],
  [73, 'IV', 'speed', 'sped', 'sped', 'tăng tốc độ'],
  [74, 'IV', 'spell', 'spelt / spelled', 'spelt / spelled', 'đánh vần'],
  [75, 'IV', 'spend', 'spent', 'spent', 'trải qua, tiêu dùng'],
  [76, 'IV', 'spoil', 'spoilt / spoiled', 'spoilt / spoiled', 'làm hỏng, nuông chiều'],
  [77, 'IV', 'stand', 'stood', 'stood', 'đứng'],
  [78, 'IV', 'stick', 'stuck', 'stuck', 'dán dính'],
  [79, 'IV', 'sting', 'stung', 'stung', 'châm, chích, đốt'],
  [80, 'IV', 'strike', 'struck', 'struck', 'điểm giờ, đánh trúng, đình công'],
  [81, 'IV', 'sweep', 'swept', 'swept', 'quét'],
  [82, 'IV', 'swing', 'swung', 'swung', 'đánh đu'],
  [83, 'IV', 'teach', 'taught', 'taught', 'dạy học'],
  [84, 'IV', 'tell', 'told', 'told', 'kể, bảo'],
  [85, 'IV', 'think', 'thought', 'thought', 'nghĩ'],
  [86, 'IV', 'understand', 'understood', 'understood', 'hiểu'],
  [87, 'IV', 'weep', 'wept', 'wept', 'khóc'],
  [88, 'IV', 'win', 'won', 'won', 'thắng, thu được'],
  [89, 'IV', 'wind /waɪnd/', 'wound /waʊnd/', 'wound /waʊnd/', 'lên dây đồng hồ, cuộn lại'],
  // Group V
  [90, 'V', 'arise', 'arose', 'arisen', 'xuất hiện, nảy sinh'],
  [91, 'V', 'be', 'was / were', 'been', 'thì, là, ở'],
  [92, 'V', 'begin', 'began', 'begun', 'bắt đầu'],
  [93, 'V', 'bite', 'bit', 'bitten', 'cắn'],
  [94, 'V', 'blow', 'blew', 'blown', 'thổi'],
  [95, 'V', 'break', 'broke', 'broken', 'làm vỡ, bẻ gãy'],
  [96, 'V', 'choose', 'chose', 'chosen', 'lựa, chọn'],
  [97, 'V', 'do', 'did', 'done', 'làm'],
  [98, 'V', 'draw', 'drew', 'drawn', 'kéo, vẽ'],
  [99, 'V', 'drink', 'drank', 'drunk', 'uống'],
  [100, 'V', 'drive', 'drove', 'driven', 'lái xe'],
  [101, 'V', 'eat', 'ate', 'eaten', 'ăn'],
  [102, 'V', 'fall', 'fell', 'fallen', 'rơi, ngã'],
  [103, 'V', 'fly', 'flew', 'flown', 'bay'],
  [104, 'V', 'forbid', 'forbade', 'forbidden', 'cấm'],
  [105, 'V', 'forgive', 'forgave', 'forgiven', 'tha thứ'],
  [106, 'V', 'forget', 'forgot', 'forgotten', 'quên'],
  [107, 'V', 'freeze', 'froze', 'frozen', 'đông lại, đóng băng'],
  [108, 'V', 'give', 'gave', 'given', 'cho, đưa'],
  [109, 'V', 'go', 'went', 'gone', 'đi'],
  [110, 'V', 'grow', 'grew', 'grown', 'mọc, trồng, trưởng thành'],
  [111, 'V', 'hide', 'hid', 'hidden', 'trốn, ẩn nấp'],
  [112, 'V', 'know', 'knew', 'known', 'biết, quen biết'],
  [113, 'V', 'lie', 'lay', 'lain', 'nằm'],
  [114, 'V', 'ride', 'rode', 'ridden', 'cưỡi, đi xe đạp'],
  [115, 'V', 'ring', 'rang', 'rung', 'rung chuông, vang lên'],
  [116, 'V', 'rise /raɪz/', 'rose /rəʊz/', 'risen /ˈrɪzn/', 'mọc, dậy, tăng lên'],
  [117, 'V', 'see', 'saw', 'seen', 'nhìn thấy'],
  [118, 'V', 'sew', 'sewed', 'sewn / sewed', 'may, khâu'],
  [119, 'V', 'shake', 'shook', 'shaken', 'rung, lay, lắc'],
  [120, 'V', 'show', 'showed', 'showed / shown', 'cho xem, trưng bày'],
  [121, 'V', 'sing', 'sang', 'sung', 'ca hát'],
  [122, 'V', 'sink', 'sank', 'sunk', 'chìm'],
  [123, 'V', 'speak', 'spoke', 'spoken', 'nói'],
  [124, 'V', 'spring', 'sprang', 'sprung', 'nảy ra, bật ra'],
  [125, 'V', 'steal', 'stole', 'stolen', 'ăn cắp, ăn trộm'],
  [126, 'V', 'swear', 'swore', 'sworn', 'thề thốt'],
  [127, 'V', 'swim', 'swam', 'swum', 'bơi lội'],
  [128, 'V', 'take', 'took', 'taken', 'cầm, lấy, mang'],
  [129, 'V', 'tear', 'tore', 'torn', 'xé, làm rách'],
  [130, 'V', 'throw', 'threw', 'thrown', 'ném, vứt'],
  [131, 'V', 'wake', 'woke / waked', 'woken / waked', 'thức dậy, đánh thức'],
  [132, 'V', 'wear', 'wore', 'worn', 'mặc, đội, đeo'],
  [133, 'V', 'write', 'wrote', 'written', 'viết'],
];

export const IRREGULAR_VERBS_133: IrregularVerbEntry[] = RAW_IRREGULAR.map(
  ([no, group, v1, v2, v3, meaningVi]) => ({ no, group, v1, v2, v3, meaningVi })
);

export const CONFUSING_VERB_PAIRS: { pair: string; detailVi: string }[] = [
  { pair: 'find–found–found # found–founded–founded', detailVi: 'find (tìm thấy) ≠ found = establish = set up (thành lập công ty/tổ chức).' },
  { pair: 'lay–laid–laid # lie–lied–lied # lie–lay–lain', detailVi: 'lay + O (đặt/để/cho nghỉ việc: lay off) ≠ lie–lied (nói dối) ≠ lie–lay–lain (nằm, tọa lạc: lie in/down/on).' },
  { pair: 'rise–rose–risen # raise–raised–raised', detailVi: 'rise (nội động từ: tự mọc/tăng lên, không có O) ≠ raise + O (ngoại động từ: nâng lên, nuôi dưỡng, gây quỹ).' },
  { pair: 'sit–sat–sat # seat # set', detailVi: 'sit (ngồi) ≠ seat + O (có sức chứa: This stadium can seat 100,000 people) ≠ set (đặt, để, cài báo thức).' },
  { pair: 'lend / loan >< borrow', detailVi: 'lend / loan (cho ai vay) >< borrow (đi vay/mượn của ai).' },
  { pair: 'beat–beat–beaten # win–won–won', detailVi: 'beat + đối thủ (đánh bại ai) ≠ win + giải thưởng/trò chơi (chiến thắng).' },
  { pair: 'wind–wound–wound # wound–wounded–wounded', detailVi: 'wind /waɪnd/ (cuộn, lên dây cót) ≠ wound /wuːnd/ (làm bị thương trong trận đánh).' },
];

export const ED_SPELLING_RULES: string[] = [
  'Hầu hết động từ thêm "-ed" bình thường (worked, walked).',
  'Tận cùng nguyên âm + "y" → giữ "y" thêm "ed" (enjoy → enjoyed); phụ âm + "y" → bỏ "y" thêm "ied" (study → studied, reply → replied).',
  'Tận cùng "e" → chỉ thêm "d" (hate → hated, agree → agreed).',
  'Tận cùng "ic" → thêm "ked" (picnic → picnicked, panic → panicked).',
  '1 âm tiết tận cùng phụ-nguyên-phụ → gấp đôi phụ âm cuối + "ed" (stop → stopped), trừ tận cùng w, x, y (fix → fixed, stay → stayed).',
  '2 âm tiết tận cùng phụ-nguyên-phụ: nhấn âm 2 → gấp đôi phụ âm cuối (prefer → preferred, control → controlled); nhấn âm 1 → không gấp đôi (listen → listened, open → opened).',
];

// ============================================================================
// PREPOSITION COMBINATIONS (Verb / Adjective / Noun + Preposition)
// ============================================================================
export interface PrepComboItem {
  wordType: 'verb' | 'adjective' | 'noun';
  prep: string;
  phrase: string;
  meaningVi: string;
  note?: string;
}

export const PREPOSITION_COMBINATIONS: PrepComboItem[] = [
  // VERB + PREPOSITION
  { wordType: 'verb', prep: 'OF', phrase: 'accuse sb of (doing) sth', meaningVi: 'buộc tội, kết tội' },
  { wordType: 'verb', prep: 'OF', phrase: 'approve of / disapprove of sth', meaningVi: 'ủng hộ, tán thành / phản đối' },
  { wordType: 'verb', prep: 'OF', phrase: 'consist of sth', meaningVi: 'bao gồm cái gì', note: '# insist ON' },
  { wordType: 'verb', prep: 'OF', phrase: 'remind sb of sb/sth', meaningVi: 'làm cho ai nhớ lại' },
  { wordType: 'verb', prep: 'OF', phrase: 'suspect sb of sth', meaningVi: 'nghi ngờ ai về điều gì' },
  { wordType: 'verb', prep: 'FOR', phrase: 'account for sth', meaningVi: 'giải thích nguyên nhân / chiếm tỷ lệ' },
  { wordType: 'verb', prep: 'FOR', phrase: 'allow for (= take into consideration)', meaningVi: 'tính đến, chiếu cố đến' },
  { wordType: 'verb', prep: 'FOR', phrase: 'apologise for / blame sb for sth', meaningVi: 'xin lỗi về / đổ lỗi cho ai về' },
  { wordType: 'verb', prep: 'FOR', phrase: 'apply for / wait for / pay for', meaningVi: 'xin việc / chờ đợi / thanh toán cho' },
  { wordType: 'verb', prep: 'FOR', phrase: 'charge sb for sth / sell for (money)', meaningVi: 'tính tiền ai / bán với giá...' },
  { wordType: 'verb', prep: 'FOR', phrase: 'provide sth for sb', meaningVi: 'cung cấp cái gì cho ai', note: '= provide sb WITH sth' },
  { wordType: 'verb', prep: 'AT', phrase: 'estimate at / glance at / stare at', meaningVi: 'ước tính ở mức / liếc nhìn / nhìn chằm chằm' },
  { wordType: 'verb', prep: 'AT', phrase: 'hint at / marvel at / smile at', meaningVi: 'nói bóng gió / thán phục / mỉm cười với' },
  { wordType: 'verb', prep: 'WITH', phrase: 'comply with sth (= conform TO / obey)', meaningVi: 'tuân thủ theo quy định' },
  { wordType: 'verb', prep: 'WITH', phrase: 'acquaint sb with / agree with / argue with', meaningVi: 'làm quen / đồng ý / tranh cãi với' },
  { wordType: 'verb', prep: 'WITH', phrase: 'coincide with / collide with / compete with', meaningVi: 'xảy ra đồng thời / va chạm / cạnh tranh với' },
  { wordType: 'verb', prep: 'WITH', phrase: 'cope with / deal with / correspond with', meaningVi: 'đối phó / xử lý / trao đổi thư từ với' },
  { wordType: 'verb', prep: 'WITH', phrase: 'interfere with / tamper with / provide sb with sth', meaningVi: 'can thiệp / lục lọi can thiệp / cung cấp cho ai' },
  { wordType: 'verb', prep: 'ABOUT', phrase: 'complain TO sb about sth / warn sb about sth', meaningVi: 'than phiền với ai về / cảnh báo ai về' },
  { wordType: 'verb', prep: 'ABOUT', phrase: 'argue about / boast about / care about / worry about', meaningVi: 'tranh luận / khoe khoang / quan tâm / lo lắng về' },
  { wordType: 'verb', prep: 'ON', phrase: 'concentrate on = focus on', meaningVi: 'tập trung vào' },
  { wordType: 'verb', prep: 'ON', phrase: 'depend on = rely on = count on', meaningVi: 'phụ thuộc vào, trông cậy vào' },
  { wordType: 'verb', prep: 'ON', phrase: 'base sth on sth / decide on / elaborate on', meaningVi: 'dựa trên / quyết định chọn / trình bày chi tiết' },
  { wordType: 'verb', prep: 'ON', phrase: 'congratulate sb on sth / insist on / impose on', meaningVi: 'chúc mừng ai về / khăng khăng / áp đặt (thuế)' },
  { wordType: 'verb', prep: 'FROM', phrase: 'benefit from / derive from / stem from', meaningVi: 'hưởng lợi từ / bắt nguồn từ / xuất phát từ' },
  { wordType: 'verb', prep: 'FROM', phrase: 'differ from / distinguish A from B', meaningVi: 'khác với / phân biệt A với B' },
  { wordType: 'verb', prep: 'FROM', phrase: 'exempt sb from / refrain from / resign from', meaningVi: 'miễn cho ai khỏi / kiềm chế / từ chức khỏi' },
  { wordType: 'verb', prep: 'FROM', phrase: 'recover from / result from / suffer from', meaningVi: 'hồi phục từ / có nguyên nhân từ / chịu đựng' },
  { wordType: 'verb', prep: 'IN', phrase: 'engage in = take part in = participate in', meaningVi: 'tham gia vào' },
  { wordType: 'verb', prep: 'IN', phrase: 'succeed in / believe in / specialise in', meaningVi: 'thành công / tin tưởng / chuyên về' },
  { wordType: 'verb', prep: 'IN', phrase: 'result in / involve sb in sth / absorbed in', meaningVi: 'dẫn đến kết quả / dính líu / miệt mài trong' },
  { wordType: 'verb', prep: 'AGAINST', phrase: 'insure against / protest against / vote against', meaningVi: 'bảo hiểm khỏi / phản đối / bỏ phiếu chống' },
  { wordType: 'verb', prep: 'TO', phrase: 'attribute sth to / belong to / commit oneself to', meaningVi: 'quy cho / thuộc về / cam kết với' },
  { wordType: 'verb', prep: 'TO', phrase: 'correspond to / devote...to / object to (+ V-ing)', meaningVi: 'tương ứng với / cống hiến / phản đối' },
  { wordType: 'verb', prep: 'TO', phrase: 'prefer A to B / react to / refer to / resort to', meaningVi: 'thích A hơn B / phản ứng / tham khảo / viện đến' },

  // ADJECTIVE + PREPOSITION
  { wordType: 'adjective', prep: 'OF', phrase: 'aware of = conscious of / capable of (= able to)', meaningVi: 'nhận thức về / có khả năng' },
  { wordType: 'adjective', prep: 'OF', phrase: 'inclusive of / exclusive of / regardless of (= irrespective of)', meaningVi: 'bao gồm / không bao gồm / bất kể' },
  { wordType: 'adjective', prep: 'OF', phrase: 'independent of (# dependent ON) / short of / worthy of', meaningVi: 'độc lập với / cạn kiệt / xứng đáng với' },
  { wordType: 'adjective', prep: 'OF', phrase: 'free of (miễn phí) # free FROM (tự do khỏi)', meaningVi: 'miễn (thuế/phí) # thoát khỏi' },
  { wordType: 'adjective', prep: 'OF', phrase: 'tired of = sick of (chán) # tired FROM (mệt vì)', meaningVi: 'chán ngấy # mệt mỏi vì' },
  { wordType: 'adjective', prep: 'OF', phrase: 'proud of (= take pride IN) / suspicious of / certain of', meaningVi: 'tự hào / nghi ngờ / chắc chắn về' },
  { wordType: 'adjective', prep: 'FOR', phrase: 'eligible for / qualified for / suitable for (= fit/proper for)', meaningVi: 'đủ điều kiện / đủ tiêu chuẩn / thích hợp cho' },
  { wordType: 'adjective', prep: 'FOR', phrase: 'available / necessary / essential / responsible / grateful FOR sth TO sb', meaningVi: 'sẵn có / cần thiết / chịu trách nhiệm / biết ơn về... với ai' },
  { wordType: 'adjective', prep: 'FOR', phrase: 'famous / well-known / noted / celebrated for / convenient for', meaningVi: 'nổi tiếng về / thuận tiện cho' },
  { wordType: 'adjective', prep: 'AT', phrase: 'efficient at / good/bad at / skillful at / excellent at/in', meaningVi: 'hiệu quả / giỏi-dở / khéo léo / xuất sắc về' },
  { wordType: 'adjective', prep: 'AT', phrase: 'present AT (= attend, không có giới từ) / surprised/amazed at/by', meaningVi: 'có mặt tại / ngạc nhiên trước' },
  { wordType: 'adjective', prep: 'WITH', phrase: 'satisfied / pleased / content with / familiar with', meaningVi: 'hài lòng với / quen thuộc với' },
  { wordType: 'adjective', prep: 'WITH', phrase: 'busy / occupied with / crowded / packed with / identical with', meaningVi: 'bận rộn / đông đúc / giống hệt với' },
  { wordType: 'adjective', prep: 'WITH', phrase: 'acquainted with / associated with / impressed with/by', meaningVi: 'quen biết / liên hệ / ấn tượng với' },
  { wordType: 'adjective', prep: 'ABOUT', phrase: 'anxious / worried / nervous about / concerned about', meaningVi: 'lo lắng / quan tâm về' },
  { wordType: 'adjective', prep: 'ABOUT', phrase: 'enthusiastic about / serious about / pessimistic about', meaningVi: 'hứng thú / nghiêm túc / bi quan về' },
  { wordType: 'adjective', prep: 'ON', phrase: 'keen on / mad on/about / dependent on/upon', meaningVi: 'hăng hái / say mê / phụ thuộc vào' },
  { wordType: 'adjective', prep: 'FROM', phrase: 'absent from / distinct from / different from/to / safe from', meaningVi: 'vắng mặt / riêng biệt / khác với / an toàn khỏi' },
  { wordType: 'adjective', prep: 'IN', phrase: 'experienced / inexperienced in / effective in / successful in', meaningVi: 'có-không có kinh nghiệm / hiệu quả / thành công trong' },
  { wordType: 'adjective', prep: 'IN', phrase: 'involved in (= concerned in) / engaged in (bận) # engaged TO (đính hôn)', meaningVi: 'liên quan đến / bận rộn trong # đính hôn với' },
  { wordType: 'adjective', prep: 'IN', phrase: 'abundant in / defective in (= deficient in) / rich/poor in', meaningVi: 'dồi dào / có khuyết điểm / giàu-nghèo về' },
  { wordType: 'adjective', prep: 'TO', phrase: 'accustomed to / committed to / devoted to (= dedicated to) + V-ing', meaningVi: 'quen với / tận tụy / cống hiến cho' },
  { wordType: 'adjective', prep: 'TO', phrase: 'acceptable to / beneficial/advantageous/favourable to / contrary to', meaningVi: 'chấp nhận được / có lợi cho / trái ngược với' },
  { wordType: 'adjective', prep: 'TO', phrase: 'equal to / harmful to / likely to / opposed to / preferable to / similar to', meaningVi: 'bằng / có hại / có thể / phản đối / thích hơn / tương tự' },

  // NOUN + PREPOSITION
  { wordType: 'noun', prep: 'OF', phrase: 'advantage / disadvantage / benefit / cause of (= reason FOR)', meaningVi: 'thuận lợi / bất lợi / lợi ích / nguyên nhân của' },
  { wordType: 'noun', prep: 'OF', phrase: 'chance / opportunity / possibility / risk / lack of', meaningVi: 'cơ hội / khả năng / rủi ro / sự thiếu hụt' },
  { wordType: 'noun', prep: 'OF', phrase: 'ON behalf of / method of / process of / knowledge of', meaningVi: 'thay mặt cho / phương pháp / quy trình / hiểu biết về' },
  { wordType: 'noun', prep: 'FOR', phrase: 'demand / need for / application for / request / order for', meaningVi: 'nhu cầu / đơn xin / yêu cầu / đơn đặt hàng cho' },
  { wordType: 'noun', prep: 'FOR', phrase: 'reputation for / responsibility for / preference for / cheque for', meaningVi: 'danh tiếng / trách nhiệm / ưu tiên / ngân phiếu cho' },
  { wordType: 'noun', prep: 'IN', phrase: 'rise / increase / fall / decrease / reduction IN (+ danh từ)', meaningVi: 'sự tăng / giảm về cái gì', note: 'Tăng/giảm bao nhiêu % dùng OF (an increase OF 3%)' },
  { wordType: 'noun', prep: 'IN', phrase: 'delay in / experience in / interest in / difficulty in + V-ing', meaningVi: 'sự chậm trễ / kinh nghiệm / quan tâm / khó khăn trong việc' },
  { wordType: 'noun', prep: 'TO', phrase: 'alternative to / answer / reply to / attitude to/towards', meaningVi: 'giải pháp thay thế / câu trả lời / thái độ đối với' },
  { wordType: 'noun', prep: 'TO', phrase: 'damage to / dedication / devotion to / invitation to / key to / solution to/for', meaningVi: 'thiệt hại / sự cống hiến / lời mời / chìa khóa / giải pháp cho' },
];

// ============================================================================
// CONJUNCTIONS & MODAL VERBS (from PDF 7)
// ============================================================================
export const CONJUNCTION_TABLE: { group: string; expressions: string; meaningVi: string }[] = [
  { group: 'Tương quan', expressions: 'either...or | neither...nor | both...and | not only...but also', meaningVi: 'hoặc...hoặc | không...không | cả...lẫn | không những...mà còn' },
  { group: 'Nguyên nhân', expressions: 'because = as = since (+ S+V) | because of = due to = owing to (+ N/V-ing)', meaningVi: 'bởi vì' },
  { group: 'Nhượng bộ / Tương phản', expressions: 'although = though = even though (+ S+V) | despite = in spite of (+ N/V-ing) | while = whereas | however = nevertheless = nonetheless', meaningVi: 'mặc dù / trong khi / tuy nhiên' },
  { group: 'Kết quả', expressions: 'so = therefore = hence = thus = as a result = consequently', meaningVi: 'vì vậy, kết quả là' },
  { group: 'Mục đích', expressions: 'so as to = in order to (+ Vinf) | so that = in order that (+ S+V)', meaningVi: 'để mà' },
  { group: 'Điều kiện', expressions: 'provided (that) = providing (that) = on condition that = as long as = so long as | unless (= if...not) | in case (+ S+V)', meaningVi: 'miễn là, với điều kiện là / trừ khi / phòng khi' },
  { group: 'Thời gian', expressions: 'as soon as = once | by the time = before | no sooner...than = hardly/barely/scarcely...when | until = till', meaningVi: 'ngay khi / trước khi / vừa mới...thì / cho đến khi' },
  { group: 'Bổ sung / Ngoại trừ', expressions: 'in addition (to) | besides | moreover = furthermore | except for = apart from = other than | instead of', meaningVi: 'thêm vào đó / ngoài ra / ngoại trừ / thay vì' },
];

export const MODAL_VERB_GUIDE: { modal: string; presentUseVi: string; pastFormVi: string }[] = [
  { modal: 'MUST > HAVE TO > SHOULD', presentUseVi: 'must (bắt buộc chủ quan / suy đoán chắc chắn) > have to / be supposed to (bắt buộc từ quy định ngoài) > should / ought to / had better (nên)', pastFormVi: 'had to (phải làm ở QK) · must have + PP (ắt hẳn đã xảy ra ở QK)' },
  { modal: "MUSTN'T > DON'T HAVE TO / NEEDN'T > SHOULDN'T", presentUseVi: "mustn't (cấm tuyệt đối) ≠ don't have to / needn't + Vinf (không cần thiết) ≠ shouldn't (không nên)", pastFormVi: "can't / couldn't have + PP (chắc chắn đã không) · needn't have PP (ko cần nhưng ĐÃ làm) ≠ didn't need to (ko cần và ĐÃ KO làm)" },
  { modal: 'CAN / COULD / BE ABLE TO', presentUseVi: 'Khả năng, yêu cầu lịch sự, can + động từ giác quan (can hear/see)', pastFormVi: 'could have + PP (có lẽ đã có thể làm nhưng thực tế đã không làm)' },
  { modal: 'SHOULD / OUGHT TO', presentUseVi: 'Khuyên bảo, việc nên làm, kỳ vọng hợp lý', pastFormVi: 'should have + PP = ought to have + PP (đáng lẽ ra đã nên làm nhưng không làm)' },
  { modal: 'MAY / MIGHT', presentUseVi: 'Dự đoán khả năng (~50%), xin phép lịch sự, lời chúc (dùng may)', pastFormVi: 'may / might have + PP (có lẽ đã xảy ra ở QK nhưng không chắc)' },
  { modal: 'S + MODAL + be + V-ing', presentUseVi: 'Suy đoán một hành động ĐANG diễn ra ở hiện tại (He must be studying now.)', pastFormVi: '—' },
];

// ============================================================================
// 40 QUESTION PATTERNS (from PDF 8 & 9)
// ============================================================================
export const QUESTION_PATTERNS_40: { category: string; howPattern: string; whatPattern: string }[] = [
  { category: 'Chiều cao (người / vật)', howPattern: 'How tall are you? / How high is that building?', whatPattern: "What is your height? / What's the height of that building?" },
  { category: 'Chiều dài / Rộng / Sâu', howPattern: 'How long / wide / deep is ...?', whatPattern: 'What is the length / width / depth of ...?' },
  { category: 'Tuổi & Trọng lượng', howPattern: 'How old are you? / How heavy are you?', whatPattern: "What is your age? / How much do you weigh? = What's your weight?" },
  { category: 'Khoảng cách & Thời lượng', howPattern: 'How far is it from A to B? / How long ...?', whatPattern: 'Only five minutes’ walk / For two weeks' },
  { category: 'Giá tiền & Số lượng', howPattern: 'How much is it / does it cost? · How many + Nnhiều / How much + Nít?', whatPattern: 'What is the price of ...? = What is ... worth?' },
  { category: 'Phương tiện & Tần suất', howPattern: 'How do you travel to work? (by + xe, ON foot) · How often ...?', whatPattern: 'Once a week, twice a month, every day...' },
  { category: 'Nghề nghiệp & Địa chỉ', howPattern: 'Where do you live? / Where are you from?', whatPattern: "What do you do? = What is your job/occupation/profession? · What's your address?" },
  { category: 'Ngoại hình vs Tính cách vs Sở thích', howPattern: 'How was the film? (= What was the film like?)', whatPattern: 'What does she look like? (ngoại hình) | What is she like? (tính cách) | What does she like? (sở thích)' },
  { category: 'Mục đích & Sở hữu', howPattern: 'Why ...? (= What ... for?)', whatPattern: 'Whose book is this? (= Who does this book belong to?)' },
  { category: 'Câu đề nghị (Suggestions)', howPattern: 'How about / What about + V-ing? · Why don’t we + Vinf?', whatPattern: "Shall we + Vinf? · Let's + Vinf · Would you like + to V? · I suggest + V-ing" },
  { category: 'Ngày, Thứ, Tháng, Giờ', howPattern: 'When is your birthday?', whatPattern: "What day is it today? (thứ) | What's today's date? (ngày) | Do you have the time? (mấy giờ? # Do you have time?: có rảnh ko?)" },
];
