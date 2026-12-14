import { DifficultyLevel, ToeicQuestion } from '../types';

// ============================================================================
// PART 5: INCOMPLETE SENTENCES (30 Official Questions: Q101–Q130)
// ============================================================================

const PART5_RAW: [string, DifficultyLevel, string, string, [string, string, string, string], number, string][] = [
  ['r-p5-1', 'beginner', 'Word Position', 'All employees must submit _______ annual self-evaluation forms by December 10.', ['they', 'them', 'their', 'theirs'], 2, 'Trước cụm danh từ "annual self-evaluation forms" cần tính từ sở hữu -> "their".'],
  ['r-p5-2', 'beginner', 'Tenses', 'The regional distribution center _______ over 12,000 parcels every weekday.', ['process', 'processes', 'processing', 'processed'], 1, '"Every weekday" -> Hiện tại đơn; chủ ngữ số ít "center" -> "processes".'],
  ['r-p5-3', 'beginner', 'Prepositions', '_______ the heavy snowfall, all morning commuter trains operated on schedule.', ['Although', 'Despite', 'Because', 'While'], 1, 'Theo sau là cụm danh từ "the heavy snowfall" mang nghĩa tương phản -> giới từ "Despite".'],
  ['r-p5-4', 'beginner', 'Parts of Speech', 'Ms. Sato delivered a remarkably _______ keynote speech on green logistics.', ['persuade', 'persuasion', 'persuasive', 'persuasively'], 2, 'Giữa trạng từ "remarkably" và danh từ "keynote speech" cần tính từ -> "persuasive".'],
  ['r-p5-5', 'intermediate', 'Tenses', 'By the end of next quarter, Horizon Air _______ twenty new fuel-efficient aircraft.', ['will acquire', 'will have acquired', 'acquired', 'has acquired'], 1, '"By the end of next quarter" -> Tương lai hoàn thành "will have acquired".'],
  ['r-p5-6', 'intermediate', 'Word Position', 'The revised software _______ reduces the time needed to reconcile monthly invoices.', ['significant', 'significance', 'significantly', 'signify'], 2, 'Đứng trước động từ thường "reduces" cần trạng từ bổ nghĩa -> "significantly".'],
  ['r-p5-7', 'intermediate', 'Prepositions', 'Refund requests must be filed _______ fourteen days of the original purchase date.', ['until', 'within', 'among', 'along'], 1, '"Within + khoảng thời gian" = trong vòng 14 ngày.'],
  ['r-p5-8', 'beginner', 'Passive Voice', 'All laboratory equipment must _______ before the safety inspector arrives.', ['calibrate', 'be calibrated', 'calibrating', 'calibrated'], 1, 'Chủ ngữ vật "equipment" + không có tân ngữ sau -> bị động với modal: "be calibrated".'],
  ['r-p5-9', 'intermediate', 'Vocabulary', 'To remain _______ in the European market, the firm lowered its subscription fees.', ['competitive', 'competingly', 'competition', 'competitor'], 0, 'Sau linking verb "remain" dùng tính từ -> "competitive".'],
  ['r-p5-10', 'intermediate', 'Conjunctions', 'Customers may redeem the voucher _______ online or at any participating retail store.', ['both', 'neither', 'either', 'whether'], 2, 'Phía sau có "or" -> cặp liên từ tương quan "either ... or".'],
  ['r-p5-11', 'advanced', 'Subjunctive', 'The safety board recommended that every driver _______ a refresher course annually.', ['takes', 'take', 'took', 'taking'], 1, 'Thức giả định: "recommended that + S + V_inf" -> "take".'],
  ['r-p5-12', 'intermediate', 'Relative Clauses', 'We partnered with a packaging supplier _______ facilities run entirely on wind power.', ['who', 'which', 'whose', 'whom'], 2, 'Sau chỗ trống là danh từ "facilities" thuộc sở hữu của nhà cung cấp -> "whose".'],
  ['r-p5-13', 'beginner', 'Gerunds', 'Our hospitality staff is committed to _______ prompt and courteous assistance.', ['provide', 'providing', 'provided', 'provision'], 1, 'Cụm cố định "be committed to + V-ing" -> "providing".'],
  ['r-p5-14', 'intermediate', 'Subject-Verb Agreement', 'The number of remote job applications _______ tripled over the past eighteen months.', ['have', 'has', 'are', 'were'], 1, '"The number of + N số nhiều" chia động từ số ít -> "has".'],
  ['r-p5-15', 'advanced', 'Conditionals', '_______ you experience any technical difficulties during setup, call our 24/7 helpline.', ['Should', 'Had', 'Were', 'Did'], 0, 'Đảo ngữ câu điều kiện loại 1: "Should + S + V_inf" = Nếu bạn gặp...'],
  ['r-p5-16', 'intermediate', 'Word Formation', 'We sincerely appreciate your _______ response to our compliance questionnaire.', ['time', 'timely', 'timing', 'timed'], 1, '"Timely" là tính từ mang nghĩa "kịp thời", bổ nghĩa cho "response".'],
  ['r-p5-17', 'beginner', 'Comparison', 'The upgraded acoustic panels make the studio _______ quieter than before.', ['very', 'much', 'too', 'so'], 1, 'Nhấn mạnh so sánh hơn ("quieter") dùng "much", không dùng "very".'],
  ['r-p5-18', 'intermediate', 'Participles', '_______ in 2004, Pacific Roasters now supplies over three hundred cafés nationwide.', ['Founding', 'Founded', 'Found', 'To found'], 1, 'Rút gọn mệnh đề bị động ("Which was founded in 2004") -> "Founded".'],
  ['r-p5-19', 'beginner', 'TOEIC Patterns', 'Full-time staff members become _______ for dental coverage after ninety days.', ['eligible', 'eligibility', 'eligibly', 'elect'], 0, 'Cụm cố định "be eligible for" (đủ điều kiện hưởng...).'],
  ['r-p5-20', 'advanced', 'Inversion', 'Not only _______ the delivery deadline, but the contractor also cut material waste by 15%.', ['they met', 'did they meet', 'they did meet', 'met they'], 1, '"Not only" đứng đầu câu -> đảo ngữ "did they meet".'],
  ['r-p5-21', 'intermediate', 'Phrasal Verbs', 'Due to a sudden storm, organizers had to _______ the outdoor charity concert.', ['call off', 'carry out', 'fill out', 'look into'], 0, '"Call off" = hủy bỏ (= cancel).'],
  ['r-p5-22', 'beginner', 'Infinitives', 'Management encourages all department leads _______ next month’s leadership workshop.', ['attend', 'attending', 'to attend', 'attended'], 2, 'Cấu trúc "encourage + O + to V" -> "to attend".'],
  ['r-p5-23', 'intermediate', 'Prepositions', 'All travel reimbursements are issued in _______ with the corporate expense handbook.', ['accordance', 'addition', 'behalf', 'charge'], 0, 'Cụm cố định "in accordance with" = tuân thủ theo.'],
  ['r-p5-24', 'advanced', 'Comparison', 'For _______ details about wholesale pricing tiers, please review Appendix B.', ['farther', 'further', 'farthest', 'furthest'], 1, '"Further" = thêm nữa (thông tin chi tiết thêm).'],
  ['r-p5-25', 'intermediate', 'Tenses', 'Ever since the branch moved near Central Station, daily sales _______ steadily.', ['grow', 'grew', 'have grown', 'will grow'], 2, 'Mệnh đề "Ever since + Past Simple" -> mệnh đề chính chia Hiện tại hoàn thành "have grown".'],
  ['r-p5-26', 'beginner', 'Vocabulary', 'Please retain your original store _______ in case you wish to exchange an item.', ['receipt', 'recipe', 'reception', 'recipient'], 0, '"Receipt" = biên lai mua hàng để đổi trả.'],
  ['r-p5-27', 'intermediate', 'Verb Patterns', 'Before opening day, the owners had the entire dining hall _______ by local artisans.', ['repaint', 'repainted', 'repainting', 'to repaint'], 1, 'Thể cầu khiến bị động: "have + vật + V3/ed" -> "repainted".'],
  ['r-p5-28', 'advanced', 'Conjunctions', '_______ the contract is countersigned by both executives, production cannot begin.', ['Unless', 'Despite', 'Without', 'Except'], 0, 'Theo sau là mệnh đề mang nghĩa "Trừ khi..." -> "Unless".'],
  ['r-p5-29', 'intermediate', 'Vocabulary', 'The engineering team identified a minor _______ in the prototype’s cooling valve.', ['malfunction', 'merchandise', 'memorandum', 'milestone'], 0, '"Malfunction" = sự trục trặc kỹ thuật (của van làm mát).'],
  ['r-p5-30', 'advanced', 'Parallelism', 'The internship involves drafting press releases, analyzing traffic data, and _______ client webinars.', ['coordinate', 'coordinated', 'coordinating', 'to coordinate'], 2, 'Cấu trúc song song: "drafting..., analyzing..., and coordinating...".'],
];

export const PART5_QUESTIONS: ToeicQuestion[] = PART5_RAW.map(
  ([id, difficulty, topicTag, prompt, options, correctIndex, explanationVi], idx) => ({
    id,
    part: 5,
    section: 'reading',
    number: 101 + idx,
    difficulty,
    topicTag,
    prompt,
    options,
    correctIndex,
    explanationVi,
  })
);

// ============================================================================
// PART 6: TEXT COMPLETION (4 Passages × 4 Blanks = 16 Official Questions: Q131–Q146)
// ============================================================================

interface Part6SetSpec {
  groupId: string;
  title: string;
  topicTag: string;
  difficulty: DifficultyLevel;
  passageType: 'email' | 'notice' | 'memo' | 'advertisement';
  subtitle: string;
  body: string;
  questions: {
    prompt: string;
    options: [string, string, string, string];
    correctIndex: number;
    explanationVi: string;
  }[];
}

const PART6_SETS: Part6SetSpec[] = [
  {
    groupId: 'p6-set-1',
    title: 'Memo: Office Printer Upgrade & Badge Printing',
    topicTag: 'Office',
    difficulty: 'beginner',
    passageType: 'memo',
    subtitle: 'To: All Staff | From: IT Operations | Date: May 4 | Subject: Multifunction Printer Upgrade',
    body: `Next Tuesday, May 12, IT Operations will replace the aging printers on the third and fourth floors with high-efficiency laser units. The new machines support double-sided color printing and secure badge-tap release, which will [131] paper waste across the building.

Installation will take place between 7:00 A.M. and 9:30 A.M. [132], employees who need urgent printouts during that window should use the backup station in the second-floor mailroom.

[133]. Simply tap your existing employee ID badge on the reader to link your account automatically. If you encounter any setup issues, please submit a ticket through the IT portal so a technician can assist you [134].`,
    questions: [
      { prompt: 'Select the best option for blank [131]:', options: ['reduce', 'reduces', 'reducing', 'reduction'], correctIndex: 0, explanationVi: 'Sau "will" cần động từ nguyên mẫu -> "reduce".' },
      { prompt: 'Select the best option for blank [132]:', options: ['Therefore', 'Although', 'Despite', 'Unless'], correctIndex: 0, explanationVi: 'Trạng từ liên kết mở đầu câu chỉ kết quả ("Vì vậy, nhân viên cần in gấp...") -> "Therefore".' },
      { prompt: 'Select the best sentence for blank [133]:', options: ['No additional software installation is required on your workstation.', 'The cafeteria menu will also change next month.', 'All old paper invoices were shredded yesterday.', 'Please return your badge when visiting the warehouse.'], correctIndex: 0, explanationVi: 'Câu sau hướng dẫn chỉ cần chạm thẻ để liên kết tự động -> câu [133] giới thiệu không cần cài phần mềm bổ sung.' },
      { prompt: 'Select the best option for blank [134]:', options: ['prompt', 'promptly', 'promptness', 'prompted'], correctIndex: 1, explanationVi: 'Bổ nghĩa cho động từ "assist" -> trạng từ "promptly".' },
    ],
  },
  {
    groupId: 'p6-set-2',
    title: 'Email: Loyalty Program Changes at Veridian Hotels',
    topicTag: 'Hotels',
    difficulty: 'intermediate',
    passageType: 'email',
    subtitle: 'To: Valued Guest | From: Veridian Rewards Team | Subject: Enhanced Benefits Starting July 1',
    body: `Dear Ms. Laurent,

Thank you for being a loyal Veridian Rewards member for the past four years. Beginning July 1, we are introducing several [135] perks designed to make your business travel even smoother.

Gold and Platinum members will now enjoy complimentary high-speed fiber Wi-Fi and guaranteed 2:00 P.M. checkout at all sixty partner properties. [136]. In addition, reward points will no longer expire as long as your account [137] active once every twenty-four months.

To explore the complete list of participating destinations, log in to your member dashboard [138] any time.`,
    questions: [
      { prompt: 'Select the best option for blank [135]:', options: ['excite', 'exciting', 'excited', 'excitement'], correctIndex: 1, explanationVi: 'Tính từ mô tả tính chất của "perks" (quyền lợi hấp dẫn) -> "exciting".' },
      { prompt: 'Select the best sentence for blank [136]:', options: ['The hotel lobby underwent painting in 2021.', 'You can also redeem points directly toward airport car transfers.', 'Please notify housekeeping if you need extra towels.', 'Our Seattle branch closed briefly for a storm.'], correctIndex: 1, explanationVi: 'Đoạn văn liệt kê quyền lợi mới cho hội viên -> câu bổ sung cách đổi điểm đặt xe sân bay phù hợp mạch văn.' },
      { prompt: 'Select the best option for blank [137]:', options: ['remain', 'remains', 'remained', 'will remain'], correctIndex: 1, explanationVi: 'Mệnh đề điều kiện "as long as" chia Hiện tại đơn; chủ ngữ số ít "your account" -> "remains".' },
      { prompt: 'Select the best option for blank [138]:', options: ['at', 'on', 'between', 'into'], correctIndex: 0, explanationVi: 'Cụm cố định "at any time" (bất cứ lúc nào).' },
    ],
  },
  {
    groupId: 'p6-set-3',
    title: 'Notice: Annual Green Logistics Expo Registration',
    topicTag: 'Business English',
    difficulty: 'intermediate',
    passageType: 'notice',
    subtitle: 'Pacific Trade Center | October 18–20 | Exhibitor & Delegate Notice',
    body: `Registration is now open for the 14th Annual Green Logistics Expo, bringing together over 2,500 supply-chain directors, fleet managers, and clean-tech founders. Attendees who register before August 31 will qualify for a 20% early-bird [139] on all-access passes.

This year’s exhibition hall features a live autonomous-forklift demonstration zone as well as twelve hands-on workshops. [140]. Space in each workshop is strictly limited to forty participants, so we advise [141] your seat early through the event app.

For group bookings of five or more delegates, please contact our registration desk [142] a custom corporate invoice.`,
    questions: [
      { prompt: 'Select the best option for blank [139]:', options: ['discount', 'discounted', 'discounting', 'discounts'], correctIndex: 0, explanationVi: 'Sau "a 20% early-bird" cần danh từ số ít -> "discount".' },
      { prompt: 'Select the best sentence for blank [140]:', options: ['Topics range from cold-chain electrification to AI route optimization.', 'The trade center café serves lunch until two o’clock.', 'Last year’s weather was unusually warm in October.', 'Parking tickets must be paid in cash only.'], correctIndex: 0, explanationVi: 'Câu trước nhắc đến 12 hội thảo thực hành -> câu [140] nêu chi tiết chủ đề các hội thảo.' },
      { prompt: 'Select the best option for blank [141]:', options: ['reserve', 'reserving', 'reserved', 'reservation'], correctIndex: 1, explanationVi: 'Cấu trúc "advise + V-ing" (khi không có tân ngữ chỉ người phía sau) -> "reserving".' },
      { prompt: 'Select the best option for blank [142]:', options: ['request', 'to request', 'requested', 'requesting'], correctIndex: 1, explanationVi: 'Diễn tả mục đích "liên hệ... để yêu cầu hóa đơn doanh nghiệp" -> "to request".' },
    ],
  },
  {
    groupId: 'p6-set-4',
    title: 'Advertisement: ClearSound Studio Headphones',
    topicTag: 'Marketing',
    difficulty: 'advanced',
    passageType: 'advertisement',
    subtitle: 'Engineered for Deep Focus — Wherever You Work',
    body: `Whether you are preparing a board presentation on a crowded flight or joining a video call from a busy café, ClearSound Pro headphones deliver unmatched clarity. Equipped with adaptive noise cancellation, the headset blocks up to 96% of ambient sound [143] preserving natural voice tones.

A single fifteen-minute charge provides six hours of continuous playback, and the lightweight memory-foam ear cushions ensure all-day comfort. [144].

ClearSound Pro is now [145] at authorized electronics retailers nationwide and online at clearsound.com. Order before Sunday midnight to receive a hard-shell travel case [146] no extra charge.`,
    questions: [
      { prompt: 'Select the best option for blank [143]:', options: ['while', 'during', 'despite', 'because of'], correctIndex: 0, explanationVi: 'Rút gọn mệnh đề cùng chủ ngữ "while + V-ing" (trong khi vẫn giữ nguyên...).' },
      { prompt: 'Select the best sentence for blank [144]:', options: ['Moreover, dual-device Bluetooth lets you switch effortlessly between your laptop and phone.', 'Our warehouse recently moved to a larger industrial park.', 'Battery recycling bins are placed near city libraries.', 'The company was founded by two accountants in 1995.'], correctIndex: 0, explanationVi: 'Đoạn quảng cáo liệt kê tính năng sản phẩm -> "Moreover, dual-device Bluetooth..." nối mạch tự nhiên nhất.' },
      { prompt: 'Select the best option for blank [145]:', options: ['availability', 'available', 'availably', 'avail'], correctIndex: 1, explanationVi: 'Sau "is now" cần tính từ -> "available" (có sẵn bày bán).' },
      { prompt: 'Select the best option for blank [146]:', options: ['at', 'on', 'with', 'in'], correctIndex: 0, explanationVi: 'Cụm cố định "at no extra charge" (không tính thêm phí).' },
    ],
  },
];

export const PART6_QUESTIONS: ToeicQuestion[] = PART6_SETS.flatMap((set, setIdx) =>
  set.questions.map((q, qIdx) => ({
    id: `r-p6-${setIdx + 1}-${qIdx + 1}`,
    part: 6 as const,
    section: 'reading' as const,
    number: 131 + setIdx * 4 + qIdx,
    difficulty: set.difficulty,
    topicTag: set.topicTag,
    groupId: set.groupId,
    groupTitle: set.title,
    passages: [
      {
        label: 'Passage',
        type: set.passageType,
        title: set.title,
        subtitle: set.subtitle,
        body: set.body,
      },
    ],
    prompt: q.prompt,
    options: q.options,
    correctIndex: q.correctIndex,
    explanationVi: q.explanationVi,
  }))
);

// ============================================================================
// PART 7: READING COMPREHENSION (54 Official Questions: Q147–Q200)
// Includes Single Passages (Q147–Q175), Double Passages (Q176–Q185), Triple Passages (Q186–Q200)
// ============================================================================

interface Part7SetSpec {
  groupId: string;
  title: string;
  topicTag: string;
  difficulty: DifficultyLevel;
  passages: {
    label?: string;
    type: 'email' | 'notice' | 'article' | 'memo' | 'advertisement' | 'form' | 'chat' | 'letter' | 'schedule';
    title: string;
    subtitle?: string;
    body: string;
  }[];
  questions: {
    prompt: string;
    options: [string, string, string, string];
    correctIndex: number;
    explanationVi: string;
  }[];
}

const PART7_SETS: Part7SetSpec[] = [
  // --- SINGLE PASSAGES (29 questions: Q147-Q175) ---
  {
    groupId: 'p7-s1',
    title: 'Notice: Building Elevator Maintenance',
    topicTag: 'Office',
    difficulty: 'beginner',
    passages: [
      {
        type: 'notice',
        title: 'NOTICE TO ALL HARBOR TOWER TENANTS',
        subtitle: 'Building Management Office — June 2',
        body: `Beginning Saturday, June 6 at 8:00 A.M., technicians from Summit Lift Corp. will modernize the control panels on Elevators 3 and 4. Work will continue through Sunday, June 7 at 6:00 P.M.

During this weekend period, Elevators 1 and 2 will remain fully operational, and the freight elevator will be unlocked for staff moving equipment. Regular Monday morning service will not be affected. Please direct urgent accessibility requests to Building Security at ext. 110.`,
      },
    ],
    questions: [
      { prompt: 'What is the purpose of this notice?', options: ['To announce new office rent rates', 'To inform tenants about weekend elevator upgrades', 'To hire security officers', 'To report an elevator accident'], correctIndex: 1, explanationVi: 'Thông báo về việc nâng cấp bảng điều khiển thang máy 3 & 4 vào cuối tuần 6–7/6.' },
      { prompt: 'Which elevators will remain in service during the work?', options: ['Elevators 3 and 4 only', 'All four passenger elevators', 'Elevators 1, 2, and the freight elevator', 'None of the elevators'], correctIndex: 2, explanationVi: 'Thang máy 1 & 2 vẫn hoạt động bình thường, kèm thang chở hàng được mở khóa.' },
      { prompt: 'When will normal service resume for all elevators?', options: ['Saturday evening', 'Sunday at noon', 'Monday morning', 'Tuesday afternoon'], correctIndex: 2, explanationVi: 'Công việc xong 6 giờ chiều Chủ Nhật và dịch vụ sáng thứ Hai không bị ảnh hưởng.' },
    ],
  },
  {
    groupId: 'p7-s2',
    title: 'Team Chat: Product Launch Preparation',
    topicTag: 'Technology',
    difficulty: 'beginner',
    passages: [
      {
        type: 'chat',
        title: '#launch-ops — Internal Team Chat',
        subtitle: 'Participants: Mina Park, Owen Reed, Tariq Hassan',
        body: `Mina Park (10:04 A.M.): Morning team! Did the press kit PDF pass legal review yet?
Owen Reed (10:06 A.M.): Just got the green light from Elena in Legal. I’m uploading the final version to our media portal now.
Tariq Hassan (10:09 A.M.): Awesome. Quick heads-up—the demo server latency spiked slightly during our European load test. I’m spinning up two extra nodes in Frankfurt before tomorrow’s live stream.
Mina Park (10:12 A.M.): Good catch, Tariq! Let’s run a full dry run at 2:30 P.M. once the Frankfurt nodes are active.
Owen Reed (10:14 A.M.): Count me in. I’ll invite the regional marketing leads to observe.`,
      },
    ],
    questions: [
      { prompt: 'What did Owen Reed just receive?', options: ['Extra server hardware', 'Legal approval for the press kit', 'Attendance numbers from Europe', 'A new livestream camera'], correctIndex: 1, explanationVi: 'Owen nói vừa nhận được "green light" (chấp thuận) từ Elena ở phòng Pháp chế cho bộ tài liệu báo chí.' },
      { prompt: 'Why is Tariq adding servers in Frankfurt?', options: ['To store legal contracts', 'To fix latency spikes seen during load testing', 'To replace a damaged hard drive', 'To reduce monthly hosting fees'], correctIndex: 1, explanationVi: 'Độ trễ máy chủ demo tăng cao khi thử tải châu Âu nên anh bổ sung thêm 2 node tại Frankfurt.' },
      { prompt: 'What does Mina mean by "Good catch" at 10:12 A.M.?', options: ['Tariq won a company award.', 'Tariq spotted and addressed an important technical issue in time.', 'Tariq caught an early flight to Germany.', 'Tariq finalized the press release quickly.'], correctIndex: 1, explanationVi: '"Good catch" khen ngợi Tariq đã kịp thời phát hiện và xử lý lỗi kỹ thuật trước buổi livestream.' },
    ],
  },
  {
    groupId: 'p7-s3',
    title: 'Article: Local Roastery Expands into Cold-Brew Cans',
    topicTag: 'Business English',
    difficulty: 'intermediate',
    passages: [
      {
        type: 'article',
        title: 'Cascade Roasters Launches Canned Cold-Brew Line',
        subtitle: 'Portland Business Chronicle — April 19',
        body: `PORTLAND — After twelve years operating six neighborhood coffee shops, Cascade Roasters is entering grocery retail with a line of ready-to-drink canned cold-brew coffees. Founder Naomi Sato explained that wholesale demand from regional supermarkets accelerated the decision.

To support production, Cascade leased a 14,000-square-foot bottling facility near the riverfront and hired eighteen full-time technicians. Unlike many competitors that rely on sugar syrups, Cascade’s three launch flavors—Classic Black, Oat Vanilla, and Cardamom Spice—use zero added sweeteners. The cans will debut across ninety Northwest grocery stores on May 15, with online subscription boxes following in July.`,
      },
    ],
    questions: [
      { prompt: 'What is the main topic of the article?', options: ['A coffee shop closing six branches', 'A roastery expanding into canned retail beverages', 'A shortage of organic coffee beans', 'New food labeling regulations in Portland'], correctIndex: 1, explanationVi: 'Bài báo đưa tin Cascade Roasters mở rộng sang bán lẻ siêu thị với dòng cà phê ủ lạnh đóng lon.' },
      { prompt: 'How does Cascade distinguish its canned drinks from competitors?', options: ['They are sold exclusively online.', 'They contain no added sweeteners.', 'They are brewed in glass bottles.', 'They include free café coupons.'], correctIndex: 1, explanationVi: 'Khác với đối thủ dùng siro đường, sản phẩm của Cascade không thêm chất tạo ngọt ("zero added sweeteners").' },
      { prompt: 'What is scheduled to happen in July?', options: ['The riverfront plant will open.', 'Ninety stores will stock the cans.', 'Online subscription boxes will launch.', 'A seventh coffee shop will open.'], correctIndex: 2, explanationVi: 'Hộp đăng ký đặt hàng trực tuyến sẽ ra mắt vào tháng Bảy.' },
    ],
  },
  {
    groupId: 'p7-s4',
    title: 'Email: Corporate Volunteer Day Registration',
    topicTag: 'Recruitment',
    difficulty: 'beginner',
    passages: [
      {
        type: 'email',
        title: 'Annual Community Impact Day — Sign Up by Friday',
        subtitle: 'From: Community Relations | To: All Employees | Date: September 8',
        body: `Dear Colleagues,

Our annual Community Impact Day returns on Friday, September 25! All full-time and part-time employees receive a paid volunteer day to participate in one of three local projects:
• Riverbank Tree Planting (9:00 A.M. – 1:00 P.M., shuttle departs HQ at 8:30 A.M.)
• Food Bank Sorting & Packing (10:00 A.M. – 2:00 P.M., downtown warehouse)
• Youth Career Resume Clinic (1:00 P.M. – 4:00 P.M., City Library Annex)

Every volunteer will receive a commemorative cotton T-shirt and a boxed lunch catered by Harvest Kitchen. Please select your preferred project and shirt size on the intranet portal no later than September 14.`,
      },
    ],
    questions: [
      { prompt: 'Who is eligible to take the paid volunteer day?', options: ['Managers only', 'Full-time staff only', 'Both full-time and part-time employees', 'New hires only'], correctIndex: 2, explanationVi: 'Cả nhân viên toàn thời gian và bán thời gian đều nhận ngày tình nguyện hưởng lương.' },
      { prompt: 'Which activity includes shuttle transportation from headquarters?', options: ['Food Bank Sorting & Packing', 'Riverbank Tree Planting', 'Youth Career Resume Clinic', 'All three projects'], correctIndex: 1, explanationVi: 'Chỉ dự án trồng cây ven sông ghi chú có xe trung chuyển khởi hành từ trụ sở lúc 8:30 sáng.' },
      { prompt: 'What is the registration deadline?', options: ['September 8', 'September 14', 'September 20', 'September 25'], correctIndex: 1, explanationVi: 'Chọn dự án và cỡ áo chậm nhất ngày 14 tháng 9.' },
    ],
  },
  {
    groupId: 'p7-s5',
    title: 'Order Form & Policy: Custom Conference Banners',
    topicTag: 'Marketing',
    difficulty: 'intermediate',
    passages: [
      {
        type: 'form',
        title: 'PRECISION PRINT STUDIO — COMMERCIAL ORDER POLICY',
        subtitle: 'Standard Turnaround: 4 Business Days | Rush Service (48 Hours): +25% Fee',
        body: `Artwork Guidelines: Upload print-ready PDF or vector EPS files at 300 DPI minimum. Fonts must be outlined prior to submission to avoid substitution errors.

Proofing & Revisions: Every order includes one complimentary digital proof emailed within 6 business hours. Additional revision rounds are billed at $35 per proof. Production begins only after written proof approval is logged.

Shipping & Pickup: Free local courier delivery is included on orders above $400. Orders below $400 incur a flat $25 delivery fee or may be collected free of charge at our Midtown print desk Monday–Friday, 8:30 A.M.–6:00 P.M.`,
      },
    ],
    questions: [
      { prompt: 'How much extra does 48-hour rush production cost?', options: ['$25 flat fee', '$35 per proof', '25% of the order total', 'It is complimentary'], correctIndex: 2, explanationVi: 'Dịch vụ gấp 48 giờ tính phụ phí +25%.' },
      { prompt: 'When does printing actually begin?', options: ['Immediately upon file upload', 'After written approval of the digital proof', 'Six hours after payment', 'On the following Monday'], correctIndex: 1, explanationVi: 'Sản xuất chỉ bắt đầu sau khi khách phê duyệt bản in thử bằng văn bản.' },
      { prompt: 'How can a client with a $280 order avoid the $25 delivery fee?', options: ['Order rush service', 'Pick up the order at the Midtown print desk', 'Submit an EPS file', 'Request only one digital proof'], correctIndex: 1, explanationVi: 'Đơn dưới $400 có thể nhận miễn phí tại quầy Midtown từ thứ Hai đến thứ Sáu.' },
    ],
  },
  {
    groupId: 'p7-s6',
    title: 'Schedule: Annual FinTech Innovation Forum',
    topicTag: 'Meetings',
    difficulty: 'intermediate',
    passages: [
      {
        type: 'schedule',
        title: 'DAY 1 PROGRAM — FINTECH INNOVATION FORUM (GRAND PAVILION)',
        subtitle: 'Thursday, November 12',
        body: `08:30 – 09:15 | Badge Pickup & Coffee (Atrium)
09:15 – 10:15 | Opening Keynote: Real-Time Cross-Border Settlement — Dr. Lin Mei (Main Hall)
10:30 – 11:45 | Panel A: AI Fraud Detection (Room 201) / Panel B: Open Banking APIs (Room 204)
12:00 – 13:15 | Hosted Networking Luncheon (Harbor Terrace — Gold & Full-Access Badges)
13:30 – 15:00 | Startup Pitch Showcase — 8 Seed-Stage Finalists (Main Hall)
15:15 – 16:30 | Fireside Chat: Regulatory Sandboxes in Asia (Main Hall)
Note: Live simultaneous translation into Japanese, Korean, and Vietnamese is available via the Forum App for all Main Hall sessions.`,
      },
    ],
    questions: [
      { prompt: 'Which sessions offer simultaneous translation through the Forum App?', options: ['All breakout panels', 'Main Hall sessions only', 'The networking luncheon', 'Morning sessions only'], correctIndex: 1, explanationVi: 'Ghi chú cuối lịch trình nêu rõ dịch song song có sẵn cho mọi phiên tại Main Hall.' },
      { prompt: 'Where should attendees go at 10:30 A.M. to learn about Open Banking APIs?', options: ['Main Hall', 'Room 201', 'Room 204', 'Harbor Terrace'], correctIndex: 2, explanationVi: 'Panel B về Open Banking APIs diễn ra tại Room 204.' },
      { prompt: 'Who can attend the Hosted Networking Luncheon?', options: ['Only startup finalists', 'Gold and Full-Access badge holders', 'Keynote speakers only', 'Anyone visiting the Atrium'], correctIndex: 1, explanationVi: 'Bữa trưa kết nối dành cho người có thẻ Gold và Full-Access.' },
    ],
  },
  {
    groupId: 'p7-s7',
    title: 'Letter: Relocation of Meridian Dental Studio',
    topicTag: 'Customer Service',
    difficulty: 'beginner',
    passages: [
      {
        type: 'letter',
        title: 'We Are Moving to a Brighter, Expanded Clinic!',
        subtitle: 'Meridian Dental Studio — March 1',
        body: `Dear Valued Patient,

After nine wonderful years on Pine Street, Meridian Dental Studio is relocating just three blocks east to 420 Maple Plaza, Suite 300, effective April 1. Our new space doubles the number of treatment suites, features digital 3D imaging equipment, and offers validated underground parking for all patients.

Please rest assured that our phone number, dentists, and accepted insurance plans remain unchanged. Any appointment already booked for April or later will automatically take place at the Maple Plaza address. To celebrate our opening, every patient visiting in April will receive a complimentary travel dental-care kit.`,
      },
    ],
    questions: [
      { prompt: 'What is one advantage of the new clinic location?', options: ['Lower dental insurance premiums', 'Validated underground parking and more treatment suites', 'Extended Sunday midnight hours', 'A brand-new staff of dentists'], correctIndex: 1, explanationVi: 'Cơ sở mới tăng gấp đôi phòng khám, có máy chụp 3D và bãi đỗ xe hầm có xác nhận miễn phí.' },
      { prompt: 'What must patients with existing April appointments do?', options: ['Call to rebook their slot', 'Simply go to the new Maple Plaza address', 'Transfer their insurance records manually', 'Arrive thirty minutes earlier'], correctIndex: 1, explanationVi: 'Mọi lịch hẹn từ tháng Tư trở đi tự động chuyển sang địa chỉ Maple Plaza.' },
      { prompt: 'What gift is offered during April?', options: ['A 20% whitening discount', 'A complimentary travel dental-care kit', 'Free parking for a year', 'An electric toothbrush'], correctIndex: 1, explanationVi: 'Tất cả bệnh nhân tới khám trong tháng Tư nhận bộ chăm sóc răng du lịch miễn phí.' },
    ],
  },
  {
    groupId: 'p7-s8',
    title: 'Press Release: EcoFreight Electric Van Fleet',
    topicTag: 'Transportation',
    difficulty: 'advanced',
    passages: [
      {
        type: 'article',
        title: 'EcoFreight Completes Transition to All-Electric Urban Fleet',
        subtitle: 'PRESS RELEASE — August 14, Seattle',
        body: `EcoFreight Logistics announced today that 100% of its last-mile delivery vans operating within metropolitan Seattle are now battery-electric, six months ahead of the company’s original target. The $9.4 million investment includes 85 zero-emission cargo vans and a high-voltage overnight charging depot powered by contracted hydroelectric energy.

According to Chief Operations Officer Victor Morales, the electric vans have cut urban fuel and maintenance expenditures by 38% per kilometer compared with diesel equivalents. [1] EcoFreight plans to replicate the model in Vancouver and Denver next spring. [2] Local business clients using EcoFreight also receive automated monthly emissions-savings certificates for their own ESG disclosures. [3]`,
      },
    ],
    questions: [
      { prompt: 'How did the fleet transition compare to EcoFreight’s original schedule?', options: ['It finished six months early.', 'It was delayed by battery shortages.', 'It finished exactly on schedule.', 'It was scaled down to 40 vans.'], correctIndex: 0, explanationVi: 'Hoàn tất sớm hơn 6 tháng so với mục tiêu ban đầu ("six months ahead of the company’s original target").' },
      { prompt: 'What financial benefit did Victor Morales highlight?', options: ['Lower driver insurance costs', 'A 38% drop in urban fuel and maintenance costs per kilometer', 'Tax rebates from Vancouver', 'Higher delivery fees'], correctIndex: 1, explanationVi: 'Chi phí nhiên liệu và bảo trì đô thị giảm 38% trên mỗi kilômét so với xe dầu diesel.' },
      { prompt: 'What extra value do EcoFreight’s business clients receive?', options: ['Free charging depot access', 'Automated monthly emissions-savings certificates', 'Discounts on electric personal cars', 'Custom van branding'], correctIndex: 1, explanationVi: 'Khách doanh nghiệp nhận chứng nhận tiết kiệm khí thải hàng tháng tự động cho báo cáo ESG.' },
      { prompt: 'Where does the sentence "Because electric drivetrains have far fewer moving parts, unscheduled repair downtime has also declined." best belong?', options: ['At [1]', 'At [2]', 'At [3]', 'Before the first paragraph'], correctIndex: 0, explanationVi: 'Ngay sau câu đề cập mức giảm chi phí bảo trì ở vị trí [1], câu chèn giải thích nguyên nhân nhờ ít bộ phận chuyển động hơn.' },
    ],
  },
  {
    groupId: 'p7-s9',
    title: 'Policy Extract: Remote Equipment Stipend',
    topicTag: 'Finance',
    difficulty: 'advanced',
    passages: [
      {
        type: 'memo',
        title: 'HUMAN RESOURCES POLICY #412 — HOME WORKSPACE STIPEND',
        subtitle: 'Effective January 1 | Applies to Hybrid & Remote Employees',
        body: `1. Eligibility: Regular employees who work remotely at least two days per week are eligible for up to $600 every two calendar years toward approved home-office ergonomics.
2. Covered Items: Adjustable standing desks, ergonomic chairs, external monitors, docking stations, noise-canceling headsets, and task lighting. Internet service bills and decorative items are excluded.
3. Reimbursement Procedure: Purchase items using a personal card and upload itemized vendor receipts via ExpenseHub within 30 days of purchase. Reimbursement appears as a non-taxable line item on the next biweekly paycheck.
4. Ownership: Equipment purchased under this stipend becomes the employee’s personal property after twelve continuous months of employment following the reimbursement date.`,
      },
    ],
    questions: [
      { prompt: 'Who qualifies for the $600 stipend?', options: ['All contractors and interns', 'Regular employees working remotely at least two days a week', 'Fully on-site warehouse staff', 'Executives only'], correctIndex: 1, explanationVi: 'Nhân viên chính thức làm từ xa tối thiểu 2 ngày/tuần.' },
      { prompt: 'Which item is NOT covered by the stipend?', options: ['An ergonomic chair', 'A docking station', 'Monthly home Internet bills', 'A noise-canceling headset'], correctIndex: 2, explanationVi: 'Mục 2 ghi rõ hóa đơn Internet và đồ trang trí không nằm trong danh mục hỗ trợ.' },
      { prompt: 'How soon must receipts be uploaded after purchase?', options: ['Within 7 days', 'Within 14 days', 'Within 30 days', 'Within 90 days'], correctIndex: 2, explanationVi: 'Tải biên lai chi tiết lên ExpenseHub trong vòng 30 ngày kể từ ngày mua.' },
      { prompt: 'When does the equipment become the employee’s personal property?', options: ['Immediately on delivery', 'After 6 months', 'After 12 continuous months of employment following reimbursement', 'Never; it must always be returned'], correctIndex: 2, explanationVi: 'Sau 12 tháng làm việc liên tục kể từ ngày được hoàn tiền.' },
    ],
  },

  // --- DOUBLE PASSAGES (10 questions: Q176-Q185) ---
  {
    groupId: 'p7-d1',
    title: 'Double Passage: Catering Quote & Revised Order Email',
    topicTag: 'Restaurants',
    difficulty: 'intermediate',
    passages: [
      {
        label: 'Document 1 — Catering Brochure',
        type: 'advertisement',
        title: 'SAFFRON TABLE CORPORATE CATERING — SPRING PACKAGES',
        subtitle: 'Minimum order: 20 guests | Free setup within 10 miles',
        body: `Package A — Executive Breakfast ($18/person): Fresh pastries, seasonal fruit platter, smoked salmon bagels, coffee & tea urns.
Package B — Artisan Lunch Buffet ($28/person): Choice of 2 entrees (Herb Roast Chicken, Miso Glazed Salmon, or Roasted Vegetable Lasagna), Mediterranean salad, artisan rolls, assorted cookies.
Package C — All-Day Conference Bundle ($42/person): Includes Package A + Package B + afternoon espresso & sparkling water bar.
Add-on: Dedicated on-site attendant — $120 flat fee (waived for orders of 50+ guests).`,
      },
      {
        label: 'Document 2 — Client Email',
        type: 'email',
        title: 'Re: May 22 Regional Strategy Summit Catering',
        subtitle: 'From: Hannah Sato <hsato@kestrelbio.com> | To: orders@saffrontable.com | Date: May 15',
        body: `Hello Saffron Table Team,

Earlier this week I reserved Package B for 40 attendees at our May 22 summit. Because two regional offices just confirmed additional delegates, we now have 55 attendees and would like to upgrade to the All-Day Conference Bundle.

For the lunch entrees, please prepare the Miso Glazed Salmon and Roasted Vegetable Lasagna (at least 15 servings must be dairy-free if possible). Since our count is now above 50, please confirm that the on-site attendant will be included at no extra cost. Our venue is 6 miles from your kitchen.

Best regards,
Hannah Sato, Event Coordinator`,
      },
    ],
    questions: [
      { prompt: 'Which catering package is Hannah Sato requesting in her May 15 email?', options: ['Package A — Executive Breakfast', 'Package B — Artisan Lunch Buffet', 'Package C — All-Day Conference Bundle', 'A custom dinner menu'], correctIndex: 2, explanationVi: 'Cô ấy nâng cấp từ Package B lên "All-Day Conference Bundle" (Package C).' },
      { prompt: 'Based on both documents, how much will Kestrel Bio pay per attendee?', options: ['$18', '$28', '$42', '$55'], correctIndex: 2, explanationVi: 'Package C có giá $42/người theo bảng giá ở Document 1.' },
      { prompt: 'Why will the on-site attendant fee be waived?', options: ['Hannah is a repeat client.', 'The venue is within 10 miles.', 'The updated order is for 55 guests, exceeding the 50-guest threshold.', 'She ordered dairy-free meals.'], correctIndex: 2, explanationVi: 'Document 1 nêu phí nhân viên $120 được miễn cho đơn từ 50 khách trở lên; đơn mới của Hannah là 55 khách.' },
      { prompt: 'Which lunch entree from Package B did Hannah NOT select?', options: ['Miso Glazed Salmon', 'Roasted Vegetable Lasagna', 'Herb Roast Chicken', 'Mediterranean salad'], correctIndex: 2, explanationVi: 'Hannah chọn cá hồi sốt Miso và Lasagna rau củ -> không chọn Herb Roast Chicken.' },
      { prompt: 'Will Kestrel Bio pay a setup fee?', options: ['Yes, $120', 'Yes, $42', 'No, because the venue is 6 miles away (within the 10-mile free zone)', 'No, because breakfast is included'], correctIndex: 2, explanationVi: 'Miễn phí setup trong bán kính 10 dặm; địa điểm cách bếp 6 dặm.' },
    ],
  },
  {
    groupId: 'p7-d2',
    title: 'Double Passage: Job Posting & Candidate Cover Letter',
    topicTag: 'Recruitment',
    difficulty: 'advanced',
    passages: [
      {
        label: 'Document 1 — Job Posting',
        type: 'notice',
        title: 'NOW HIRING: SENIOR SUPPLY CHAIN ANALYST — NORDIC SOLAR CORP.',
        subtitle: 'Location: Austin, TX (Hybrid — 3 days on-site) | Job Code: SC-884',
        body: `Responsibilities:
• Forecast component demand across North American assembly facilities.
• Negotiate freight contracts and track supplier on-time delivery KPIs.
• Lead quarterly inventory optimization reviews with finance.

Qualifications:
• Bachelor’s degree in Supply Chain, Industrial Engineering, or Economics.
• At least 5 years of analytics experience in manufacturing or energy.
• Advanced proficiency in SQL and Tableau; fluency in Spanish is a strong plus.
Apply by October 20 with resume and cover letter referencing Job Code SC-884.`,
      },
      {
        label: 'Document 2 — Cover Letter',
        type: 'letter',
        title: 'Application for Senior Supply Chain Analyst (SC-884)',
        subtitle: 'From: Mateo Alvarez | Date: October 12',
        body: `Dear Nordic Solar Hiring Committee,

I am writing to apply for the Senior Supply Chain Analyst role (SC-884). Over the past six years at SolGrid Manufacturing in Dallas, I built automated SQL forecasting pipelines and interactive Tableau dashboards that lowered component stockouts by 27%.

As a native Spanish speaker with a B.S. in Industrial Engineering, I frequently negotiated cross-border freight terms with suppliers in Monterrey and Guadalajara. I am relocating to Austin next month and would be thrilled to collaborate with your team on-site three days a week.

Sincerely,
Mateo Alvarez`,
      },
    ],
    questions: [
      { prompt: 'How does Mateo Alvarez exceed the minimum experience requirement?', options: ['He has 6 years of manufacturing analytics experience vs. the 5-year minimum.', 'He holds a doctoral degree in economics.', 'He has already worked for Nordic Solar.', 'He manages ten warehouses in Austin.'], correctIndex: 0, explanationVi: 'Tin tuyển yêu cầu ít nhất 5 năm; Mateo có 6 năm tại SolGrid Manufacturing.' },
      { prompt: 'Which preferred qualification ("strong plus") does Mateo possess?', options: ['CPA certification', 'Fluency in Spanish', 'Experience in retail fashion', 'Knowledge of German law'], correctIndex: 1, explanationVi: 'Tin tuyển nêu tiếng Tây Ban Nha là điểm cộng lớn; Mateo là người bản ngữ tiếng Tây Ban Nha.' },
      { prompt: 'What measurable result did Mateo achieve at SolGrid?', options: ['Cut shipping fees in half', 'Reduced component stockouts by 27%', 'Hired 18 analysts', 'Opened a plant in Austin'], correctIndex: 1, explanationVi: 'Các pipeline SQL và dashboard Tableau của anh giúp giảm 27% tình trạng hết linh kiện.' },
      { prompt: 'Why is the Austin hybrid schedule convenient for Mateo?', options: ['He already lives across the street.', 'He is relocating to Austin next month.', 'He only wants fully remote work.', 'He flies to Austin every Friday.'], correctIndex: 1, explanationVi: 'Anh đang chuyển tới Austin sống vào tháng tới và hào hứng làm 3 ngày tại văn phòng.' },
      { prompt: 'When did Mateo submit his application relative to the deadline?', options: ['Eight days before the October 20 deadline', 'On the day of the deadline', 'Two days late', 'One month early'], correctIndex: 0, explanationVi: 'Hạn chót là 20/10, anh nộp ngày 12/10 -> sớm hơn 8 ngày.' },
    ],
  },

  // --- TRIPLE PASSAGES (15 questions: Q186-Q200) ---
  {
    groupId: 'p7-t1',
    title: 'Triple Passage: Warranty Policy, Receipt & Customer Support Email',
    topicTag: 'Customer Service',
    difficulty: 'advanced',
    passages: [
      {
        label: 'Document 1 — Warranty Summary',
        type: 'notice',
        title: 'LUMINA OPTICS — LIMITED PRODUCT WARRANTY',
        body: `• Standard Series Projectors (L100 / L200): 1-year parts and labor warranty.
• Pro Series Projectors (P400 / P600): 3-year warranty, including free loaner unit during repairs exceeding 5 business days.
• Accessories (cables, remote controls, carrying bags): 90-day replacement warranty.
Note: Proof of purchase from an authorized dealer is required. Accidental liquid damage is excluded.`,
      },
      {
        label: 'Document 2 — Online Invoice',
        type: 'form',
        title: 'TECHVAULT AUTHORIZED DEALER — RECEIPT #TV-55912',
        subtitle: 'Purchase Date: February 10, 2025 | Buyer: Clara Novak (BrightPath Training)',
        body: `Item 1: Lumina P400 Ultra-Short-Throw Projector — Qty 1 — $1,450.00
Item 2: Lumina Wireless Presenter Remote — Qty 1 — $65.00
Shipping: Express Ground — Free
Total Paid: $1,515.00`,
      },
      {
        label: 'Document 3 — Support Email',
        type: 'email',
        title: 'Repair Ticket #LM-904 — Projector Fan Noise & Remote Button',
        subtitle: 'From: Clara Novak | To: support@luminaoptics.com | Date: August 18, 2026',
        body: `Hello Lumina Support,

I purchased a Lumina P400 projector and wireless remote from TechVault last February (invoice #TV-55912 attached). Recently, the projector’s internal cooling fan began rattling loudly during client workshops, and the laser-pointer button on the wireless remote stopped working.

Because we have a three-day executive seminar starting September 2, could you let me know how long repairs usually take and whether we qualify for a loaner unit? Neither item has been dropped or exposed to liquids.

Thank you,
Clara Novak`,
      },
    ],
    questions: [
      { prompt: 'Which item in Clara’s email is STILL covered under warranty as of August 2026?', options: ['Both the P400 projector and the remote', 'Only the P400 projector', 'Only the wireless remote', 'Neither item'], correctIndex: 1, explanationVi: 'Mua tháng 2/2025, đến tháng 8/2026 là 18 tháng -> P400 bảo hành 3 năm (còn hạn), nhưng remote phụ kiện chỉ bảo hành 90 ngày (hết hạn).' },
      { prompt: 'Why did Clara attach invoice #TV-55912?', options: ['To request a price match', 'Because proof of purchase from an authorized dealer is required for warranty service', 'To order a second projector', 'To claim a tax refund'], correctIndex: 1, explanationVi: 'Document 1 yêu cầu hóa đơn từ đại lý ủy quyền; TechVault là Authorized Dealer.' },
      { prompt: 'Under what condition will Lumina provide Clara a free loaner projector?', options: ['If she pays $65', 'If repairs take longer than 5 business days', 'If she ships the remote too', 'Only during the first 90 days'], correctIndex: 1, explanationVi: 'Dòng Pro Series (P400) được cấp máy mượn miễn phí nếu sửa chữa kéo dài hơn 5 ngày làm việc.' },
      { prompt: 'Why did Clara mention that neither item was exposed to liquids?', options: ['Because her seminar is near a pool', 'Because accidental liquid damage is excluded from warranty coverage', 'Because the remote is waterproof', 'To ask for cleaning advice'], correctIndex: 1, explanationVi: 'Document 1 nêu rõ hư hỏng do chất lỏng không thuộc phạm vi bảo hành.' },
      { prompt: 'How much did Clara pay for the item that is now out of warranty?', options: ['$0', '$65.00', '$1,450.00', '$1,515.00'], correctIndex: 1, explanationVi: 'Món hết bảo hành là Wireless Presenter Remote có giá $65.00 trên hóa đơn.' },
    ],
  },
  {
    groupId: 'p7-t2',
    title: 'Triple Passage: Conference Venue Chart, Email & Invoice Adjustment',
    topicTag: 'Hotels',
    difficulty: 'advanced',
    passages: [
      {
        label: 'Document 1 — Venue Rate Sheet',
        type: 'schedule',
        title: 'GRAND BAY HOTEL — MEETING SUITE RATES',
        body: `• Coral Room (Capacity: 35) — $650/day — Includes whiteboard & 75" LED screen
• Pacific Hall (Capacity: 90) — $1,400/day — Includes stage, dual projectors & 2 wireless mics
• Horizon Ballroom (Capacity: 220) — $2,900/day — Includes full AV technician & staging
Note: Nonprofit organizations receive a 15% discount on room rental rates.`,
      },
      {
        label: 'Document 2 — Booking Confirmation Email',
        type: 'email',
        title: 'Confirmation #GB-4410 — CleanOcean Foundation Forum',
        subtitle: 'From: Events Desk, Grand Bay Hotel | To: David Osei | Date: March 10',
        body: `Dear Mr. Osei,

Thank you for booking Pacific Hall for April 18 for your nonprofit’s CleanOcean Forum. We have applied your 15% nonprofit discount to the room rate. Please let us know by April 5 if your expected headcount of 75 increases so we can review room availability.`,
      },
      {
        label: 'Document 3 — Follow-Up Email',
        type: 'email',
        title: 'Re: Confirmation #GB-4410 — Upgrade Request',
        subtitle: 'From: David Osei | To: Events Desk, Grand Bay Hotel | Date: April 2',
        body: `Hello Events Desk,

Media coverage of our forum drove registrations to 135 attendees—well above Pacific Hall’s limit! Could we move our April 18 event to the Horizon Ballroom? We will keep the exact same catering order and still require the nonprofit discount. Also, please confirm that the AV technician is included in the ballroom rate so I can cancel our external AV contractor.`,
      },
    ],
    questions: [
      { prompt: 'Why does David Osei need to switch rooms?', options: ['Pacific Hall lacks projectors.', 'Registrations rose to 135, exceeding Pacific Hall’s 90-person capacity.', 'The hotel double-booked Pacific Hall.', 'Horizon Ballroom is cheaper.'], correctIndex: 1, explanationVi: 'Pacific Hall chỉ chứa tối đa 90 người, trong khi số người đăng ký đã tăng lên 135.' },
      { prompt: 'Did David submit his room change request before the hotel’s deadline?', options: ['Yes, three days before April 5', 'No, two days late', 'Yes, one month early', 'No deadline was specified'], correctIndex: 0, explanationVi: 'Hạn chót báo tăng khách là 5/4; David gửi email ngày 2/4 (sớm 3 ngày).' },
      { prompt: 'What will the discounted room rate for Horizon Ballroom be?', options: ['$1,190', '$2,465', '$2,900', '$2,755'], correctIndex: 1, explanationVi: 'Giá gốc $2,900 giảm 15% cho tổ chức phi lợi nhuận: $2,900 × 0.85 = $2,465.' },
      { prompt: 'What will David likely do once the ballroom upgrade is confirmed?', options: ['Hire an extra caterer', 'Cancel his external AV contractor', 'Buy two wireless microphones', 'Move the event to May'], correctIndex: 1, explanationVi: 'Horizon Ballroom đã bao gồm kỹ thuật viên AV nên anh có thể hủy nhà thầu AV bên ngoài.' },
      { prompt: 'What type of organization does David Osei represent?', options: ['A software startup', 'A nonprofit foundation', 'A commercial hotel chain', 'A municipal port authority'], correctIndex: 1, explanationVi: 'Document 2 gọi CleanOcean Foundation là "your nonprofit".' },
    ],
  },
  {
    groupId: 'p7-t3',
    title: 'Triple Passage: Warehouse Inspection Report, Memo & Vendor Quote',
    topicTag: 'Manufacturing',
    difficulty: 'advanced',
    passages: [
      {
        label: 'Document 1 — Safety Inspection Summary',
        type: 'form',
        title: 'ANNUAL WAREHOUSE AUDIT — EASTSIDE LOGISTICS HUB',
        subtitle: 'Inspector: R. Delgado | Date: July 7',
        body: `Findings:
1. Fire suppression sprinklers (Aisles 1–8): PASS
2. Forklift charging bay ventilation: PASS
3. Dock 4 hydraulic leveler seal: MINOR LEAK — Must be serviced within 14 days to maintain certification.
4. High-bay LED fixtures (Zone B): 6 fixtures flickering — Recommend upgrade to high-efficiency LEDs to reduce energy draw.`,
      },
      {
        label: 'Document 2 — Internal Memo',
        type: 'memo',
        title: 'Action Plan Following July 7 Audit',
        subtitle: 'From: Site Director Grace Lin | To: Maintenance Lead Sam Patel | Date: July 8',
        body: `Sam,
Let’s prioritize Finding #3 first so we clear our safety certification well before the July 21 deadline. Please also get a quote from BrightLine Industrial for replacing ALL 24 fixtures in Zone B (not just the 6 flickering ones) so brightness stays uniform and we capture the city’s energy rebate. Keep total combined spending under $4,500 if possible.`,
      },
      {
        label: 'Document 3 — Vendor Estimate',
        type: 'form',
        title: 'BRIGHTLINE INDUSTRIAL SERVICES — ESTIMATE #BL-309',
        subtitle: 'Prepared for: Sam Patel, Eastside Logistics | Date: July 9',
        body: `• Dock 4 Hydraulic Leveler Seal Kit & Labor (Scheduled July 13): $920.00
• 24× High-Bay LED Fixtures + Installation (Zone B): $3,600.00
• Less Municipal Energy Rebate (applied directly on invoice): -$480.00
Estimated Net Total: $4,040.00
All work covered by a 2-year service guarantee.`,
      },
    ],
    questions: [
      { prompt: 'Which audit item requires completion by July 21?', options: ['Sprinkler testing', 'Forklift bay ventilation', 'Repairing the Dock 4 hydraulic leveler seal', 'Replacing Zone B LEDs'], correctIndex: 2, explanationVi: 'Mục 3 (rò rỉ nhẹ ở Dock 4) phải sửa trong vòng 14 ngày từ 7/7 (= 21/7) để giữ chứng nhận an toàn.' },
      { prompt: 'Why did Grace Lin ask to replace all 24 Zone B fixtures instead of 6?', options: ['BrightLine refuses small jobs.', 'To maintain uniform brightness and qualify for the municipal energy rebate', 'Because the inspector failed all 24 fixtures', 'Because fixtures are half price in July'], correctIndex: 1, explanationVi: 'Để độ sáng đồng đều và nhận khoản hoàn tiền năng lượng của thành phố.' },
      { prompt: 'Does BrightLine’s estimate meet Grace Lin’s budget target?', options: ['Yes, at $4,040 it is $460 under the $4,500 limit.', 'No, it exceeds $4,500 by $20.', 'No, because the rebate is paid next year.', 'Only if Dock 4 is skipped.'], correctIndex: 0, explanationVi: 'Tổng thực trả sau chiết khấu năng lượng là $4,040, thấp hơn ngân sách $4,500 là $460.' },
      { prompt: 'When is BrightLine scheduled to repair Dock 4?', options: ['July 7', 'July 9', 'July 13', 'July 21'], correctIndex: 2, explanationVi: 'Estimate #BL-309 ghi lịch sửa Dock 4 vào ngày 13 tháng 7.' },
      { prompt: 'How is the $480 municipal energy rebate delivered?', options: ['Mailed as a check in December', 'Deducted directly on BrightLine’s invoice', 'Credited to the city water bill', 'Paid in cash to Sam Patel'], correctIndex: 1, explanationVi: 'Document 3 nêu rõ "applied directly on invoice" (trừ thẳng vào hóa đơn).' },
    ],
  },
];

let p7Cursor = 147;
export const PART7_QUESTIONS: ToeicQuestion[] = PART7_SETS.flatMap((set, setIdx) =>
  set.questions.map((q, qIdx) => {
    const num = p7Cursor++;
    return {
      id: `r-p7-${setIdx + 1}-${qIdx + 1}`,
      part: 7 as const,
      section: 'reading' as const,
      number: num,
      difficulty: set.difficulty,
      topicTag: set.topicTag,
      groupId: set.groupId,
      groupTitle: set.title,
      passages: set.passages,
      prompt: q.prompt,
      options: q.options,
      correctIndex: q.correctIndex,
      explanationVi: q.explanationVi,
    };
  })
);

export const ALL_READING_QUESTIONS: ToeicQuestion[] = [
  ...PART5_QUESTIONS,
  ...PART6_QUESTIONS,
  ...PART7_QUESTIONS,
]; // Exact 100 official Reading questions (30 + 16 + 54 = 100)
