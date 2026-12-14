// ============================================================================
// Structured Reference Library — Batch 2 Uploaded Grammar PDFs
// Sources:
// 1. Phrasal Verbs Toàn Tập (4 Groups: Intransitive, Separable, Inseparable, 3-Word)
// 2. Relative Clauses (7 THAT rules, 6 Comma rules, 13 Tips, 6 Reductions A-F)
// 3. Subject-Verb Agreement (Tables A-K) & Countable / Uncountable / 17 Dual-Meaning Nouns
// 4. Articles A / AN / THE & Zero Article (Tables A-N)
// 5. Modal Verb NEED (Person vs Thing passive forms)
// ============================================================================

export type PhrasalGroupId = 'intransitive' | 'separable' | 'inseparable' | 'three-word';

export interface PhrasalVerbEntry {
  phrase: string;
  group: PhrasalGroupId;
  meaningVi: string;
  synonyms?: string;
  example?: string;
}

export const PHRASAL_GROUPS: { id: PhrasalGroupId; label: string; desc: string }[] = [
  { id: 'intransitive', label: '1. Nội động từ (ko cần O)', desc: 'Không cần tân ngữ phía sau' },
  { id: 'separable', label: '2. Ngoại động từ — Tách được', desc: 'Đại từ (it/them) bắt buộc đặt giữa V và tiểu từ' },
  { id: 'inseparable', label: '3. Ngoại động từ — Ko tách được', desc: 'Tân ngữ luôn đứng sau cả cụm' },
  { id: 'three-word', label: '4. Cụm động từ 3 từ', desc: 'Verb + Adverb + Preposition' },
];

type RawPV = [string, PhrasalGroupId, string, string?, string?];

const RAW_PHRASAL_VERBS: RawPV[] = [
  // Group 1: Intransitive
  ['break down', 'intransitive', '1) hỏng máy · 2) chia nhỏ · 3) suy sụp', '', 'The car has broken down.'],
  ['break out', 'intransitive', '1) bùng nổ · 2) trốn thoát', '= escape', 'The war broke out when the talks failed.'],
  ['break off', 'intransitive', 'tạm ngưng hoạt động', '', 'Our school breaks off for the summer holidays.'],
  ['break up', 'intransitive', '1) chia tay · 2) bắt đầu cười', '= split up', 'My girlfriend had broken up with me.'],
  ['check up', 'intransitive', 'kiểm tra sức khỏe', '', 'You should have an annual health check up.'],
  ['come along', 'intransitive', '1) tiến triển · 2) đi cùng · 3) xuất hiện', '= progress', 'Why don’t you come along with us?'],
  ['come around', 'intransitive', '1) ghé thăm · 2) đổi ý', '', 'He eventually came around to our view.'],
  ['come back', 'intransitive', 'quay lại, trở lại', '= return / get back', 'I will never come back to this place.'],
  ['come to', 'intransitive', '1) lên tới (tổng) · 2) tỉnh lại', '= amount to / regain consciousness', 'After several minutes, he started to come to.'],
  ['die down', 'intransitive', 'lắng xuống, dịu đi', '', 'The dispute had died down.'],
  ['die of / die out', 'intransitive', 'chết vì bệnh / tuyệt chủng', 'die out = extinct', 'He died of heart disease. / Many species died out.'],
  ['dress up', 'intransitive', 'ăn diện, mặc trang trọng', '', 'We should dress up to go to the gala.'],
  ['drop by', 'intransitive', 'ghé thăm tạt qua', '= drop in / stop by / call on / pay a visit', 'If you come to town, please drop by to see us.'],
  ['drop out (of)', 'intransitive', 'bỏ ngang (khóa học, cuộc đua)', '>< get into (gia nhập)', 'I dropped out of school due to financial difficulty.'],
  ['eat out / eat up', 'intransitive', 'đi ăn ngoài / ăn hết sạch', '', 'Do you feel like eating out tonight?'],
  ['end up', 'intransitive', 'có kết cục, rốt cuộc là', '= wind up', 'We ended up canceling the outdoor tour.'],
  ['get on', 'intransitive', '1) tiến bộ · 2) lên xe', '>< get off', 'How are you getting on in your new job?'],
  ['go off', 'intransitive', '1) chuông reo · 2) nổ · 3) đèn tắt · 4) thức ăn ôi thiu', '= ring / explode / go out', 'The alarm went off when I was in the elevator.'],
  ['go on', 'intransitive', '1) xảy ra · 2) tiếp tục', '= happen / keep on / carry on / continue', 'What’s going on here?'],
  ['go over', 'intransitive', '1) ôn luyện, xem kỹ · 2) băng qua · 3) thành công', '= review / examine / read carefully', 'You need to go over all lessons before the test.'],
  ['go by', 'intransitive', 'trôi qua (thời gian)', '= pass', 'Three years went by quickly.'],
  ['hang on / hold on', 'intransitive', 'chờ đợi / giữ máy điện thoại không cắt', '', 'Could you hold on a minute, please?'],
  ['look out (for)', 'intransitive', 'cẩn thận, coi chừng', '= watch out (for) / be careful', 'Look out! There’s a bus coming.'],
  ['pass away / pass out', 'intransitive', 'qua đời / bất tỉnh, ngất xỉu', '= die / unconscious', 'On hearing the news, she passed out.'],
  ['pull over', 'intransitive', 'tấp xe vào lề đường', '', 'The driver pulled over to check the tire.'],
  ['set off / set out', 'intransitive', 'khởi hành', '', 'They set off early in the morning.'],
  ['show off', 'intransitive', 'khoe khoang', '= boast', 'He always shows off in front of colleagues.'],
  ['show up', 'intransitive', 'đến chỗ hẹn, xuất hiện', '= turn up / appear / arrive', 'He showed up 30 minutes late.'],
  ['speak up', 'intransitive', 'nói to lên', '', 'Can you speak up a little? I can’t hear you.'],
  ['take in', 'intransitive', '1) cho ở trọ · 2) lừa gạt · 3) hiểu, nắm được', '= understand / deceive', 'It was too much data to take in at once.'],
  ['take off', 'intransitive', '1) cất cánh · 2) cởi đồ · 3) nghỉ phép · 4) rời đi · 5) thành công rực rỡ', '>< land / put on', 'The plane finally took off at 12.'],
  ['work out', 'intransitive', '1) tập thể dục · 2) tính toán, tìm ra', '= calculate', 'We worked out how much we need to save.'],
  ['be worn out', 'intransitive', 'kiệt sức, rất mệt mỏi', '= very tired / exhausted', 'After the hike, I was completely worn out.'],

  // Group 2: Transitive Separable
  ['back up', 'separable', 'ủng hộ, hỗ trợ / sao lưu dữ liệu', '= support', 'If you don’t believe me, ask Bill. He’ll back me up.'],
  ['blow up / blow out', 'separable', 'làm nổ tung / thổi tắt (nến)', '', 'They blew up the old bridge.'],
  ['bring about', 'separable', 'gây ra, dẫn đến sự thay đổi', '= cause', 'What brought about the change in his attitude?'],
  ['bring down', 'separable', 'hạ xuống, làm tụt giảm (giá cả)', '', 'We must bring the price down to stay competitive.'],
  ['bring up', 'separable', '1) nuôi nấng · 2) nêu ra một vấn đề', '= raise / mention', 'My friend brought up that matter again.'],
  ['build up', 'separable', 'xây dựng, tạo dựng nên', '', 'They built up their first company ten years ago.'],
  ['call off', 'separable', 'hủy bỏ', '= cancel', 'They have called off today’s meeting.'],
  ['call up', 'separable', 'gọi điện thoại cho ai', '= ring sb / give sb a ring', 'I’ll call him up tonight.'],
  ['carry out', 'separable', 'tiến hành, thực hiện (nhiệm vụ, khảo sát)', '= conduct / execute', 'You have to carry out many tasks.'],
  ['check out', 'separable', 'kiểm tra / trả phòng khách sạn', '', 'He checked out the car before the trip.'],
  ['close down', 'separable', 'đóng cửa ngừng hoạt động (công ty, cửa tiệm)', '', 'The branch had to close down due to rent hikes.'],
  ['cut off', 'separable', 'cắt đứt, ngưng cung cấp (điện, nước)', '', 'The water supply was cut off when pipes burst.'],
  ['do over', 'separable', 'làm lại từ đầu', '', 'I think I have to do my report over.'],
  ['draw up', 'separable', '1) soạn thảo kế hoạch/hợp đồng · 2) dừng xe', '= draft / pull over', 'The lawyer drew up the contract carefully.'],
  ['fill in / fill out', 'separable', 'điền vào mẫu đơn', '', 'She’s filling out the application form.'],
  ['fill up (with)', 'separable', 'đổ đầy, làm đầy', '', 'He’s filling up the tank with unleaded gas.'],
  ['figure out', 'separable', 'suy nghĩ để tìm ra, hiểu ra', '= make out / understand / catch on', 'Can you figure out how to solve it?'],
  ['give back >< give away', 'separable', 'trả lại >< tặng đi, tiết lộ bí mật', '', 'They promise to give it back tomorrow.'],
  ['give in', 'separable', '1) đầu hàng, nhượng bộ · 2) giao nộp', '', 'Never give in without trying your best.'],
  ['give off', 'separable', 'tỏa ra (mùi hương, khí, nhiệt)', '= release / emit', 'The flowers give off a wonderful honey smell.'],
  ['give up', 'separable', 'từ bỏ, bỏ cuộc', '= quit / abandon', 'You should always keep trying. Don’t give up!'],
  ['hand in >< hand out', 'separable', 'nộp (bài/đơn) >< phát ra', '= submit >< distribute', 'The students handed in their assignments.'],
  ['hang up', 'separable', 'treo lên / cúp máy điện thoại', '', 'She suddenly hung up the phone.'],
  ['hold up', 'separable', 'trì hoãn, làm tắc nghẽn', '= delay / postpone', 'This morning traffic was held up by an accident.'],
  ['knock down / knock out', 'separable', 'xô ngã / đánh bất tỉnh, hạ đo ván', '', 'The authority knocked down the old building.'],
  ['lay off', 'separable', 'cho nghỉ việc (cắt giảm nhân sự)', '= sack / fire / dismiss', 'His company has laid off 50 people this week.'],
  ['leave out', 'separable', 'bỏ sót, loại ra', '= omit', 'He left out all the prepositions.'],
  ['let down', 'separable', 'làm ai đó thất vọng', '= disappoint sb', 'He really let me down by missing the deadline.'],
  ['look over', 'separable', 'kiểm tra kỹ lại', '= examine / check', 'Let’s look over the proposal before printing.'],
  ['look up', 'separable', '1) tra từ/thông tin · 2) khởi sắc hơn', '', 'Look the word up in the dictionary.'],
  ['make up', 'separable', '1) bịa chuyện · 2) chiếm tỷ lệ · 3) trang điểm', '= invent', 'We knew he had made up the excuse.'],
  ['make up one’s mind', 'separable', 'quyết định', '= decide / make a decision', 'I cannot make up my mind yet.'],
  ['make up for', 'separable', 'bù đắp, bồi thường', '= compensate for', 'We worked overtime to make up for lost time.'],
  ['be made up of', 'separable', 'bao gồm, được cấu tạo từ', '= consist of / be composed of / comprise', 'The panel is made up of five directors.'],
  ['pass on', 'separable', 'truyền lại, chuyển tiếp thông tin', '', 'He passed the news on to the president.'],
  ['pick out', 'separable', 'chọn lựa kỹ', '= choose / select', 'The teacher picked out one student for the demo.'],
  ['pick up', 'separable', '1) nhặt lên · 2) đón ai · 3) học lỏm / bắt sóng', '>< put down / drop off', 'I pick my son up at 4 o’clock.'],
  ['put away / put aside', 'separable', 'cất vào chỗ cũ / để dành tiết kiệm', '', 'We’re putting aside money for next year.'],
  ['put on', 'separable', 'mặc quần áo · put on weight (tăng cân)', '>< take off / lose weight', 'Put on your coat before going outside.'],
  ['put out', 'separable', 'dập tắt (lửa, nến)', '= extinguish', 'The firemen managed to put out the fire.'],
  ['put through', 'separable', 'nối máy điện thoại', '', 'Please put me through to the manager.'],
  ['put up >< pull down', 'separable', '1) cho ngủ nhờ · 2) dựng lên >< phá dỡ', '', 'We can easily put you up for the night.'],
  ['set up', 'separable', 'thành lập, thiết lập', '= establish / found', 'They set up their first company ten years ago.'],
  ['see off', 'separable', 'tiễn ai đó (tại sân bay, nhà ga)', '', 'I’ll see my son off at the airport tomorrow.'],
  ['take down', 'separable', 'ghi chú, ghi chép lại', '= take notes', 'Take down the instructions carefully.'],
  ['take on', 'separable', '1) tuyển dụng nhân sự · 2) đảm nhận trách nhiệm', '= hire / assume', 'The company took on more staff.'],
  ['take over', 'separable', 'tiếp quản, nắm quyền điều hành', '', 'His ambition is to take over this division.'],
  ['take up', 'separable', 'bắt đầu một sở thích/môn thể thao mới', '', 'She took up golf last year.'],
  ['talk over / think through', 'separable', 'thảo luận kỹ / suy nghĩ thấu đáo', '= discuss', 'We need to talk these problems over.'],
  ['tear down', 'separable', 'phá hủy công trình để xây mới', '= destroy', 'They tore down the outdated warehouse.'],
  ['try on / try out', 'separable', 'thử quần áo / dùng thử sản phẩm', '', 'I tried out the car before I bought it.'],
  ['turn down', 'separable', '1) từ chối · 2) bác bỏ · 3) vặn nhỏ âm lượng', '= refuse / reject', 'Your loan request has been turned down.'],
  ['turn up', 'separable', '1) vặn lớn âm lượng · 2) xuất hiện', '= appear / show up', 'I’m sure she’ll turn up before long.'],
  ['turn over / turn into', 'separable', 'lật úp lại / biến thành, chuyển thành', '', 'The old factory was turned into a studio.'],
  ['use up', 'separable', 'dùng cạn kiệt hết', '= exhaust', 'We will use up all resources at this rate.'],

  // Group 3: Transitive Inseparable
  ['break into', 'inseparable', 'đột nhập trái phép', '>< break out', 'Someone broke into the computer network.'],
  ['call for', 'inseparable', '1) đòi hỏi, yêu cầu · 2) đến đón ai', '= require / demand / pick up', 'This plan called for a lot of effort.'],
  ['call on', 'inseparable', '1) mời phát biểu · 2) ghé thăm ai', '= visit', 'Johnny sometimes calls on his grandparents.'],
  ['come across', 'inseparable', 'tình cờ gặp / tìm thấy', '= run into / bump into / meet by chance', 'I came across this photo in my cupboard.'],
  ['count on', 'inseparable', 'tin cậy, dựa vào ai', '= rely on / depend on', 'Don’t count on him—he’s not reliable.'],
  ['deal with', 'inseparable', 'xử lý, giải quyết vấn đề', '= handle', 'Can you deal with this customer’s complaint?'],
  ['get over', 'inseparable', 'hồi phục, vượt qua cú sốc/khó khăn', '= overcome / recover from / pull through', 'He easily got over the difficulties.'],
  ['head for', 'inseparable', 'hướng tới, đi thẳng về phía', '', 'They are heading for New York.'],
  ['join (in)', 'inseparable', 'tham gia vào', '= take part in / participate in / attend', 'We joined in the celebration last night.'],
  ['look after', 'inseparable', 'chăm sóc, trông nom', '= take care of / care for', 'My sister looked after my cats during vacation.'],
  ['look into', 'inseparable', 'điều tra, xem xét kỹ', '= investigate', 'The police are looking into the incident.'],
  ['stand for', 'inseparable', '1) viết tắt của · 2) ủng hộ · 3) chịu đựng/tha thứ', '= advocate / tolerate', '“UN” stands for United Nations.'],
  ['take after', 'inseparable', 'giống ai đó (ngoại hình/tính cách)', '= resemble / look like', 'Your daughter takes after you.'],
  ['tell off', 'inseparable', 'la mắng, phê bình ai', '= scold', 'I had to tell Bob off for poor performance.'],
  ['turn out', 'inseparable', 'hóa ra, rốt cuộc thành ra', '', 'It turned out to be a successful launch!'],

  // Group 4: Three-word Phrasal Verbs
  ['break in on', 'three-word', 'cắt ngang, làm gián đoạn cuộc trò chuyện', '', 'He broke in on our conversation.'],
  ['catch up (with)', 'three-word', 'đuổi kịp, bắt kịp', '= keep up with / keep pace with', 'Salaries have not kept up with inflation.'],
  ['catch up on', 'three-word', 'làm bù công việc còn tồn đọng', '', 'I need the weekend to catch up on emails.'],
  ['come in for', 'three-word', 'hứng chịu (sự phê bình, chỉ trích)', '= sustain', 'The policy came in for heavy criticism.'],
  ['come down with', 'three-word', 'bị mắc bệnh (cảm, cúm)', '= go down with', 'If you skip the shot, you may come down with the flu.'],
  ['come up with', 'three-word', 'nghĩ ra, đề xuất (ý tưởng, giải pháp)', '= think up', 'I just came up with a solution to this problem.'],
  ['come up against', 'three-word', 'đối mặt với (khó khăn, trở ngại)', '= face up to', 'The team came up against unexpected delays.'],
  ['cut down (on)', 'three-word', 'cắt giảm (chi tiêu, tiêu thụ)', '= cut back on / reduce', 'We should cut down on printing costs.'],
  ['do away with', 'three-word', 'loại bỏ, bãi bỏ hoàn toàn', '= abolish / eliminate', 'The school had to do away with paper forms.'],
  ['face up to', 'three-word', 'dũng cảm đối mặt với sự thật/khó khăn', '', 'Management must face up to declining margins.'],
  ['fall behind (in)', 'three-word', 'tụt lại phía sau, chậm tiến độ', '', 'We fell behind in quarterly production.'],
  ['fall through', 'three-word', 'thất bại, đổ bể (kế hoạch/hợp đồng)', '', 'All his plans for starting the venture fell through.'],
  ['get along with', 'three-word', 'hòa hợp với ai', '= get on (with)', 'She gets along well with her coworkers.'],
  ['get away with', 'three-word', 'thoát khỏi sự trừng phạt dù làm sai', '', 'You won’t get away with missing deadlines.'],
  ['get by (on)', 'three-word', 'xoay xở sống qua ngày với nguồn lực ít', '', 'Students learn to get by on a modest budget.'],
  ['get back to', 'three-word', 'liên hệ phản hồi lại với ai sau', '', 'Once I check inventory, I’ll get back to you.'],
  ['get down to', 'three-word', 'bắt tay vào làm việc nghiêm túc', '', 'Let’s get down to finalizing the Q4 budget.'],
  ['get rid of', 'three-word', 'loại bỏ, vứt bỏ', '= throw away / eliminate', 'Let’s get rid of outdated filing cabinets.'],
  ['get through / get through to', 'three-word', 'vượt qua kỳ thi (= pass) / liên lạc được qua điện thoại', '', 'I tried calling all day but couldn’t get through.'],
  ['live up to', 'three-word', 'xứng đáng với, đáp ứng kỳ vọng', '', 'The hotel lived up to its five-star reviews.'],
  ['look back on', 'three-word', 'nhớ lại, hồi tưởng lại quá khứ', '', 'We look back on our launch year proudly.'],
  ['look down on >< look up to', 'three-word', 'coi thường (= disrespect) >< kính trọng (= respect)', '', 'Don’t look down on anyone; look up to mentors.'],
  ['look forward to + V-ing', 'three-word', 'mong đợi điều gì', '= expect to V', 'I’m looking forward to meeting your team.'],
  ['put up with', 'three-word', 'chịu đựng', '= endure / tolerate', 'I can’t put up with constant delays anymore.'],
  ['run out (of)', 'three-word', 'dùng hết, cạn kiệt', '', 'We ran out of toner cartridges this morning.'],
  ['take sb up on sth', 'three-word', 'chấp nhận lời đề nghị của ai', '', 'I took Keith up on his offer to stay in London.'],
];

export const PHRASAL_VERBS_ENCYCLOPEDIA: PhrasalVerbEntry[] = RAW_PHRASAL_VERBS.map(
  ([phrase, group, meaningVi, synonyms, example]) => ({ phrase, group, meaningVi, synonyms, example })
);

// ============================================================================
// RELATIVE CLAUSES MASTER GUIDE (Batch 2 PDF 4 & 5)
// ============================================================================
export const RELATIVE_CLAUSE_RULES = {
  mustUseThat: [
    '1. Sau cụm danh từ vừa có NGƯỜI vừa có VẬT.',
    '2. Sau so sánh nhất (the + adj-est / the most + adj).',
    '3. Sau: all, every(thing), some(thing), any(thing), no(thing), very, only, none, first, last, much, little, neither, part.',
    '4. Sau đại từ nghi vấn who, what (Who is she that you say hello?).',
    '5. Trong câu chẻ nhấn mạnh: It is / was ... that ...',
    '6. Trong câu hỏi mở đầu bằng "which" (Which of the books that had pictures...?).',
    '7. Trong cấu trúc "It was not until ... that ...".',
  ],
  mustUseComma: [
    '1. Sau danh từ riêng (Peter, Hanoi, Mr. Brown) hoặc vật thể duy nhất (The sun, The moon).',
    '2. Sau đại từ chỉ định: this, that, these, those.',
    '3. Sau sở hữu: my, your, his, her, our, their, danh từ + ’s.',
    '4. Sau cụm danh từ đã xác định rõ (The girl with the red hat, ...).',
    '5. Khi ", which" thay thế cho CẢ MỆNH ĐỀ đứng trước (He passed his exam, which pleased his parents).',
    '6. Cụm số lượng: one / two / some / all / both / several / many / most + OF + whom / which / whose (lưu ý: nếu đã có "and/but" thì KHÔNG dùng whom/which).',
  ],
  examTraps: [
    'Trước THAT không có dấu phẩy và không có giới từ; trước WHO không có giới từ.',
    'Đã có WHEN / WHERE / WHY / WHOSE thì KHÔNG có giới từ đi kèm (the day ON which = the day WHEN; the place IN which = the place WHERE; the reason FOR which = the reason WHY).',
    'Giới từ WITHOUT không bao giờ đứng cuối câu (phải viết: "The woman without whom I can’t live...").',
    'Bẫy "I/We + think/believe/find" chen giữa: bỏ qua nó, chỉ xem phía sau là V (điền WHO) hay S+V (điền WHOM).',
    'Bẫy hòa hợp: "one of + Nnhiều + who + Vnhiều" vs "the ONLY one of + Nnhiều + who + Vít".',
    'Không dùng WHICH sau "such...as" / "the same...as" (We need such materials as can bear high heat).',
  ],
  reductionsAF: [
    { code: 'A', rule: 'Trước ĐTQH có "the first / second / last / only / unique / so sánh nhất"', result: 'Lược bỏ ĐTQH → TO + V_inf (chủ động) | TO + BE + PP (bị động). VD: Yuri Gagarin was the first man to fly into space.' },
    { code: 'B', rule: 'Sau ĐTQH là "be + PP" (bị động)', result: 'Lược bỏ ĐTQH + be, chỉ giữ lại PP. VD: The ideas presented in that book are interesting.' },
    { code: 'C', rule: 'Sau ĐTQH là động từ chủ động', result: 'Lược bỏ ĐTQH (+ be), chuyển động từ chính thành V-ing. VD: The man standing at the door is my uncle.' },
    { code: 'D', rule: 'Sau ĐTQH là S + V (ĐTQH làm tân ngữ, ko có dấu phẩy/giới từ trước)', result: 'Lược bỏ hoàn toàn who/whom/which/that. VD: The flight I wanted to travel on was fully booked.' },
    { code: 'E', rule: 'Sau ĐTQH có modal (have to/must/can/should) ở câu Here/There, have sth, chỉ mục đích', result: 'Rút thành (for sb) + TO + V_inf. VD: English is an important language for us to master.' },
    { code: 'F', rule: 'Thay bằng giới từ (sở hữu / trang phục / tuổi tác)', result: 'have → WITH/WITHOUT (Students with enough skills); wearing → IN (The man in dark glasses); tuổi → OF (A man of 30 years).' },
  ],
};

// ============================================================================
// SUBJECT-VERB AGREEMENT (Tables A-K) & 17 DUAL-MEANING NOUNS (Batch 2 PDF 6)
// ============================================================================
export const SVA_TABLES: { code: string; title: string; items: string; example: string }[] = [
  { code: 'A', title: '+ Nít + Vít', items: 'Each, Every, Almost every, More than one, One and a half, Each N and each N, No...and no..., (a) little, much, a great deal/amount of, Many a + Nít', example: 'Every man and every woman enjoys music. / Many a promise has been broken.' },
  { code: 'B', title: '+ Nnhiều + Vnhiều', items: '(a) few, fewer, many, a great many, a large/good number of, several, trousers, shoes, eyeglasses, scissors, jeans, shorts', example: 'A large number of applicants are waiting. / The trousers were bought yesterday.' },
  { code: 'C', title: '+ Nnhiều + Vít', items: 'One of, Every one of, Each of, The number of, A pair of', example: 'The number of subscribers has doubled. / This pair of scissors is sharp.' },
  { code: 'D', title: '+ Nnhiều + Vít / Vnhiều', items: 'None of, Neither of, Either of, Any of (trang trọng chuộng Vít; giao tiếp dùng cả hai)', example: 'Neither of the candidates is/are available today.' },
  { code: 'E–F', title: 'Uncountable (Vít) vs Always-Plural (Vnhiều)', items: 'Không đếm được: advice, information, equipment, furniture, luggage, baggage, machinery, merchandise, news, progress, stationery, traffic, weather. Luôn số nhiều: belongings, clothes, congratulations, contents, damages (tiền bồi thường), earnings, goods, outskirts, savings, surroundings, valuables, wages.', example: 'All lab equipment is calibrated weekly. / Company earnings have risen 14%.' },
  { code: 'G–H', title: 'Trường hợp đặc biệt (Tiền, Thời gian, Môn học, The + Adj)', items: 'Tiền/Khoảng cách/Thời gian/Đo lường/Tựa sách/V-ing đầu câu/Môn học (-ics) → Vít. The + Adj chỉ nhóm người (the unemployed, the elderly, the disabled) / Dân tộc (The Vietnamese) / Statistics (số liệu) → Vnhiều.', example: 'Ninety minutes is the time limit. / The unemployed need retraining.' },
  { code: 'I', title: 'Chia theo S1', items: 'as well as, together with, along with, accompanied by, in addition to, besides, including, no less than, rather than, except, like', example: 'The director, along with two analysts, is attending the summit.' },
  { code: 'J', title: 'Chia theo S2 (gần động từ nhất)', items: 'either...or, neither...nor, not only...but also, not...but, or, nor', example: 'Neither the manager nor the drivers were notified.' },
  { code: 'K', title: 'Phụ thuộc Danh từ liền kề sau động từ', items: 'There + be/stand/remain/exist/seem, Here, Enclosed, Included', example: 'Enclosed are the two signed invoices. / There seems to be a discrepancy.' },
];

export const DUAL_MEANING_NOUNS_17: { uncountable: string; countable: string }[] = [
  { uncountable: 'hair (mái tóc)', countable: 'a hair (1 sợi tóc)' },
  { uncountable: 'paper (giấy / chất liệu giấy)', countable: 'a paper (1 tờ báo = a newspaper / 1 tờ giấy)' },
  { uncountable: 'work (công việc = a job)', countable: 'a work (1 tác phẩm) · works (nhà máy, công trình)' },
  { uncountable: 'room (không gian, chỗ trống)', countable: 'a room (1 căn phòng)' },
  { uncountable: 'business (kinh doanh, giao dịch)', countable: 'a business (1 công ty = a company)' },
  { uncountable: 'space (không gian)', countable: 'a space (1 khoảng trống / chỗ đỗ)' },
  { uncountable: 'experience (kinh nghiệm chung)', countable: 'an experience (1 trải nghiệm cụ thể)' },
  { uncountable: 'time (thời gian)', countable: 'a time (1 lần)' },
  { uncountable: 'advertising (ngành/sự quảng cáo)', countable: 'an advertisement (1 mẩu quảng cáo cụ thể)' },
  { uncountable: 'iron / wood (sắt / gỗ chất liệu)', countable: 'an iron (1 bàn ủi) / a wood (1 khu rừng)' },
  { uncountable: 'help (sự giúp đỡ)', countable: 'a help (1 người/vật hữu ích)' },
  { uncountable: 'toast (bánh mì nướng)', countable: 'a toast (1 lời nâng cốc chúc mừng)' },
  { uncountable: 'water / quarter / minute / letter / scale', countable: 'waters (vùng biển) / quarters (trụ sở) / minutes (biên bản họp!) / letters (văn chương) / scales (cái cân)' },
];

// ============================================================================
// ARTICLES A / AN / THE MASTER GUIDE (Batch 2 PDF 7 & 8)
// ============================================================================
export const ARTICLES_MASTER_GUIDE = {
  aVsAnExceptions: [
    { group: 'Dùng A dù viết bắt đầu bằng nguyên âm (phát âm phụ âm /j/ hoặc /w/)', examples: 'a university, a uniform, a union, a useful book, a UFO, a European, a one-way street, a one-pound coin' },
    { group: 'Dùng AN dù viết bắt đầu bằng phụ âm (h câm hoặc viết tắt phát âm nguyên âm)', examples: 'an hour, an honest man, an heir, an MP3, an MBA, an MC, an S.O.S signal, an X-ray, an FBI agent' },
  ],
  geographyWithThe: [
    'Quốc gia có State / Kingdom / Republic / Union hoặc số nhiều: the USA, the UK, the Czech Republic, the Philippines, the Netherlands.',
    'Biển, đại dương, sông, kênh đào: the Pacific Ocean, the Red Sea, the Mekong River, the Suez Canal.',
    'Sa mạc, dãy núi, quần đảo, nhóm hồ số nhiều: the Sahara, the Alps, the Himalayas, the Hawaiian Islands, the Great Lakes.',
    'Khách sạn, bảo tàng, thư viện, công trình nổi tiếng, tờ báo, nhạc cụ, tổ chức: the Grand Hotel, the British Museum, the White House, the Times, play the piano, the UNESCO.',
  ],
  geographyNoThe: [
    'Lục địa, quốc gia đơn, tiểu bang, thành phố: Asia, Vietnam, Japan, Hanoi, Texas, California.',
    'Đảo đơn, hồ đơn, đỉnh núi đơn: Cat Ba Island, Hoan Kiem Lake, Mount Everest, Mount Fuji.',
    'Đường phố, công viên, quảng trường: Fifth Avenue, Oxford Street, Hyde Park, Times Square.',
    'Sân bay, nhà ga, trường đại học 2 từ có tên riêng đầu, công ty, hãng bay: Kennedy Airport, Victoria Station, Oxford University, Apple, Sony.',
    'Thể thao, môn học, bữa ăn chung, phương tiện đi với BY: play tennis, Mathematics, have breakfast, by train / by bus / by email.',
  ],
  nuancePairs: [
    { withThe: 'go to the school / hospital / prison (đến đó có việc / thăm ai)', withoutThe: 'go to school / hospital / prison (đúng mục đích: đi học / khám bệnh / đi tù)' },
    { withThe: 'at/in the office (tại văn phòng làm việc)', withoutThe: 'in office >< out of office (đang đương chức >< thôi giữ chức)' },
    { withThe: 'by the sea (gần biển) / at the seaside (nghỉ mát)', withoutThe: 'at sea (đang lênh đênh trên biển khơi)' },
    { withThe: 'the television / on the TV (cái máy tivi vật lý)', withoutThe: 'watch television / on TV (chương trình truyền hình)' },
    { withThe: 'the last month (khoảng 30 ngày gần nhất tới hiện tại)', withoutThe: 'last month (mốc tháng trước đó)' },
    { withThe: 'the University of London / the Open University', withoutThe: 'London University / Oxford University' },
  ],
};
