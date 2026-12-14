import { GrammarZone } from '../../types';
import { buildLesson } from './builder';

export const GRAMMAR_ZONES_4_TO_7: GrammarZone[] = [
  // =========================================================================
  // ZONE 4: ARTICLES AND PREPOSITIONS (4 lessons)
  // =========================================================================
  {
    id: 'zone-4-articles-preps',
    number: 4,
    title: 'Articles & Prepositions',
    titleVi: 'Mạo Từ & Giới Từ Chuyên Sâu',
    description: 'Master a/an/the, time & place prepositions, and high-frequency TOEIC preposition pairs.',
    icon: 'Compass',
    color: 'emerald',
    lessons: [
      buildLesson('zone-4-articles-preps', {
        id: 'ap-a-an-the',
        order: 1,
        title: 'A / An / The',
        titleVi: 'Cách Dùng A, An, The & Mạo Từ Rỗng',
        summaryVi: 'Phân biệt danh từ xác định và chưa xác định, so sánh nhất, số thứ tự và cụm cố định.',
        explanationVi: [
          'Dùng "the" trước vật duy nhất, đối tượng đã nhắc trước đó, so sánh nhất (the highest rate), số thứ tự (the first floor), cụm "the + N + of + N", quốc gia có State/Kingdom/Republic/số nhiều (the USA, the UK, the Philippines), sông/biển/dãy núi/nhạc cụ.',
          'Ngoại lệ a/an: "a university / uniform / European / one-way street" (âm phụ âm) vs "an hour / honest man / MBA / MP3 / X-ray" (âm nguyên âm).',
          'KHÔNG dùng mạo từ trước danh từ số nhiều/không đếm được nói chung, bữa ăn, môn học, thể thao, phương tiện đi với "by" (by train, by air), đường phố, công viên, hãng bay/công ty.',
          'Phân biệt sắc thái: "go to hospital" (khám bệnh) ≠ "go to the hospital" (thăm bệnh); "last month" (tháng trước) ≠ "the last month" (30 ngày vừa qua); "in office" (đương chức) ≠ "in the office" (ở văn phòng).',
        ],
        formulas: [
          { label: 'Cấu trúc The ... of', formula: 'THE + Noun + of + Noun (the quality of the materials)' },
          { label: 'Phương tiện', formula: 'by + bus / train / plane (không có mạo từ)' },
        ],
        examples: [
          { en: 'The cost of shipping increased slightly in March.', vi: 'Chi phí vận chuyển đã tăng nhẹ vào tháng Ba.' },
        ],
        commonMistakes: [
          {
            wrong: 'She commutes to work by the subway.',
            right: 'She commutes to work by subway.',
            explanationVi: 'Sau "by" chỉ phương tiện giao thông không dùng mạo từ "the".',
          },
        ],
        toeicExamples: [
          { en: 'Please sign the attendance sheet located near the main entrance.', vi: 'Vui lòng ký vào bảng điểm danh đặt gần lối vào chính.' },
        ],
        practice: [
          {
            prompt: '_______ most effective way to reduce turnover is investing in mentorship.',
            options: ['A', 'An', 'The', 'Some'],
            correctIndex: 2,
            explanationVi: 'Trước so sánh nhất ("most effective") luôn dùng mạo từ "The".',
            difficulty: 'beginner',
          },
        ],
        mastery: [
          {
            prompt: 'Ms. Patel traveled to the Frankfurt trade fair by _______ train.',
            options: ['a', 'an', 'the', '(no article)'],
            correctIndex: 3,
            explanationVi: 'Cụm chỉ phương tiện "by train" không dùng mạo từ.',
            difficulty: 'intermediate',
          },
        ],
      }),
      buildLesson('zone-4-articles-preps', {
        id: 'ap-time-prepositions',
        order: 2,
        title: 'Time Prepositions',
        titleVi: 'Giới Từ Chỉ Thời Gian',
        summaryVi: 'Phân biệt chính xác in / on / at, by vs until, for vs during, và within.',
        explanationVi: [
          'AT + giờ cụ thể (at 9:00 A.M., at noon); ON + ngày/thứ (on Monday, on May 14); IN + tháng/năm/mùa/khoảng thời gian tương lai (in July, in 2026).',
          'BY + hạn chót (xong trước/chậm nhất vào lúc đó); UNTIL + kéo dài liên tục cho tới mốc đó.',
          'WITHIN + khoảng thời gian (within 5 business days = trong vòng 5 ngày làm việc).',
        ],
        formulas: [
          { label: 'Kim tự tháp thời gian', formula: 'AT (giờ) < ON (ngày/thứ) < IN (tháng/quý/năm)' },
          { label: 'By vs Until', formula: 'BY = hạn chót hoàn thành | UNTIL = duy trì liên tục đến mốc' },
        ],
        examples: [
          { en: 'Submit expense receipts by Friday at 5 P.M.', vi: 'Nộp biên lai chi phí chậm nhất vào 5 giờ chiều thứ Sáu.' },
          { en: 'The lobby will remain closed until Monday morning.', vi: 'Sảnh sẽ tiếp tục đóng cửa cho tới sáng thứ Hai.' },
        ],
        commonMistakes: [
          {
            wrong: 'Please submit your application until May 10.',
            right: 'Please submit your application by May 10.',
            explanationVi: '"Submit" là hành động hoàn thành tại một thời điểm (hạn chót) -> dùng "by", không dùng "until".',
          },
        ],
        toeicExamples: [
          { en: 'Refunds are processed within seven business days of return receipt.', vi: 'Hoàn tiền được xử lý trong vòng bảy ngày làm việc kể từ khi nhận hàng trả.' },
        ],
        practice: [
          {
            prompt: 'All tax filings must be submitted _______ April 15 to avoid penalties.',
            options: ['until', 'by', 'during', 'among'],
            correctIndex: 1,
            explanationVi: '"Be submitted" mang nghĩa hoàn tất trước hạn chót -> dùng "by".',
            difficulty: 'beginner',
            errorSentence: { segments: ['Please finish', 'the quarterly report', 'until', 'Friday afternoon.'], errorSegmentIndex: 2, correction: 'by' },
          },
          {
            prompt: 'The customer lounge stays open _______ midnight for late-arriving travelers.',
            options: ['by', 'within', 'until', 'since'],
            correctIndex: 2,
            explanationVi: '"Stays open" là trạng thái duy trì liên tục tới mốc thời gian -> "until".',
            difficulty: 'beginner',
          },
        ],
        mastery: [
          {
            prompt: 'The quarterly board briefing is scheduled _______ Tuesday morning at 10 A.M.',
            options: ['in', 'on', 'at', 'by'],
            correctIndex: 1,
            explanationVi: 'Có tên thứ cụ thể ("Tuesday morning") -> dùng "on".',
            difficulty: 'beginner',
          },
        ],
      }),
      buildLesson('zone-4-articles-preps', {
        id: 'ap-place-prepositions',
        order: 3,
        title: 'Place Prepositions',
        titleVi: 'Giới Từ Chỉ Nơi Chốn',
        summaryVi: 'Nắm vững at / in / on, between vs among, across, throughout, adjacent to trong Part 1 & Part 5.',
        explanationVi: [
          'AT + địa điểm cụ thể/điểm nút (at the reception desk, at the airport); ON + bề mặt/tầng lầu (on the 4th floor, on the shelf); IN + không gian bao quanh/thành phố/quốc gia (in Seattle, in the warehouse).',
          'BETWEEN dùng cho 2 đối tượng (hoặc các cặp phân biệt); AMONG dùng cho từ 3 đối tượng trở lên trong cùng nhóm.',
          'THROUGHOUT = khắp nơi trong một khu vực hoặc xuyên suốt một giai đoạn.',
        ],
        formulas: [
          { label: 'Phân biệt số lượng', formula: 'BETWEEN (2 đối tượng) | AMONG (3+ đối tượng)' },
        ],
        examples: [
          { en: 'The conference suite is located on the twelfth floor.', vi: 'Phòng hội nghị nằm ở tầng mười hai.' },
        ],
        commonMistakes: [
          {
            wrong: 'The bonus was divided between all twelve technicians.',
            right: 'The bonus was divided among all twelve technicians.',
            explanationVi: 'Chia cho 12 người (từ 3 trở lên) -> dùng "among".',
          },
        ],
        toeicExamples: [
          { en: 'High-speed Wi-Fi is available throughout the convention center.', vi: 'Wi-Fi tốc độ cao khả dụng khắp trung tâm hội nghị.' },
        ],
        practice: [
          {
            prompt: 'Free parking is available in the garage located directly _______ the theater.',
            options: ['between', 'among', 'across from', 'throughout'],
            correctIndex: 2,
            explanationVi: '"Across from" nghĩa là đối diện ngay bên kia đường so với nhà hát.',
            difficulty: 'beginner',
          },
        ],
        mastery: [
          {
            prompt: 'The firm operates over forty retail outlets _______ the Pacific Northwest.',
            options: ['between', 'among', 'throughout', 'onto'],
            correctIndex: 2,
            explanationVi: 'Diễn tả sự phân bổ rộng khắp một khu vực -> "throughout".',
            difficulty: 'intermediate',
          },
        ],
      }),
      buildLesson('zone-4-articles-preps', {
        id: 'ap-preposition-combinations',
        order: 4,
        title: 'Common Preposition Combinations',
        titleVi: 'Cụm Giới Từ Cố Định TOEIC',
        summaryVi: 'Học thuộc các cụm giới từ kép và cụm động từ/tính từ + giới từ ra thi liên tục.',
        explanationVi: [
          'Cụm giới từ kép thiết yếu: in addition to (ngoài ra), in accordance with (tuân theo), prior to (trước khi), regardless of (bất chấp), on behalf of (thay mặt cho), in charge of (phụ trách).',
          'Động từ + giới từ: comply with, specialize in, apologize for, rely on, participate in, inquire about.',
        ],
        formulas: [
          { label: 'Cụm TOEIC tần suất cao', formula: 'in accordance with | on behalf of | regardless of | prior to' },
        ],
        examples: [
          { en: 'On behalf of the entire staff, we welcome you to Tokyo.', vi: 'Thay mặt toàn thể nhân viên, chúng tôi chào mừng bạn tới Tokyo.' },
        ],
        commonMistakes: [
          {
            wrong: 'All vendors must comply to the safety code.',
            right: 'All vendors must comply with the safety code.',
            explanationVi: '"Comply" luôn đi với giới từ "with" (tuân thủ theo).',
          },
        ],
        toeicExamples: [
          { en: 'The workshop is open to all staff regardless of department or seniority.', vi: 'Hội thảo mở cho mọi nhân viên bất kể phòng ban hay thâm niên.' },
        ],
        practice: [
          {
            prompt: 'All equipment must be calibrated in _______ with manufacturer guidelines.',
            options: ['accordance', 'addition', 'behalf', 'regard'],
            correctIndex: 0,
            explanationVi: 'Cụm cố định "in accordance with" = tuân thủ theo.',
            difficulty: 'intermediate',
          },
        ],
        mastery: [
          {
            prompt: '_______ to boarding, please have your passport and boarding pass ready.',
            options: ['Before', 'Prior', 'Ahead', 'Previous'],
            correctIndex: 1,
            explanationVi: 'Cụm cố định "Prior to + V-ing/Noun" (Trước khi...).',
            difficulty: 'intermediate',
          },
        ],
      }),
    ],
  },

  // =========================================================================
  // ZONE 5: SENTENCE STRUCTURE (6 lessons)
  // =========================================================================
  {
    id: 'zone-5-structure',
    number: 5,
    title: 'Sentence Structure',
    titleVi: 'Cấu Trúc Câu & Mệnh Đề',
    description: 'Master sentence patterns, subject-verb agreement, questions, negatives, passive voice, and relative clauses.',
    icon: 'GitBranch',
    color: 'violet',
    lessons: [
      buildLesson('zone-5-structure', {
        id: 'ss-basic-structures',
        order: 1,
        title: 'Basic Sentence Structures',
        titleVi: '5 Mẫu Câu Cơ Bản Tiếng Anh',
        summaryVi: 'Hiểu 5 cấu trúc S-V, S-V-C, S-V-O, S-V-IO-DO và S-V-O-OC để phân tích nhanh mọi câu TOEIC.',
        explanationVi: [
          'Mẫu 1 (S+V): The train departed. Mẫu 2 (S+V+C): The results seem promising.',
          'Mẫu 3 (S+V+O): We reviewed the contract. Mẫu 4 (S+V+IO+DO): HR offered Ms. Kim a promotion.',
          'Mẫu 5 (S+V+O+OC): The update made the workflow faster.',
        ],
        formulas: [
          { label: '5 mẫu cốt lõi', formula: 'SV | SVC | SVO | SVOO | SVOC' },
        ],
        examples: [
          { en: 'The client sent our agency a revised brief.', vi: 'Khách hàng đã gửi cho công ty chúng tôi một bản tóm tắt sửa đổi.' },
        ],
        commonMistakes: [
          {
            wrong: 'The report that submitted yesterday very detailed.',
            right: 'The report that was submitted yesterday is very detailed.',
            explanationVi: 'Mỗi mệnh đề chính phải có động từ chính chia thì ("is").',
          },
        ],
        toeicExamples: [
          { en: 'The executive committee appointed Dr. Chen director of research.', vi: 'Ban điều hành đã bổ nhiệm Tiến sĩ Chen làm giám đốc nghiên cứu.' },
        ],
        practice: [
          {
            prompt: 'The board of trustees named Ms. Okafor _______ of the sustainability initiative.',
            options: ['chairperson', 'chairing', 'chaired', 'chairpersonly'],
            correctIndex: 0,
            explanationVi: 'Cấu trúc SVOC: name + O + Noun (bổ nhiệm ai làm chức vụ gì) -> "chairperson".',
            difficulty: 'beginner',
          },
        ],
        mastery: [
          {
            prompt: 'The newly installed acoustic panels keep the studio remarkably _______.',
            options: ['quiet', 'quietly', 'quietness', 'quieter than'],
            correctIndex: 0,
            explanationVi: 'Cấu trúc SVOC: keep + O + Adj -> "quiet".',
            difficulty: 'beginner',
          },
        ],
      }),
      buildLesson('zone-5-structure', {
        id: 'ss-sv-agreement',
        order: 2,
        title: 'Subject & Verb Agreement',
        titleVi: 'Sự Hòa Hợp Chủ Ngữ - Động Từ',
        summaryVi: 'Tránh bẫy cụm giới từ chen giữa chủ ngữ và động từ, a number of vs the number of, và mỗi/mọi.',
        explanationVi: [
          'Bỏ qua cụm giới từ đứng sau chủ ngữ (of/in/with + N) để tìm danh từ chủ ngữ thật: "The list of attendees IS ready."',
          '"The number of + N số nhiều" + V SỐ ÍT; "A number of + N số nhiều" + V SỐ NHIỀU.',
          '"Each / Every + N số ít" và danh động từ (V-ing làm chủ ngữ) luôn chia động từ SỐ ÍT.',
        ],
        formulas: [
          { label: 'Bẫy TOEIC #1', formula: 'The number of + N(pl) + V(singular) ≠ A number of + N(pl) + V(plural)' },
          { label: 'Bẫy TOEIC #2', formula: 'Either A or B / Neither A nor B -> V chia theo B' },
        ],
        examples: [
          { en: 'The number of online subscribers has doubled this year.', vi: 'Số lượng người đăng ký trực tuyến đã tăng gấp đôi năm nay.' },
        ],
        commonMistakes: [
          {
            wrong: 'A number of urgent issues needs immediate attention.',
            right: 'A number of urgent issues need immediate attention.',
            explanationVi: '"A number of" nghĩa là "nhiều" -> động từ chia số nhiều ("need").',
          },
        ],
        toeicExamples: [
          { en: 'Submitting travel receipts within ten days ensures timely reimbursement.', vi: 'Nộp biên lai công tác trong vòng mười ngày đảm bảo được hoàn tiền đúng hạn.' },
        ],
        practice: [
          {
            prompt: 'The quality of the raw materials shipped from the new vendor _______ exceeded expectations.',
            options: ['have', 'has', 'are', 'were'],
            correctIndex: 1,
            explanationVi: 'Chủ ngữ thật là "The quality" (số ít), không phải "materials" -> dùng "has".',
            difficulty: 'intermediate',
            errorSentence: { segments: ['The number of', 'registered delegates', 'have increased', 'dramatically.'], errorSegmentIndex: 2, correction: 'has increased' },
          },
        ],
        mastery: [
          {
            prompt: 'Neither the warehouse manager nor the delivery drivers _______ aware of the detour.',
            options: ['was', 'is', 'were', 'has been'],
            correctIndex: 2,
            explanationVi: 'Cấu trúc "Neither A nor B" chia động từ theo chủ ngữ gần nhất B ("the delivery drivers" số nhiều) -> "were".',
            difficulty: 'intermediate',
          },
        ],
      }),
      buildLesson('zone-5-structure', {
        id: 'ss-questions',
        order: 3,
        title: 'Questions',
        titleVi: 'Câu Hỏi Trực Tiếp & Gián Tiếp',
        summaryVi: 'Cấu trúc câu hỏi Yes/No, Wh-questions và trật tự khẳng định trong câu hỏi gián tiếp (Embedded Questions).',
        explanationVi: [
          'Câu hỏi trực tiếp đảo trợ động từ lên trước chủ ngữ: "When does the flight depart?"',
          'Câu hỏi gián tiếp (Could you tell me..., I wonder..., Do you know...) KHÔNG đảo ngữ: dùng trật tự Wh-word + S + V!',
        ],
        formulas: [
          { label: 'Câu hỏi gián tiếp', formula: 'Could you tell me + Wh-word / if / whether + S + V?' },
        ],
        examples: [
          { en: 'Could you confirm when the shipment will arrive?', vi: 'Bạn có thể xác nhận khi nào lô hàng sẽ tới không?' },
        ],
        commonMistakes: [
          {
            wrong: 'Do you know where is the conference room?',
            right: 'Do you know where the conference room is?',
            explanationVi: 'Trong câu hỏi gián tiếp sau "Do you know", không đảo "is" lên trước chủ ngữ.',
          },
        ],
        toeicExamples: [
          { en: 'Please let us know whether you will attend the networking dinner.', vi: 'Vui lòng cho chúng tôi biết liệu bạn có tham dự bữa tối kết nối không.' },
        ],
        practice: [
          {
            prompt: 'Could you please inform me where _______ the spare toner cartridges?',
            options: ['are stored', 'we store', 'do we store', 'storing'],
            correctIndex: 1,
            explanationVi: 'Câu hỏi gián tiếp sau "inform me where" giữ nguyên trật tự S + V -> "we store".',
            difficulty: 'intermediate',
          },
        ],
        mastery: [
          {
            prompt: 'Management has not yet decided _______ the branch will stay open on Sundays.',
            options: ['that', 'whether', 'what', 'which'],
            correctIndex: 1,
            explanationVi: 'Nghĩa "liệu rằng... hay không" -> chọn "whether".',
            difficulty: 'intermediate',
          },
        ],
      }),
      buildLesson('zone-5-structure', {
        id: 'ss-negatives',
        order: 4,
        title: 'Negatives',
        titleVi: 'Câu Phủ Định & Từ Mang Nghĩa Phủ Định',
        summaryVi: 'Tránh lỗi phủ định kép (double negatives) và dùng chính xác hardly, seldom, rarely, neither, no longer.',
        explanationVi: [
          'Tiếng Anh chuẩn KHÔNG dùng phủ định kép: đã có "hardly, barely, seldom, rarely, never, nobody" thì động từ chia khẳng định.',
          'Phân biệt "no + Noun" vs "not + a/any + Noun".',
        ],
        formulas: [
          { label: 'Tránh phủ định kép', formula: 'S + hardly / seldom / rarely + V(khẳng định)' },
        ],
        examples: [
          { en: 'The old printer is no longer supported by the vendor.', vi: 'Máy in cũ không còn được nhà cung cấp hỗ trợ nữa.' },
        ],
        commonMistakes: [
          {
            wrong: 'We cannot hardly hear the speaker at the back.',
            right: 'We can hardly hear the speaker at the back.',
            explanationVi: '"Hardly" đã mang nghĩa phủ định nên không dùng cùng "cannot".',
          },
        ],
        toeicExamples: [
          { en: 'No unauthorized personnel are permitted beyond the security gate.', vi: 'Không nhân sự nào chưa được cấp phép được đi qua cổng an ninh.' },
        ],
        practice: [
          {
            prompt: 'Due to strict quality checks, defective units _______ reach retail shelves.',
            options: ['not rarely', 'rarely', 'do not rarely', 'never not'],
            correctIndex: 1,
            explanationVi: '"Rarely" tự mang nghĩa phủ định nên đứng trực tiếp trước động từ khẳng định "reach".',
            difficulty: 'beginner',
          },
        ],
        mastery: [
          {
            prompt: 'Paper vouchers are _______ accepted at our automated toll booths.',
            options: ['no longer', 'not longer', 'any longer', 'never longer'],
            correctIndex: 0,
            explanationVi: '"No longer" đứng giữa to be và phân từ ("are no longer accepted" = không còn được chấp nhận).',
            difficulty: 'intermediate',
          },
        ],
      }),
      buildLesson('zone-5-structure', {
        id: 'ss-passive-voice',
        order: 5,
        title: 'Passive Voice',
        titleVi: 'Câu Bị Động (Passive Voice)',
        summaryVi: 'Cấu trúc be + V3/ed ở mọi thì và mẹo nhận diện Chủ động vs Bị động trong 3 giây.',
        explanationVi: [
          'Mẹo TOEIC nhanh: Ngoại động từ theo sau KHÔNG có tân ngữ trực tiếp (thường theo sau là giới từ, trạng từ hoặc dấu chấm) -> khả năng rất cao là BỊ ĐỘNG (be + V3/ed). Thứ tự chuẩn: Địa điểm → by + tác nhân → Thời gian.',
          'Bẫy Nội động từ (KHÔNG chia bị động): happen, occur, appear, arrive, die, disappear, exist, belong to, consist of, fall, rise, remain, seem, take place...',
          'Các dạng bị động đặc biệt (PDF I–XI): Truyền khiến (have/get + Vật + PP; be made/helped TO V0); Giác quan (be seen/heard + V-ing [1 phần] / TO V0 [toàn bộ]); Tường thuật (S + be said/thought + to V0 [cùng thì] / to have PP [khác thì]); Dùng WITH thay "by" cho be covered/crowded/filled WITH.',
        ],
        formulas: [
          { label: 'Tổng quát', formula: 'S + be (chia theo thì) + V3/ed (+ by Agent)' },
          { label: 'Modal Passive', formula: 'S + must / should / will / can + be + V3/ed' },
        ],
        examples: [
          { en: 'All warranty claims are processed within 48 hours.', vi: 'Mọi yêu cầu bảo hành được xử lý trong vòng 48 giờ.' },
        ],
        commonMistakes: [
          {
            wrong: 'The contract must sign before Friday.',
            right: 'The contract must be signed before Friday.',
            explanationVi: '"The contract" là vật chịu tác động ký -> bị động với modal: "must be signed".',
          },
        ],
        toeicExamples: [
          { en: 'Parking permits will be issued to new staff during Monday orientation.', vi: 'Thẻ đỗ xe sẽ được cấp cho nhân viên mới trong buổi định hướng thứ Hai.' },
        ],
        practice: [
          {
            prompt: 'All hazardous chemicals must _______ in clearly labeled containers.',
            options: ['store', 'be stored', 'storing', 'have stored'],
            correctIndex: 1,
            explanationVi: 'Chủ ngữ vật "All hazardous chemicals" + không có tân ngữ sau chỗ trống -> bị động "be stored".',
            difficulty: 'beginner',
            sentenceOrder: ['All', 'invoices', 'must', 'be', 'approved', 'by', 'finance.'],
          },
        ],
        mastery: [
          {
            prompt: 'The annual design award _______ to a start-up from Busan last evening.',
            options: ['presented', 'was presented', 'is presenting', 'has presented'],
            correctIndex: 1,
            explanationVi: 'Mốc quá khứ "last evening" + chủ ngữ "award" được trao tặng -> "was presented".',
            difficulty: 'intermediate',
          },
        ],
      }),
      buildLesson('zone-5-structure', {
        id: 'ss-relative-clauses',
        order: 6,
        title: 'Relative Clauses',
        titleVi: 'Mệnh Đề Quan Hệ & Rút Gọn',
        summaryVi: 'Cách chọn who/whom/whose/which/that/where và rút gọn mệnh đề quan hệ dạng V-ing / V3-ed.',
        explanationVi: [
          'WHO (+ V) cho người; WHOM (+ S+V) làm tân ngữ chỉ người; WHOSE (+ Noun) chỉ sở hữu cho cả người và vật; WHICH cho vật.',
          'Bắt buộc dùng THAT sau người + vật, so sánh nhất, all/only/first/last/every/nothing, câu chẻ It is...that. KHÔNG dùng THAT sau dấu phẩy hoặc sau giới từ (in which, for whom, without whom — lưu ý "without" không bao giờ đứng cuối!).',
          'Đã có WHEN / WHERE / WHY / WHOSE thì KHÔNG dùng giới từ đi kèm (the day ON which = the day WHEN). Bỏ qua cụm xen "I believe/think" để chọn WHO (trước V) hay WHOM (trước S+V).',
          '6 Dạng Rút Gọn (A–F): (A) the first/last/only → to V / to be PP; (B) bị động → PP; (C) chủ động → V-ing; (D) lược bỏ ĐTQH làm tân ngữ; (E) modal → (for sb) to V; (F) thay bằng giới từ with/without/in/of.',
        ],
        formulas: [
          { label: 'Sở hữu', formula: 'Noun + WHOSE + Noun + Verb' },
          { label: 'Rút gọn', formula: 'N + V-ing (chủ động) | N + V3/ed (bị động)' },
        ],
        examples: [
          { en: 'Employees whose badges have expired must visit security.', vi: 'Nhân viên có thẻ đã hết hạn phải tới phòng an ninh.' },
        ],
        commonMistakes: [
          {
            wrong: 'The branch, that opened in May, is already profitable.',
            right: 'The branch, which opened in May, is already profitable.',
            explanationVi: 'Trong mệnh đề quan hệ không xác định (có dấu phẩy), không được dùng "that".',
          },
        ],
        toeicExamples: [
          { en: 'Any orders placed after 4 P.M. will be dispatched the next business day.', vi: 'Mọi đơn hàng đặt sau 4 giờ chiều sẽ được gửi đi vào ngày làm việc kế tiếp.' },
        ],
        practice: [
          {
            prompt: 'We are looking for a logistics partner _______ network covers Southeast Asia.',
            options: ['who', 'which', 'whose', 'whom'],
            correctIndex: 2,
            explanationVi: 'Sau chỗ trống là danh từ "network" thuộc sở hữu của "logistics partner" -> dùng "whose".',
            difficulty: 'intermediate',
          },
        ],
        mastery: [
          {
            prompt: 'All proposals _______ after the Friday deadline will not be considered.',
            options: ['submitting', 'submitted', 'submit', 'are submitted'],
            correctIndex: 1,
            explanationVi: 'Rút gọn mệnh đề quan hệ bị động ("which are submitted") -> dùng phân từ hai "submitted".',
            difficulty: 'intermediate',
          },
        ],
      }),
    ],
  },

  // =========================================================================
  // ZONE 6: CONDITIONALS (6 lessons)
  // =========================================================================
  {
    id: 'zone-6-conditionals',
    number: 6,
    title: 'Conditionals',
    titleVi: 'Câu Điều Kiện & Đảo Ngữ Điều Kiện',
    description: 'Master Zero, First, Second, Third conditionals, Unless, and formal TOEIC conditional inversion.',
    icon: 'Split',
    color: 'amber',
    lessons: [
      buildLesson('zone-6-conditionals', {
        id: 'cond-zero',
        order: 1,
        title: 'Zero Conditional',
        titleVi: 'Câu Điều Kiện Loại 0',
        summaryVi: 'Diễn tả quy luật tự nhiên, quy trình vận hành tự động và chính sách luôn đúng.',
        explanationVi: [
          'Cả hai mệnh đề đều chia Hiện tại đơn để nói về kết quả tất yếu hoặc quy định tự động của hệ thống.',
        ],
        formulas: [{ label: 'Loại 0', formula: 'If + S + V(s/es), S + V(s/es)' }],
        examples: [{ en: 'If a payment fails twice, the system automatically pauses the account.', vi: 'Nếu thanh toán thất bại hai lần, hệ thống tự động tạm dừng tài khoản.' }],
        commonMistakes: [{ wrong: 'If water will reach 100°C, it boils.', right: 'If water reaches 100°C, it boils.', explanationVi: 'Không dùng "will" trong mệnh đề If loại 0.' }],
        toeicExamples: [{ en: 'If an item arrives damaged, customers receive a full replacement.', vi: 'Nếu món hàng đến bị hư hỏng, khách hàng nhận sản phẩm thay thế mới hoàn toàn.' }],
        practice: [{ prompt: 'If the temperature sensor _______ an overload, the turbine shuts down immediately.', options: ['detects', 'detected', 'will detect', 'had detected'], correctIndex: 0, explanationVi: 'Quy trình tự động (mệnh đề chính "shuts down" hiện tại đơn) -> điều kiện loại 0: "detects".', difficulty: 'beginner' }],
        mastery: [{ prompt: 'If you press the red switch, the conveyor belt _______ to a halt.', options: ['comes', 'came', 'would come', 'had come'], correctIndex: 0, explanationVi: 'Quy tắc vận hành luôn đúng -> Hiện tại đơn "comes".', difficulty: 'beginner' }],
      }),
      buildLesson('zone-6-conditionals', {
        id: 'cond-first',
        order: 2,
        title: 'First Conditional',
        titleVi: 'Câu Điều Kiện Loại 1',
        summaryVi: 'Diễn tả tình huống có thật và khả năng cao xảy ra ở hiện tại hoặc tương lai.',
        explanationVi: [
          'Mệnh đề If dùng Hiện tại đơn; mệnh đề chính dùng will/can/may/should + V_inf hoặc câu mệnh lệnh.',
          'Xuất hiện rất thường xuyên trong email chăm sóc khách hàng và hướng dẫn công việc TOEIC.',
        ],
        formulas: [{ label: 'Loại 1', formula: 'If + S + Present Simple, S + will/can/may + V_inf' }],
        examples: [{ en: 'If you register before May 1, you will save 15%.', vi: 'Nếu bạn đăng ký trước ngày 1/5, bạn sẽ tiết kiệm 15%.' }],
        commonMistakes: [{ wrong: 'If the supplier will lower the price, we will order 500 units.', right: 'If the supplier lowers the price, we will order 500 units.', explanationVi: 'Mệnh đề If loại 1 chia Hiện tại đơn, không dùng "will".' }],
        toeicExamples: [{ en: 'If you require wheelchair assistance, please notify the gate agent.', vi: 'Nếu bạn cần hỗ trợ xe lăn, vui lòng báo cho nhân viên cổng bay.' }],
        practice: [{ prompt: 'If the marketing team _______ its quarterly quota, everyone will receive a bonus.', options: ['will exceed', 'exceeds', 'exceeded', 'had exceeded'], correctIndex: 1, explanationVi: 'Mệnh đề chính dùng "will receive" -> điều kiện loại 1, mệnh đề If chia Hiện tại đơn "exceeds".', difficulty: 'beginner' }],
        mastery: [{ prompt: 'We will extend the promotional rate if demand _______ strong next month.', options: ['remained', 'remains', 'will remain', 'would remain'], correctIndex: 1, explanationVi: 'Điều kiện loại 1 -> "remains".', difficulty: 'beginner' }],
      }),
      buildLesson('zone-6-conditionals', {
        id: 'cond-second',
        order: 3,
        title: 'Second Conditional',
        titleVi: 'Câu Điều Kiện Loại 2',
        summaryVi: 'Giả định không có thật ở hiện tại hoặc ít khả năng xảy ra trong tương lai.',
        explanationVi: [
          'Mệnh đề If chia Quá khứ đơn (động từ to be chuẩn dùng "were" cho mọi ngôi); mệnh đề chính dùng would/could/might + V_inf.',
        ],
        formulas: [{ label: 'Loại 2', formula: 'If + S + V2/ed (were), S + would/could + V_inf' }],
        examples: [{ en: 'If we had a larger warehouse, we could store seasonal stock locally.', vi: 'Nếu chúng tôi có nhà kho lớn hơn, chúng tôi đã có thể lưu trữ hàng theo mùa tại chỗ.' }],
        commonMistakes: [{ wrong: 'If I would have more time, I would attend the seminar.', right: 'If I had more time, I would attend the seminar.', explanationVi: 'Không đặt "would" trong mệnh đề If loại 2.' }],
        toeicExamples: [{ en: 'If the company relocated downtown, commuting time for staff would decrease.', vi: 'Nếu công ty chuyển về trung tâm, thời gian đi lại của nhân viên sẽ giảm.' }],
        practice: [{ prompt: 'If the supplier _______ faster shipping, we would consider signing an annual contract.', options: ['offers', 'offered', 'will offer', 'had offered'], correctIndex: 1, explanationVi: 'Mệnh đề chính dùng "would consider" -> điều kiện loại 2, mệnh đề If chia Quá khứ đơn "offered".', difficulty: 'intermediate' }],
        mastery: [{ prompt: 'If I _______ in charge of the redesign, I would simplify the checkout form.', options: ['am', 'were', 'will be', 'have been'], correctIndex: 1, explanationVi: 'Trong điều kiện loại 2 trang trọng, dùng "were" cho ngôi "I".', difficulty: 'intermediate' }],
      }),
      buildLesson('zone-6-conditionals', {
        id: 'cond-third',
        order: 4,
        title: 'Third Conditional',
        titleVi: 'Câu Điều Kiện Loại 3',
        summaryVi: 'Giả định trái ngược với sự thật đã xảy ra trong quá khứ (tiếc nuối, rút kinh nghiệm).',
        explanationVi: [
          'Mệnh đề If chia Quá khứ hoàn thành (had + V3/ed); mệnh đề chính chia would/could/might + have + V3/ed.',
          'Điều kiện hỗn hợp (If mix — đầu 3, đuôi 2): Giả định việc đã xảy ra ở quá khứ (yesterday, last, ago) ảnh hưởng tới kết quả ở hiện tại (now, today) → If + S + had + PP, S + would/could + V_inf.',
          'Cấu trúc rút gọn "Nếu không vì / Nếu không có...": Without / But for + N = If it weren’t for (If 2) = If it hadn’t been for (If 3).',
        ],
        formulas: [
          { label: 'Loại 3', formula: 'If + S + had + V3/ed, S + would/could + have + V3/ed' },
          { label: 'If mix (đầu 3, đuôi 2)', formula: 'If + S + had + PP (yesterday/last), S + would/could + V_inf (now/today)' },
          { label: 'Without / But for', formula: 'Without / But for + N = If it hadn’t been for + N (If 3)' },
        ],
        examples: [{ en: 'If they had backed up the server, they would not have lost the records.', vi: 'Nếu họ đã sao lưu máy chủ, họ đã không làm mất hồ sơ.' }],
        commonMistakes: [{ wrong: 'If we had left earlier, we would catch the express train.', right: 'If we had left earlier, we would have caught the express train.', explanationVi: 'Sự việc đã xảy ra trong quá khứ -> mệnh đề chính phải là "would have caught".' }],
        toeicExamples: [{ en: 'Had the audit started earlier, the discrepancy would have been detected sooner.', vi: 'Nếu cuộc kiểm toán bắt đầu sớm hơn, sự chênh lệch đã được phát hiện sớm hơn.' }],
        practice: [{ prompt: 'If the courier had checked the postal code, the parcel _______ on time.', options: ['would arrive', 'would have arrived', 'will arrive', 'arrived'], correctIndex: 1, explanationVi: 'Mệnh đề If chia "had checked" -> điều kiện loại 3 -> "would have arrived".', difficulty: 'intermediate' }],
        mastery: [{ prompt: 'The launch would not have been delayed if the prototype _______ safety testing.', options: ['passed', 'has passed', 'had passed', 'would pass'], correctIndex: 2, explanationVi: 'Mệnh đề chính "would not have been delayed" -> điều kiện loại 3 -> "had passed".', difficulty: 'intermediate' }],
      }),
      buildLesson('zone-6-conditionals', {
        id: 'cond-unless',
        order: 5,
        title: 'Unless',
        titleVi: 'Cấu Trúc Unless (= If ... not)',
        summaryVi: 'Cách dùng Unless, Provided that, As long as và tránh bẫy phủ định kép với Unless.',
        explanationVi: [
          '"Unless" mang nghĩa "trừ khi / nếu không" (= If ... not). Do đó mệnh đề sau Unless thường ở dạng khẳng định.',
          'Các liên từ điều kiện tương đương "If": provided (that), providing (that), as long as, on condition that.',
        ],
        formulas: [{ label: 'Tương đương', formula: 'Unless + S + V(khẳng định) = If + S + do/does not + V' }],
        examples: [{ en: 'Unless you cancel 24 hours in advance, a fee will apply.', vi: 'Trừ khi bạn hủy trước 24 giờ, một khoản phí sẽ được áp dụng.' }],
        commonMistakes: [{ wrong: 'Unless you do not confirm, the booking expires.', right: 'Unless you confirm, the booking expires.', explanationVi: 'Không dùng "do not" ngay sau "Unless" vì sẽ bị sai nghĩa phủ định kép.' }],
        toeicExamples: [{ en: 'The warranty remains valid provided that you keep the original receipt.', vi: 'Bảo hành vẫn còn hiệu lực với điều kiện bạn giữ hóa đơn gốc.' }],
        practice: [{ prompt: '_______ written notice is given thirty days ahead, the lease renews automatically.', options: ['Unless', 'Without', 'Despite', 'Except'], correctIndex: 0, explanationVi: 'Theo sau là mệnh đề "written notice is given" với nghĩa "Trừ khi..." -> "Unless".', difficulty: 'intermediate' }],
        mastery: [{ prompt: 'You may borrow lab instruments _______ you sign the equipment logbook.', options: ['unless', 'provided that', 'despite', 'in case of'], correctIndex: 1, explanationVi: '"Provided that" (= với điều kiện là) theo sau bởi mệnh đề.', difficulty: 'intermediate' }],
      }),
      buildLesson('zone-6-conditionals', {
        id: 'cond-inversion',
        order: 6,
        title: 'Inversion in Conditionals',
        titleVi: 'Đảo Ngữ Câu Điều Kiện (Should / Were / Had)',
        summaryVi: 'Điểm ngữ pháp 800+ TOEIC cực kỳ phổ biến trong email thương mại trang trọng!',
        explanationVi: [
          'Bỏ "If" và đảo trợ động từ lên đầu câu để tạo văn phong trang trọng:',
          'Loại 1: Should + S + V_inf, ... (= If S should V_inf)',
          'Loại 2: Were + S + (to V / N / Adj), ... (= If S were ...)',
          'Loại 3: Had + S + V3/ed, ... (= If S had V3/ed)',
        ],
        formulas: [
          { label: 'Đảo ngữ Loại 1', formula: 'Should + S + V_inf, S + will/please + V' },
          { label: 'Đảo ngữ Loại 2', formula: 'Were + S + to V, S + would + V_inf' },
          { label: 'Đảo ngữ Loại 3', formula: 'Had + S + V3/ed, S + would have + V3/ed' },
        ],
        examples: [
          { en: 'Should you have any questions, please contact our support desk.', vi: 'Nếu bạn có bất kỳ câu hỏi nào, vui lòng liên hệ bộ phận hỗ trợ.' },
          { en: 'Had we known about the storm, we would have rescheduled.', vi: 'Nếu chúng tôi biết về cơn bão, chúng tôi đã dời lịch rồi.' },
        ],
        commonMistakes: [{ wrong: 'Should you has any concerns, call extension 402.', right: 'Should you have any concerns, call extension 402.', explanationVi: 'Sau "Should + S" động từ luôn là nguyên mẫu ("have").' }],
        toeicExamples: [{ en: 'Should any item arrive missing components, notify customer care immediately.', vi: 'Nếu bất kỳ sản phẩm nào giao thiếu linh kiện, hãy báo ngay cho chăm sóc khách hàng.' }],
        practice: [
          {
            prompt: '_______ you need to modify your itinerary, please contact the travel coordinator.',
            options: ['Should', 'Had', 'Were', 'Did'],
            correctIndex: 0,
            explanationVi: 'Đảo ngữ điều kiện loại 1: "Should + S + V_inf (need)" = Nếu bạn cần...',
            difficulty: 'advanced',
            sentenceOrder: ['Should', 'you', 'need', 'help,', 'please', 'email', 'support.'],
            trueFalse: { statement: '"Should you have any questions" is a formal inverted Type 1 conditional.', isTrue: true },
          },
        ],
        mastery: [
          {
            prompt: '_______ the company invested in solar panels earlier, utility costs would have dropped sooner.',
            options: ['Should', 'Were', 'Had', 'If'],
            correctIndex: 2,
            explanationVi: 'Mệnh đề chính "would have dropped" (loại 3) + phân từ "invested" -> đảo ngữ loại 3 dùng "Had".',
            difficulty: 'advanced',
          },
        ],
      }),
    ],
  },

  // =========================================================================
  // ZONE 7: VERB MASTERY (5 lessons)
  // =========================================================================
  {
    id: 'zone-7-verbs',
    number: 7,
    title: 'Verb Mastery',
    titleVi: 'Làm Chủ Động Từ Nâng Cao',
    description: 'Master modal verbs, gerunds, infinitives, TOEIC verb patterns, and participles.',
    icon: 'Zap',
    color: 'rose',
    lessons: [
      buildLesson('zone-7-verbs', {
        id: 'vm-modals',
        order: 1,
        title: 'Modal Verbs',
        titleVi: 'Động Từ Khuyết Thiếu (Modals)',
        summaryVi: 'Phân biệt must / have to / should / may / might / could và modal hoàn thành (must have V3, should have V3).',
        explanationVi: [
          'Sau tất cả modal verbs (can, could, may, might, must, should, will, would) luôn là động từ nguyên mẫu không "to".',
          'Mức độ bắt buộc: MUST (bắt buộc chủ quan / suy đoán chắc chắn) > HAVE TO (bắt buộc từ quy định bên ngoài) > SHOULD / OUGHT TO / HAD BETTER (nên). Phủ định: MUSTN’T (cấm) ≠ DON’T HAVE TO / NEEDN’T (không cần thiết).',
          'Mạch văn quá khứ: must have + PP (ắt hẳn đã) >< can’t/couldn’t have + PP (chắc chắn đã không); should have + PP (nhẽ ra đã nên làm); needn’t have + PP (không cần nhưng ĐÃ làm) ≠ didn’t need to (không cần và ĐÃ KHÔNG làm).',
          'Suy đoán hành động ĐANG diễn ra ở hiện tại: S + Modal + be + V-ing (e.g., He must be studying now).',
          'Đặc biệt với NEED: Chủ ngữ NGƯỜI → need to V / don’t need to V = needn’t V_inf; Chủ ngữ VẬT (mang nghĩa bị động) → need + V-ing = need + to be + PP (The house needs repairing = needs to be repaired; phủ định: needn’t be repaired).',
        ],
        formulas: [
          { label: 'Cơ bản & Đang diễn ra', formula: 'S + Modal + V_inf | S + Modal + be + V-ing (đang diễn ra)' },
          { label: 'Quá khứ (Past Modals)', formula: 'must/can’t/should/could/might/needn’t + have + V3/ed' },
        ],
        examples: [{ en: 'All visitors must display a temporary pass while on campus.', vi: 'Mọi khách đến thăm phải đeo thẻ tạm trong khuôn viên.' }],
        commonMistakes: [{ wrong: 'Applicants must to attach a cover letter.', right: 'Applicants must attach a cover letter.', explanationVi: 'Không dùng "to" sau "must".' }],
        toeicExamples: [{ en: 'The flight delay may affect the afternoon keynote schedule.', vi: 'Chuyến bay bị trễ có thể ảnh hưởng đến lịch diễn thuyết buổi chiều.' }],
        practice: [{ prompt: 'You _______ have backed up the spreadsheet before running the macro; now the edits are gone.', options: ['must', 'should', 'can', 'will'], correctIndex: 1, explanationVi: '"Should have V3" diễn tả sự tiếc nuối việc đáng lẽ nên làm nhưng đã không làm.', difficulty: 'intermediate' }],
        mastery: [{ prompt: 'Temporary contractors _______ access the payroll database without executive authorization.', options: ['may not', 'must not to', 'cannot to', 'might not to'], correctIndex: 0, explanationVi: 'Cấm đoán lịch sự trong quy định công ty -> "may not + V_inf".', difficulty: 'beginner' }],
      }),
      buildLesson('zone-7-verbs', {
        id: 'vm-gerunds',
        order: 2,
        title: 'Gerunds (V-ing)',
        titleVi: 'Danh Động Từ (Gerunds)',
        summaryVi: 'Danh sách động từ và cụm giới từ bắt buộc đi với V-ing trong TOEIC.',
        explanationVi: [
          '99 Cấu trúc V-ing (PDF 11–12): avoid, consider, delay/postpone/put off, deny, enjoy, finish, imagine, involve, keep on, mind, miss, practise, quit, recall, resent, resist, risk, suggest, tolerate, can’t help/stand/bear, spend/waste time, It’s no good/use/worth, There is no point (in), have difficulty/trouble/fun...',
          'Bẫy "TO + V-ing" (TO là giới từ): look forward to, object to, be opposed to, be committed to, contribute to, dedicate/devote to, be/get used to (= accustomed to), get round to, in addition to, subject to, when it comes to, with a view to / with an eye to + V-ing!',
        ],
        formulas: [
          { label: 'Bẫy "to + V-ing"', formula: 'look forward to / committed to / object to / with a view to / when it comes to + V-ing' },
          { label: 'Cấu trúc vô ích', formula: 'It’s no good/use/worth + V-ing  |  There is no point (in) + V-ing  ≠  It’s useless/pointless + to V' },
        ],
        examples: [{ en: 'We look forward to welcoming you to our annual summit.', vi: 'Chúng tôi mong đợi được chào đón bạn tới hội nghị thượng đỉnh thường niên.' }],
        commonMistakes: [{ wrong: 'We are committed to provide sustainable packaging.', right: 'We are committed to providing sustainable packaging.', explanationVi: '"To" trong "be committed to" là giới từ -> bắt buộc dùng V-ing ("providing").' }],
        toeicExamples: [{ en: 'The committee considered relocating the branch to a larger office park.', vi: 'Ủy ban đã cân nhắc việc di dời chi nhánh sang khu văn phòng lớn hơn.' }],
        practice: [{ prompt: 'Our hospitality team is dedicated to _______ memorable guest experiences.', options: ['deliver', 'delivering', 'delivered', 'delivery of'], correctIndex: 1, explanationVi: 'Cụm "be dedicated to + V-ing" -> "delivering".', difficulty: 'intermediate', errorSentence: { segments: ['We look forward', 'to meet', 'your engineering team', 'next week.'], errorSegmentIndex: 1, correction: 'to meeting' } }],
        mastery: [{ prompt: 'To reduce overhead, management decided to postpone _______ additional office space.', options: ['lease', 'to lease', 'leasing', 'leased'], correctIndex: 2, explanationVi: 'Sau động từ "postpone" luôn dùng V-ing -> "leasing".', difficulty: 'intermediate' }],
      }),
      buildLesson('zone-7-verbs', {
        id: 'vm-infinitives',
        order: 3,
        title: 'Infinitives (to V)',
        titleVi: 'Động Từ Nguyên Mẫu Có To',
        summaryVi: 'Các động từ đi với to-V, diễn tả mục đích (in order to / so as to) và cấu trúc "It is + Adj + to V".',
        explanationVi: [
          'Động từ theo sau bởi to-V: decide, plan, expect, promise, agree, refuse, afford, fail, manage, strive, intend.',
          'Động từ + Tân ngữ + to-V (cực hay ra TOEIC): advise, allow, encourage, enable, invite, persuade, remind, require, ask + O + to V.',
        ],
        formulas: [
          { label: 'V + O + to V', formula: 'encourage / enable / require / remind + O + to V' },
        ],
        examples: [{ en: 'The handbook reminds staff to lock workstations before leaving.', vi: 'Sổ tay nhắc nhở nhân viên khóa máy tính trước khi ra về.' }],
        commonMistakes: [{ wrong: 'Management encouraged employees attending the seminar.', right: 'Management encouraged employees to attend the seminar.', explanationVi: 'Cấu trúc chuẩn là "encourage + O + to V".' }],
        toeicExamples: [{ en: 'In order to qualify for express shipping, orders must exceed $100.', vi: 'Để đủ điều kiện giao nhanh, đơn hàng phải vượt quá 100 đô la.' }],
        practice: [{ prompt: 'The regional director urged all supervisors _______ the safety briefing promptly.', options: ['attend', 'attending', 'to attend', 'attended'], correctIndex: 2, explanationVi: 'Cấu trúc "urge + O + to V" -> "to attend".', difficulty: 'beginner' }],
        mastery: [{ prompt: 'Our team strives _______ every client inquiry within two business hours.', options: ['resolving', 'to resolve', 'resolve', 'resolved'], correctIndex: 1, explanationVi: 'Sau "strive" (nỗ lực) dùng "to V" -> "to resolve".', difficulty: 'intermediate' }],
      }),
      buildLesson('zone-7-verbs', {
        id: 'vm-verb-patterns',
        order: 4,
        title: 'Verb Patterns',
        titleVi: 'Động Từ Đổi Nghĩa (V-ing vs to V) & Cầu Khiến',
        summaryVi: 'Phân biệt remember/stop/try/regret + V-ing vs to-V và thể cầu khiến have/get/make/let.',
        explanationVi: [
          '12 Động từ đổi nghĩa (PDF): stop (ngừng hẳn V-ing ≠ dừng để làm to V); go on (tiếp tục V-ing ≠ chuyển việc to V); remember/forget (đã làm V-ing ≠ chưa làm to V); regret (hối hận V-ing ≠ tiếc khi thông báo to V); try (thử V-ing ≠ cố gắng to V); propose/mean (đề nghị/có nghĩa V-ing ≠ dự định to V).',
          'Nhóm "2 khuyên (advise/recommend) · 2 cho phép (allow/permit) · 1 cấm (forbid)": KHÔNG có tân ngữ + V-ing; CÓ tân ngữ (hoặc bị động) + TO V0.',
          'Thể cầu khiến & Cấu trúc nâng cao: have/get + vật + PP; make + oneself + PP (make herself heard/understood); và 20 động từ KHÔNG đổi được tân ngữ (explain/suggest/describe/announce/introduce + sth + TO + sb).',
        ],
        formulas: [
          { label: 'Cầu khiến chủ động', formula: 'have + person + V_inf | get + person + to V' },
          { label: 'Cầu khiến bị động', formula: 'have / get + thing + V3/ed' },
        ],
        examples: [{ en: 'We had the brochure translated into four languages.', vi: 'Chúng tôi đã nhờ dịch cuốn giới thiệu sang bốn ngôn ngữ.' }],
        commonMistakes: [{ wrong: 'Please have the technician to inspect the projector.', right: 'Please have the technician inspect the projector.', explanationVi: 'Sau "have + người" dùng động từ nguyên mẫu không to ("inspect").' }],
        toeicExamples: [{ en: 'We regret to inform you that the evening workshop has reached capacity.', vi: 'Chúng tôi lấy làm tiếc phải thông báo rằng hội thảo tối nay đã kín chỗ.' }],
        practice: [{ prompt: 'Before the inspection, the manager had the entire warehouse _______.', options: ['reorganize', 'reorganizing', 'reorganized', 'to reorganize'], correctIndex: 2, explanationVi: 'Cầu khiến bị động "have + vật (warehouse) + V3/ed" -> "reorganized".', difficulty: 'intermediate' }],
        mastery: [{ prompt: 'Ms. Cho got the legal team _______ the non-disclosure clause before noon.', options: ['review', 'to review', 'reviewed', 'reviewing'], correctIndex: 1, explanationVi: 'Cầu khiến chủ động với "get + người + to V" -> "to review".', difficulty: 'intermediate' }],
      }),
      buildLesson('zone-7-verbs', {
        id: 'vm-participles',
        order: 5,
        title: 'Participles & Participle Clauses',
        titleVi: 'Phân Từ & Mệnh Đề Phân Từ',
        summaryVi: 'Dùng V-ing và V3/ed làm tính từ hoặc mở đầu câu rút gọn cùng chủ ngữ.',
        explanationVi: [
          'Rút gọn CÙNG chủ ngữ (PDF): if/unless/whether/although/though/when rút được cả Chủ động (V-ing) & Bị động (PP); after/before/since/while chỉ rút Chủ động; once/until/whenever/where/wherever/as chỉ rút Bị động (Once finished, ...).',
          'Rút gọn KHÁC chủ ngữ (Cấu trúc độc lập — Absolute): (1) N + V-ing (Weather permitting, ...; There being nothing else to do, ...); (2) N + PP (Her room cleaned, ...); (3) N + giới từ/tính từ (book in hand); (4) WITH + S + V-ing/adj (With my mother being ill, ...).',
        ],
        formulas: [
          { label: 'Cùng S vs Khác S', formula: 'Cùng S: V-ing / V3-ed ..., S + V  |  Khác S: N + V-ing / N + PP / With + S + V-ing ..., S + V' },
        ],
        examples: [{ en: 'Built in 1998, the terminal underwent a major renovation last year.', vi: 'Được xây năm 1998, nhà ga đã trải qua đợt cải tạo lớn năm ngoái.' }],
        commonMistakes: [{ wrong: 'Designing for frequent travelers, this backpack weighs under 1 kg.', right: 'Designed for frequent travelers, this backpack weighs under 1 kg.', explanationVi: 'Chủ ngữ "this backpack" được thiết kế (bị động) -> dùng "Designed".' }],
        toeicExamples: [{ en: 'Attached to this email is the updated vendor directory.', vi: 'Đính kèm theo email này là danh bạ nhà cung cấp cập nhật.' }],
        practice: [{ prompt: '_______ with state-of-the-art sensors, the vehicle monitors tire pressure automatically.', options: ['Equipping', 'Equipped', 'Equip', 'To equip'], correctIndex: 1, explanationVi: 'Chủ ngữ "the vehicle" được trang bị (bị động) -> phân từ hai "Equipped".', difficulty: 'intermediate' }],
        mastery: [{ prompt: '_______ over twenty years of retail leadership, Mr. Alvarez quickly revitalized the brand.', options: ['Bringing', 'Brought', 'Bring', 'Having been brought'], correctIndex: 0, explanationVi: 'Chủ ngữ "Mr. Alvarez" chủ động mang theo kinh nghiệm -> "Bringing".', difficulty: 'advanced' }],
      }),
    ],
  },
];
