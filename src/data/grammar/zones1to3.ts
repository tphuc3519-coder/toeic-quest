import { GrammarZone } from '../../types';
import { buildLesson } from './builder';

export const GRAMMAR_ZONES_1_TO_3: GrammarZone[] = [
  // =========================================================================
  // ZONE 1: TENSES (12 lessons)
  // =========================================================================
  {
    id: 'zone-1-tenses',
    number: 1,
    title: 'Tenses',
    titleVi: '12 Thì Tiếng Anh',
    description: 'Master all 12 English tenses, time signals, and TOEIC verb-tense traps.',
    icon: 'Clock',
    color: 'indigo',
    lessons: [
      buildLesson('zone-1-tenses', {
        id: 'tense-present-simple',
        order: 1,
        title: 'Present Simple',
        titleVi: 'Thì Hiện Tại Đơn',
        summaryVi: 'Diễn tả thói quen, sự thật hiển nhiên, lịch trình cố định và chính sách công ty.',
        explanationVi: [
          'Dùng để diễn tả hành động lặp đi lặp lại, thói quen, quy định cố định hoặc sự thật hiển nhiên.',
          'Trong TOEIC, thì Hiện tại đơn xuất hiện rất nhiều khi nói về lịch trình tàu xe, giờ làm việc, chính sách công ty và tần suất (always, usually, every quarter, regularly).',
          'Với chủ ngữ ngôi thứ ba số ít (he, she, it, danh từ số ít), động từ thường thêm -s hoặc -es.',
        ],
        formulas: [
          { label: 'Khẳng định (+)', formula: 'S + V(s/es) + O', note: 'He/She/It + V(s/es)' },
          { label: 'Phủ định (-)', formula: 'S + do/does + not + V_inf' },
          { label: 'Nghi vấn (?)', formula: 'Do/Does + S + V_inf?' },
        ],
        examples: [
          { en: 'The shuttle bus departs every twenty minutes.', vi: 'Xe buýt trung chuyển khởi hành mỗi 20 phút.' },
          { en: 'Our branch does not accept personal checks.', vi: 'Chi nhánh của chúng tôi không chấp nhận séc cá nhân.' },
        ],
        commonMistakes: [
          {
            wrong: 'The director review the budget every Monday.',
            right: 'The director reviews the budget every Monday.',
            explanationVi: 'Chủ ngữ số ít "The director" bắt buộc động từ phải chia thêm -s ("reviews").',
          },
          {
            wrong: 'Does the office opens at 8 A.M.?',
            right: 'Does the office open at 8 A.M.?',
            explanationVi: 'Sau trợ động từ "does", động từ chính trở về nguyên mẫu không chia.',
          },
        ],
        toeicExamples: [
          { en: 'All quarterly audits take place in the main conference room.', vi: 'Tất cả các cuộc kiểm toán hàng quý diễn ra tại phòng họp chính.' },
          { en: 'Apex Logistics ships orders within two business days.', vi: 'Apex Logistics giao đơn hàng trong vòng hai ngày làm việc.' },
        ],
        practice: [
          {
            prompt: 'The regional warehouse _______ inventory levels every Friday afternoon.',
            options: ['check', 'checks', 'checking', 'checked'],
            correctIndex: 1,
            explanationVi: '"Every Friday afternoon" chỉ thói quen định kỳ -> Hiện tại đơn; chủ ngữ số ít "The regional warehouse" -> "checks".',
            difficulty: 'beginner',
            errorSentence: { segments: ['The regional warehouse', 'check', 'inventory levels', 'every Friday afternoon.'], errorSegmentIndex: 1, correction: 'checks' },
            sentenceOrder: ['The', 'regional', 'warehouse', 'checks', 'inventory', 'every', 'Friday.'],
            trueFalse: { statement: 'Present Simple uses "does + V-s" in questions with singular subjects.', isTrue: false },
          },
          {
            prompt: 'Most employees _______ the commuter train to reach the downtown office.',
            options: ['takes', 'taking', 'take', 'are taken'],
            correctIndex: 2,
            explanationVi: 'Chủ ngữ số nhiều "Most employees" dùng động từ nguyên mẫu "take".',
            difficulty: 'beginner',
            trueFalse: { statement: 'Fixed timetables such as train schedules often use Present Simple.', isTrue: true },
          },
          {
            prompt: 'Ms. Tanaka _______ not authorize overtime without prior written approval.',
            options: ['do', 'does', 'is', 'has'],
            correctIndex: 1,
            explanationVi: 'Phủ định với động từ thường "authorize" và chủ ngữ số ít "Ms. Tanaka" dùng trợ động từ "does".',
            difficulty: 'beginner',
          },
        ],
        mastery: [
          {
            prompt: 'The customer care center _______ open until 9:00 P.M. on weekdays.',
            options: ['remain', 'remains', 'remaining', 'to remain'],
            correctIndex: 1,
            explanationVi: 'Chủ ngữ số ít "The customer care center" + lịch làm việc cố định -> "remains".',
            difficulty: 'beginner',
          },
          {
            prompt: 'Each invoice _______ a breakdown of labor and material costs.',
            options: ['include', 'includes', 'including', 'are including'],
            correctIndex: 1,
            explanationVi: '"Each + danh từ số ít" luôn đi với động từ số ít -> "includes".',
            difficulty: 'intermediate',
          },
          {
            prompt: '_______ the new security badge grant access to the rooftop lab?',
            options: ['Do', 'Is', 'Does', 'Are'],
            correctIndex: 2,
            explanationVi: 'Câu hỏi với động từ thường "grant" và chủ ngữ số ít -> "Does".',
            difficulty: 'beginner',
          },
        ],
      }),
      buildLesson('zone-1-tenses', {
        id: 'tense-present-continuous',
        order: 2,
        title: 'Present Continuous',
        titleVi: 'Thì Hiện Tại Tiếp Diễn',
        summaryVi: 'Diễn tả hành động đang diễn ra tại thời điểm nói, dự án tạm thời, hoặc kế hoạch gần đã sắp xếp.',
        explanationVi: [
          'Dùng cho hành động đang diễn ra ngay lúc nói (now, at the moment, currently) hoặc dự án đang tiến hành trong giai đoạn hiện tại.',
          'Cũng dùng cho kế hoạch cá nhân/công việc đã lên lịch chắc chắn trong tương lai gần.',
          'Lưu ý: Các động từ trạng thái (know, believe, own, belong, consist of) thường KHÔNG chia ở thì tiếp diễn.',
        ],
        formulas: [
          { label: 'Khẳng định (+)', formula: 'S + am/is/are + V-ing' },
          { label: 'Phủ định (-)', formula: 'S + am/is/are + not + V-ing' },
          { label: 'Nghi vấn (?)', formula: 'Am/Is/Are + S + V-ing?' },
        ],
        examples: [
          { en: 'The IT team is currently upgrading the billing server.', vi: 'Đội ngũ CNTT hiện đang nâng cấp máy chủ thanh toán.' },
          { en: 'We are meeting the suppliers tomorrow morning.', vi: 'Chúng tôi sẽ gặp các nhà cung cấp vào sáng mai.' },
        ],
        commonMistakes: [
          {
            wrong: 'Our team currently developing a mobile app.',
            right: 'Our team is currently developing a mobile app.',
            explanationVi: 'Không được bỏ trợ động từ to be (am/is/are) trước V-ing.',
          },
        ],
        toeicExamples: [
          { en: 'Management is reviewing applications for the sales director position.', vi: 'Ban quản lý đang xem xét hồ sơ cho vị trí giám đốc kinh doanh.' },
        ],
        practice: [
          {
            prompt: 'The engineering department _______ a prototype for next month’s trade show.',
            options: ['is currently testing', 'currently test', 'has test', 'tested now'],
            correctIndex: 0,
            explanationVi: 'Trạng từ "currently" là dấu hiệu điển hình của thì Hiện tại tiếp diễn -> "is currently testing".',
            difficulty: 'beginner',
            errorSentence: { segments: ['The engineering team', 'currently testing', 'a new prototype', 'in the lab.'], errorSegmentIndex: 1, correction: 'is currently testing' },
            sentenceOrder: ['The', 'IT', 'team', 'is', 'upgrading', 'the', 'server', 'now.'],
            trueFalse: { statement: 'Stative verbs like "know" and "belong" are normally used in Present Continuous.', isTrue: false },
          },
          {
            prompt: 'Several contractors _______ the west wing lobby this week.',
            options: ['renovate', 'is renovating', 'are renovating', 'renovated'],
            correctIndex: 2,
            explanationVi: 'Hành động tạm thời đang diễn ra "this week" + chủ ngữ số nhiều "Several contractors" -> "are renovating".',
            difficulty: 'beginner',
          },
        ],
        mastery: [
          {
            prompt: 'Please hold while I _______ your call to the accounting desk.',
            options: ['transfer', 'am transferring', 'transferred', 'have transfer'],
            correctIndex: 1,
            explanationVi: 'Hành động đang xảy ra ngay tại lúc nói ("Please hold while...") -> "am transferring".',
            difficulty: 'intermediate',
          },
          {
            prompt: 'At the moment, the board _______ two competing proposals.',
            options: ['evaluates', 'is evaluating', 'evaluated', 'will evaluated'],
            correctIndex: 1,
            explanationVi: '"At the moment" -> Hiện tại tiếp diễn: "is evaluating".',
            difficulty: 'beginner',
          },
        ],
      }),
      buildLesson('zone-1-tenses', {
        id: 'tense-present-perfect',
        order: 3,
        title: 'Present Perfect',
        titleVi: 'Thì Hiện Tại Hoàn Thành',
        summaryVi: 'Diễn tả hành động bắt đầu trong quá khứ kéo dài tới hiện tại hoặc vừa mới hoàn tất còn kết quả ở hiện tại.',
        explanationVi: [
          'Kết nối quá khứ với hiện tại: sự việc bắt đầu trước đây và vẫn tiếp tục (since + mốc thời gian, for + khoảng thời gian).',
          'Dấu hiệu TOEIC kinh điển: since, for, over/in/during/for + the past/last + khoảng thời gian, recently = lately, already, yet, so far = up to now = to date, ever, số lần, so sánh nhất.',
          'Biến đổi QKĐ ⇔ HTHT (PDF): S + started/began + V-ing/to V + time ago ⇔ S + have/has + PP + for/since; The last time + S + V2 + was... ⇔ S + haven’t/hasn’t + PP + for/since; This is the first time + S + have/has + PP (bỏ not/never/before).',
          'Phân biệt: "has been to" (đã đến và đã trở về) ≠ "has gone to" (đang ở đó hoặc đang trên đường đến).',
        ],
        formulas: [
          { label: 'Khẳng định / Phủ định', formula: 'S + have/has + (not) + V3/ed  |  HTHT + since + QKĐ' },
          { label: 'Biến đổi started / last', formula: 'started/began ... ago ⇔ have/has + PP + for  |  last V2 ... ago ⇔ haven’t/hasn’t + PP + for' },
          { label: 'Lần đầu & Đảo ngữ Never', formula: 'This is the first time + S + have/has + PP ⇔ Never + have/has + S + PP + before' },
        ],
        examples: [
          { en: 'Revenue has grown by 18% since last January.', vi: 'Doanh thu đã tăng 18% kể từ tháng Giêng năm ngoái.' },
          { en: 'Have you finalized the travel itinerary yet?', vi: 'Bạn đã chốt lịch trình công tác chưa?' },
        ],
        commonMistakes: [
          {
            wrong: 'Mr. Lee works here since 2019.',
            right: 'Mr. Lee has worked here since 2019.',
            explanationVi: 'Có "since + mốc quá khứ" phải dùng Hiện tại hoàn thành thay vì Hiện tại đơn.',
          },
        ],
        toeicExamples: [
          { en: 'Over the past five years, the company has expanded into twelve markets.', vi: 'Trong 5 năm qua, công ty đã mở rộng sang 12 thị trường.' },
        ],
        practice: [
          {
            prompt: 'Sales of our solar inverters _______ steadily over the past three quarters.',
            options: ['rise', 'rose', 'have risen', 'are rising'],
            correctIndex: 2,
            explanationVi: '"Over the past three quarters" là dấu hiệu cực mạnh của Hiện tại hoàn thành; chủ ngữ "Sales" số nhiều -> "have risen".',
            difficulty: 'intermediate',
            errorSentence: { segments: ['Ms. Park', 'worked', 'at this headquarters', 'since 2018.'], errorSegmentIndex: 1, correction: 'has worked' },
            sentenceOrder: ['Revenue', 'has', 'grown', 'steadily', 'since', 'last', 'year.'],
            trueFalse: { statement: '"Over the past five years" commonly triggers the Present Perfect tense in TOEIC.', isTrue: true },
          },
          {
            prompt: 'The supplier _______ not yet confirmed the revised delivery date.',
            options: ['did', 'has', 'is', 'was'],
            correctIndex: 1,
            explanationVi: 'Có "not yet" + phân từ hai "confirmed" -> trợ động từ "has".',
            difficulty: 'beginner',
          },
        ],
        mastery: [
          {
            prompt: 'Ever since the branch relocated, foot traffic _______ significantly.',
            options: ['increases', 'increased', 'has increased', 'will increase'],
            correctIndex: 2,
            explanationVi: 'Mệnh đề "Ever since + Past Simple" đi với mệnh đề chính chia Hiện tại hoàn thành -> "has increased".',
            difficulty: 'intermediate',
          },
          {
            prompt: 'Our legal counsel _______ three separate compliance audits so far this year.',
            options: ['completes', 'has completed', 'completed', 'completing'],
            correctIndex: 1,
            explanationVi: '"So far this year" -> Hiện tại hoàn thành: "has completed".',
            difficulty: 'intermediate',
          },
        ],
      }),
      buildLesson('zone-1-tenses', {
        id: 'tense-present-perfect-continuous',
        order: 4,
        title: 'Present Perfect Continuous',
        titleVi: 'Thì Hiện Tại Hoàn Thành Tiếp Diễn',
        summaryVi: 'Nhấn mạnh tính liên tục và thời lượng của hành động bắt đầu trong quá khứ và vẫn đang tiếp diễn.',
        explanationVi: [
          'Nhấn mạnh hành động diễn ra liên tục không ngắt quãng cho tới hiện tại (all morning, for three hours, since 9 A.M.).',
          'Khác với Hiện tại hoàn thành (nhấn mạnh kết quả/số lượng), thì này nhấn mạnh quá trình và độ dài thời gian.',
        ],
        formulas: [
          { label: 'Khẳng định (+)', formula: 'S + have/has + been + V-ing' },
          { label: 'Phủ định (-)', formula: 'S + have/has + not + been + V-ing' },
        ],
        examples: [
          { en: 'The analysts have been reviewing the data all morning.', vi: 'Các chuyên viên phân tích đã xem xét dữ liệu suốt cả buổi sáng.' },
        ],
        commonMistakes: [
          {
            wrong: 'She has been working here for 2020.',
            right: 'She has been working here since 2020.',
            explanationVi: 'Dùng "since" cho mốc thời gian (2020), "for" cho khoảng thời gian (for 5 years).',
          },
        ],
        toeicExamples: [
          { en: 'Our R&D team has been testing the battery casing for six consecutive weeks.', vi: 'Đội R&D của chúng tôi đã thử nghiệm vỏ pin liên tục suốt 6 tuần liền.' },
        ],
        practice: [
          {
            prompt: 'The committee _______ candidate portfolios since early this morning.',
            options: ['has been reviewing', 'is reviewing', 'reviews', 'was reviewed'],
            correctIndex: 0,
            explanationVi: '"Since early this morning" nhấn mạnh hành động liên tục từ sáng đến hiện tại -> "has been reviewing".',
            difficulty: 'intermediate',
            sentenceOrder: ['They', 'have', 'been', 'negotiating', 'for', 'three', 'hours.'],
          },
        ],
        mastery: [
          {
            prompt: 'How long _______ with our logistics division?',
            options: ['have you been collaborating', 'are you collaborating', 'did you collaborating', 'do you collaborate'],
            correctIndex: 0,
            explanationVi: 'Câu hỏi "How long" về hành động đang tiếp diễn tới hiện tại dùng "have you been collaborating".',
            difficulty: 'intermediate',
          },
        ],
      }),
      buildLesson('zone-1-tenses', {
        id: 'tense-past-simple',
        order: 5,
        title: 'Past Simple',
        titleVi: 'Thì Quá Khứ Đơn',
        summaryVi: 'Diễn tả hành động đã xảy ra và kết thúc hoàn toàn tại một mốc thời gian xác định trong quá khứ.',
        explanationVi: [
          'Dùng khi có mốc thời gian cụ thể trong quá khứ: yesterday, last week/month/year, in 2022, two days ago.',
          'Rất quan trọng trong TOEIC: phân biệt Quá khứ đơn (đã chấm dứt) với Hiện tại hoàn thành (còn liên quan hiện tại).',
        ],
        formulas: [
          { label: 'Khẳng định (+)', formula: 'S + V2/V-ed' },
          { label: 'Phủ định (-)', formula: 'S + did + not + V_inf' },
          { label: 'Nghi vấn (?)', formula: 'Did + S + V_inf?' },
        ],
        examples: [
          { en: 'The company launched its flagship router in October.', vi: 'Công ty đã ra mắt bộ định tuyến chủ lực vào tháng Mười.' },
        ],
        commonMistakes: [
          {
            wrong: 'We have signed the lease last Friday.',
            right: 'We signed the lease last Friday.',
            explanationVi: 'Có mốc thời gian đã chấm dứt "last Friday" -> bắt buộc dùng Quá khứ đơn, không dùng Hiện tại hoàn thành.',
          },
        ],
        toeicExamples: [
          { en: 'Last quarter, operational expenses fell by nearly twelve percent.', vi: 'Quý trước, chi phí vận hành đã giảm gần 12%.' },
        ],
        practice: [
          {
            prompt: 'The board of directors _______ the merger proposal at yesterday’s session.',
            options: ['approves', 'approved', 'has approved', 'will approve'],
            correctIndex: 1,
            explanationVi: '"At yesterday’s session" là mốc thời gian cụ thể đã kết thúc -> Quá khứ đơn "approved".',
            difficulty: 'beginner',
            errorSentence: { segments: ['The CEO', 'has announced', 'the restructuring plan', 'last Tuesday.'], errorSegmentIndex: 1, correction: 'announced' },
            sentenceOrder: ['The', 'board', 'approved', 'the', 'budget', 'last', 'Monday.'],
          },
        ],
        mastery: [
          {
            prompt: 'Did the vendor _______ the updated warranty terms before shipping?',
            options: ['included', 'includes', 'include', 'including'],
            correctIndex: 2,
            explanationVi: 'Sau trợ động từ "Did", động từ chính luôn ở dạng nguyên mẫu -> "include".',
            difficulty: 'beginner',
          },
        ],
      }),
      buildLesson('zone-1-tenses', {
        id: 'tense-past-continuous',
        order: 6,
        title: 'Past Continuous',
        titleVi: 'Thì Quá Khứ Tiếp Diễn',
        summaryVi: 'Diễn tả hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ hoặc đang diễn ra thì hành động khác xen vào.',
        explanationVi: [
          'Thường đi cùng "when" (hành động ngắn xen vào chia Quá khứ đơn) hoặc "while" (hai hành động song song trong quá khứ).',
          'Dùng để mô tả bối cảnh tại một giờ cụ thể trong quá khứ (at 3 P.M. yesterday).',
        ],
        formulas: [
          { label: 'Khẳng định (+)', formula: 'S + was/were + V-ing' },
          { label: 'Hành động xen vào', formula: 'While + S + was/were + V-ing, S + V2/ed' },
        ],
        examples: [
          { en: 'The technician was inspecting the generator when the power went out.', vi: 'Kỹ thuật viên đang kiểm tra máy phát điện thì mất điện.' },
        ],
        commonMistakes: [
          {
            wrong: 'The clients were wait in the reception area.',
            right: 'The clients were waiting in the reception area.',
            explanationVi: 'Sau "were" phải là V-ing ("waiting"), không dùng động từ nguyên mẫu.',
          },
        ],
        toeicExamples: [
          { en: 'While the presenter was demonstrating the software, the projector overheated.', vi: 'Trong khi diễn giả đang trình diễn phần mềm, máy chiếu bị quá nhiệt.' },
        ],
        practice: [
          {
            prompt: 'Ms. Morales _______ the annual forecast when the fire alarm sounded.',
            options: ['presents', 'was presenting', 'has presented', 'is presenting'],
            correctIndex: 1,
            explanationVi: 'Hành động đang diễn ra trong quá khứ thì hành động khác ("sounded") xen vào -> "was presenting".',
            difficulty: 'beginner',
          },
        ],
        mastery: [
          {
            prompt: 'At 10 A.M. yesterday, the hiring panel _______ the final three candidates.',
            options: ['interviewed', 'was interviewing', 'is interviewing', 'has interviewed'],
            correctIndex: 1,
            explanationVi: 'Có giờ chính xác trong quá khứ ("At 10 A.M. yesterday") -> Quá khứ tiếp diễn "was interviewing".',
            difficulty: 'intermediate',
          },
        ],
      }),
      buildLesson('zone-1-tenses', {
        id: 'tense-past-perfect',
        order: 7,
        title: 'Past Perfect',
        titleVi: 'Thì Quá Khứ Hoàn Thành',
        summaryVi: 'Diễn tả hành động đã hoàn tất trước một thời điểm hoặc một hành động khác trong quá khứ.',
        explanationVi: [
          'Hành động xảy ra TRƯỚC chia Quá khứ hoàn thành (had + V3/ed), hành động xảy ra SAU chia Quá khứ đơn (V2/ed).',
          'Dấu hiệu TOEIC phổ biến: by the time + Past Simple, before + Past Simple, already, prior to + mốc quá khứ.',
        ],
        formulas: [
          { label: 'Khẳng định (+)', formula: 'S + had + V3/ed' },
          { label: 'Với By the time', formula: 'By the time + S1 + V2/ed, S2 + had + V3/ed' },
        ],
        examples: [
          { en: 'By the time the courier arrived, the office had already closed.', vi: 'Vào lúc nhân viên giao hàng đến, văn phòng đã đóng cửa rồi.' },
        ],
        commonMistakes: [
          {
            wrong: 'Before he joined our firm, he worked at three banks already.',
            right: 'Before he joined our firm, he had already worked at three banks.',
            explanationVi: 'Hành động xảy ra trước mốc quá khứ "joined" cần chia Quá khứ hoàn thành "had worked".',
          },
        ],
        toeicExamples: [
          { en: 'The auditor discovered that the branch had misfiled two tax receipts.', vi: 'Kiểm toán viên phát hiện chi nhánh đã lưu sai hai biên lai thuế.' },
        ],
        practice: [
          {
            prompt: 'By the time the conference began, all seats in the auditorium _______ taken.',
            options: ['have been', 'had been', 'were being', 'will be'],
            correctIndex: 1,
            explanationVi: '"By the time + began (quá khứ đơn)" -> mệnh đề chính chia Quá khứ hoàn thành bị động "had been".',
            difficulty: 'intermediate',
            sentenceOrder: ['The', 'office', 'had', 'closed', 'before', 'the', 'courier', 'arrived.'],
          },
        ],
        mastery: [
          {
            prompt: 'Prior to his promotion last May, Mr. Ortiz _______ the European sales desk for six years.',
            options: ['manages', 'has managed', 'had managed', 'will have managed'],
            correctIndex: 2,
            explanationVi: 'Trước một mốc quá khứ ("Prior to his promotion last May") -> Quá khứ hoàn thành "had managed".',
            difficulty: 'intermediate',
          },
        ],
      }),
      buildLesson('zone-1-tenses', {
        id: 'tense-past-perfect-continuous',
        order: 8,
        title: 'Past Perfect Continuous',
        titleVi: 'Thì Quá Khứ Hoàn Thành Tiếp Diễn',
        summaryVi: 'Nhấn mạnh thời lượng liên tục của một hành động diễn ra trước một mốc thời gian trong quá khứ.',
        explanationVi: [
          'Dùng để nhấn mạnh một hành động đã kéo dài liên tục bao lâu tính đến một thời điểm trong quá khứ.',
          'Thường đi kèm "for + khoảng thời gian" và "before / when / by the time + Past Simple".',
        ],
        formulas: [
          { label: 'Công thức', formula: 'S + had + been + V-ing (+ for + duration + before + Past Simple)' },
        ],
        examples: [
          { en: 'They had been negotiating for four months before signing the contract.', vi: 'Họ đã đàm phán suốt bốn tháng trước khi ký hợp đồng.' },
        ],
        commonMistakes: [
          {
            wrong: 'She has been waiting an hour when the train finally came.',
            right: 'She had been waiting for an hour when the train finally came.',
            explanationVi: 'Mốc "when the train finally came" ở quá khứ -> phải dùng "had been waiting", không dùng "has been".',
          },
        ],
        toeicExamples: [
          { en: 'The plant had been operating at full capacity for weeks before the maintenance shutdown.', vi: 'Nhà máy đã vận hành hết công suất nhiều tuần liền trước đợt dừng bảo trì.' },
        ],
        practice: [
          {
            prompt: 'The developers _______ on the security patch for 12 hours before releasing it.',
            options: ['had been working', 'have been working', 'are working', 'work'],
            correctIndex: 0,
            explanationVi: 'Hành động kéo dài 12 tiếng liên tục trước một hành động quá khứ -> "had been working".',
            difficulty: 'advanced',
          },
        ],
        mastery: [
          {
            prompt: 'Before the merger was finalized, both legal teams _______ intensively for weeks.',
            options: ['collaborate', 'had been collaborating', 'have collaborated', 'will collaborate'],
            correctIndex: 1,
            explanationVi: '"Before + was finalized (quá khứ)" + "for weeks" -> "had been collaborating".',
            difficulty: 'advanced',
          },
        ],
      }),
      buildLesson('zone-1-tenses', {
        id: 'tense-future-simple',
        order: 9,
        title: 'Future Simple',
        titleVi: 'Thì Tương Lai Đơn',
        summaryVi: 'Diễn tả dự đoán, quyết định tại thời điểm nói, lời hứa và thông báo chính thức về tương lai.',
        explanationVi: [
          'Trong TOEIC, "will + V_inf" xuất hiện thường xuyên trong thông báo công ty, thư mời và lịch trình tương lai (next week, shortly, soon, upcoming).',
          'Chú ý quy tắc mệnh đề thời gian: Sau when, as soon as, once, until, before, after — KHÔNG dùng "will", mà dùng Hiện tại đơn!',
        ],
        formulas: [
          { label: 'Khẳng định (+)', formula: 'S + will + V_inf' },
          { label: 'Mệnh đề thời gian', formula: 'When/Once + S + V(s/es), S + will + V_inf' },
        ],
        examples: [
          { en: 'The new cafeteria will open next Monday.', vi: 'Căn-tin mới sẽ mở cửa vào thứ Hai tới.' },
          { en: 'We will notify you as soon as the order arrives.', vi: 'Chúng tôi sẽ thông báo cho bạn ngay khi đơn hàng đến.' },
        ],
        commonMistakes: [
          {
            wrong: 'We will send the invoice when the shipment will arrive.',
            right: 'We will send the invoice when the shipment arrives.',
            explanationVi: 'Trong mệnh đề trạng ngữ chỉ thời gian bắt đầu bằng "when", dùng Hiện tại đơn thay cho Tương lai đơn.',
          },
        ],
        toeicExamples: [
          { en: 'All registered attendees will receive a digital badge via email tomorrow.', vi: 'Tất cả người tham dự đã đăng ký sẽ nhận thẻ điện tử qua email vào ngày mai.' },
        ],
        practice: [
          {
            prompt: 'Human Resources _______ the revised onboarding handbook next Wednesday.',
            options: ['distributes', 'distributed', 'will distribute', 'has distributed'],
            correctIndex: 2,
            explanationVi: '"Next Wednesday" chỉ tương lai -> Tương lai đơn "will distribute".',
            difficulty: 'beginner',
            errorSentence: { segments: ['Please email me', 'as soon as', 'the director will return', 'from Tokyo.'], errorSegmentIndex: 2, correction: 'the director returns' },
          },
        ],
        mastery: [
          {
            prompt: 'Once the inspector _______ the wiring, construction will resume immediately.',
            options: ['will approve', 'approves', 'approved', 'is approved'],
            correctIndex: 1,
            explanationVi: 'Mệnh đề thời gian với "Once" chia Hiện tại đơn thay cho tương lai -> "approves".',
            difficulty: 'intermediate',
          },
        ],
      }),
      buildLesson('zone-1-tenses', {
        id: 'tense-future-continuous',
        order: 10,
        title: 'Future Continuous',
        titleVi: 'Thì Tương Lai Tiếp Diễn',
        summaryVi: 'Diễn tả hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai.',
        explanationVi: [
          'Nhấn mạnh tại một thời điểm xác định trong tương lai (at 2 P.M. tomorrow, this time next week), hành động sẽ đang diễn ra.',
          'Cũng thường dùng để thông báo lịch trình đang thực hiện trong tương lai một cách lịch sự.',
        ],
        formulas: [
          { label: 'Công thức', formula: 'S + will + be + V-ing' },
        ],
        examples: [
          { en: 'This time tomorrow, our director will be flying to Singapore.', vi: 'Giờ này ngày mai, giám đốc của chúng tôi sẽ đang bay tới Singapore.' },
        ],
        commonMistakes: [
          {
            wrong: 'At 9 A.M. tomorrow, we will holding the quarterly briefing.',
            right: 'At 9 A.M. tomorrow, we will be holding the quarterly briefing.',
            explanationVi: 'Thiếu "be" giữa "will" và "V-ing".',
          },
        ],
        toeicExamples: [
          { en: 'During the conference, volunteers will be assisting guests at the south entrance.', vi: 'Trong suốt hội nghị, tình nguyện viên sẽ đang hỗ trợ khách tại lối vào phía nam.' },
        ],
        practice: [
          {
            prompt: 'At 3:00 P.M. tomorrow, the architects _______ the revised blueprints to the client.',
            options: ['will be presenting', 'will presented', 'present', 'have presented'],
            correctIndex: 0,
            explanationVi: 'Có mốc giờ cụ thể trong tương lai ("At 3:00 P.M. tomorrow") -> Tương lai tiếp diễn "will be presenting".',
            difficulty: 'intermediate',
          },
        ],
        mastery: [
          {
            prompt: 'This time next month, the logistics hub _______ over 5,000 parcels daily.',
            options: ['processed', 'will be processing', 'has processed', 'was processing'],
            correctIndex: 1,
            explanationVi: '"This time next month" là dấu hiệu kinh điển của Tương lai tiếp diễn -> "will be processing".',
            difficulty: 'intermediate',
          },
        ],
      }),
      buildLesson('zone-1-tenses', {
        id: 'tense-future-perfect',
        order: 11,
        title: 'Future Perfect',
        titleVi: 'Thì Tương Lai Hoàn Thành',
        summaryVi: 'Diễn tả hành động sẽ hoàn tất trước một thời điểm hoặc sự kiện trong tương lai.',
        explanationVi: [
          'Cực kỳ phổ biến trong TOEIC Part 5! Dấu hiệu vàng: "By + mốc tương lai" (by Friday, by the end of the quarter, by 2028) hoặc "By the time + Hiện tại đơn".',
          'Nhấn mạnh rằng vào lúc mốc tương lai đó đến, công việc đã xong.',
        ],
        formulas: [
          { label: 'Khẳng định (+)', formula: 'S + will + have + V3/ed' },
          { label: 'Dấu hiệu vàng', formula: 'By + future time / By the time + Present Simple, S + will have + V3/ed' },
        ],
        examples: [
          { en: 'By the end of June, we will have completed all store renovations.', vi: 'Tính đến cuối tháng Sáu, chúng tôi sẽ đã hoàn thành mọi đợt cải tạo cửa hàng.' },
        ],
        commonMistakes: [
          {
            wrong: 'By next year, the firm will completed five bridges.',
            right: 'By next year, the firm will have completed five bridges.',
            explanationVi: 'Phải có "have" giữa "will" và phân từ hai "completed".',
          },
        ],
        toeicExamples: [
          { en: 'By the time the CEO arrives, the catering staff will have set up the banquet hall.', vi: 'Vào lúc CEO đến, nhân viên tiệc sẽ đã bày biện xong phòng tiệc.' },
        ],
        practice: [
          {
            prompt: 'By the end of this fiscal year, the division _______ its carbon reduction target.',
            options: ['will achieve', 'will have achieved', 'has achieved', 'achieved'],
            correctIndex: 1,
            explanationVi: '"By the end of this fiscal year" -> mốc hoàn thành trong tương lai -> Tương lai hoàn thành "will have achieved".',
            difficulty: 'intermediate',
            sentenceOrder: ['By', 'Friday,', 'we', 'will', 'have', 'finished', 'the', 'audit.'],
            trueFalse: { statement: '"By the end of next month" is a classic signal for the Future Perfect tense.', isTrue: true },
          },
        ],
        mastery: [
          {
            prompt: 'By the time the new factory opens, the company _______ 200 local technicians.',
            options: ['will have trained', 'had trained', 'trained', 'is training'],
            correctIndex: 0,
            explanationVi: '"By the time + opens (Hiện tại đơn chỉ tương lai)" -> Tương lai hoàn thành "will have trained".',
            difficulty: 'advanced',
          },
        ],
      }),
      buildLesson('zone-1-tenses', {
        id: 'tense-future-perfect-continuous',
        order: 12,
        title: 'Future Perfect Continuous',
        titleVi: 'Thì Tương Lai Hoàn Thành Tiếp Diễn',
        summaryVi: 'Nhấn mạnh tổng thời lượng một hành động sẽ đã kéo dài liên tục tính đến một mốc thời gian trong tương lai.',
        explanationVi: [
          'Kết hợp hai yếu tố: mốc hoàn thành trong tương lai ("By next September") + khoảng thời gian ("for ten years").',
          'Nhấn mạnh sự bền bỉ, liên tục của hành động tính tới thời điểm tương lai đó.',
        ],
        formulas: [
          { label: 'Công thức', formula: 'By + future time, S + will + have + been + V-ing + for + duration' },
        ],
        examples: [
          { en: 'By December, Dr. Lin will have been leading the lab for a decade.', vi: 'Tính đến tháng Mười Hai, Tiến sĩ Lin sẽ đã dẫn dắt phòng thí nghiệm được tròn một thập kỷ.' },
        ],
        commonMistakes: [
          {
            wrong: 'By next spring, I will have working here for five years.',
            right: 'By next spring, I will have been working here for five years.',
            explanationVi: 'Cần có "been" trước V-ing trong thì Tương lai hoàn thành tiếp diễn.',
          },
        ],
        toeicExamples: [
          { en: 'By the end of the quarter, our support team will have been operating 24/7 for two full years.', vi: 'Tính đến cuối quý, đội hỗ trợ sẽ đã vận hành 24/7 liên tục được tròn hai năm.' },
        ],
        practice: [
          {
            prompt: 'By next April, Mr. Sato _______ with Horizon Corp for exactly fifteen years.',
            options: ['will have been working', 'has been working', 'had been working', 'is working'],
            correctIndex: 0,
            explanationVi: 'Có cả mốc tương lai ("By next April") lẫn khoảng thời gian ("for fifteen years") -> "will have been working".',
            difficulty: 'advanced',
          },
        ],
        mastery: [
          {
            prompt: 'By the time the lease expires, we _______ this building for twenty years.',
            options: ['will have been occupying', 'occupied', 'had occupied', 'occupy'],
            correctIndex: 0,
            explanationVi: '"By the time + expires" kết hợp "for twenty years" -> Tương lai hoàn thành tiếp diễn.',
            difficulty: 'advanced',
          },
        ],
      }),
    ],
  },

  // =========================================================================
  // ZONE 2: PARTS OF SPEECH (8 lessons)
  // =========================================================================
  {
    id: 'zone-2-pos',
    number: 2,
    title: 'Parts of Speech',
    titleVi: 'Từ Loại Cơ Bản',
    description: 'Identify nouns, verbs, adjectives, adverbs, pronouns, prepositions, conjunctions, and articles.',
    icon: 'Layers',
    color: 'teal',
    lessons: [
      buildLesson('zone-2-pos', {
        id: 'pos-nouns',
        order: 1,
        title: 'Nouns',
        titleVi: 'Danh Từ (Nouns)',
        summaryVi: 'Phân biệt danh từ đếm được, không đếm được, danh từ chỉ người/vật và hậu tố nhận diện trong TOEIC.',
        explanationVi: [
          'Danh từ gọi tên người, sự vật, khái niệm hoặc hành động. Trong TOEIC, danh từ không đếm được rất hay bẫy (information, equipment, luggage, advice, furniture, merchandise) — chúng KHÔNG thêm -s và KHÔNG đi với a/an.',
          'Hậu tố danh từ phổ biến: -tion/-sion (expansion), -ment (agreement), -ness (awareness), -ity (productivity), -ance/-ence (compliance), -er/-or/-ist (supervisor).',
        ],
        formulas: [
          { label: 'Hậu tố vật/khái niệm', formula: '-tion, -ment, -ity, -ness, -ance, -ence, -ship' },
          { label: 'Hậu tố chỉ người', formula: '-er, -or, -ist, -ant, -ee (employee, applicant)' },
        ],
        examples: [
          { en: 'The warehouse ordered new safety equipment.', vi: 'Nhà kho đã đặt mua thiết bị an toàn mới.' },
        ],
        commonMistakes: [
          {
            wrong: 'We need more informations before signing.',
            right: 'We need more information before signing.',
            explanationVi: '"Information" là danh từ không đếm được nên không bao giờ thêm -s.',
          },
        ],
        toeicExamples: [
          { en: 'Prompt confirmation of your reservation is greatly appreciated.', vi: 'Việc xác nhận đặt chỗ kịp thời của bạn được đánh giá rất cao.' },
        ],
        practice: [
          {
            prompt: 'The factory purchased advanced diagnostic _______ to reduce downtime.',
            options: ['equipments', 'equipment', 'equip', 'equipped'],
            correctIndex: 1,
            explanationVi: '"Equipment" là danh từ không đếm được, không có dạng số nhiều "equipments".',
            difficulty: 'beginner',
            errorSentence: { segments: ['Please store', 'all lab', 'equipments', 'in cabinet B.'], errorSegmentIndex: 2, correction: 'equipment' },
            trueFalse: { statement: '"Luggage", "equipment", and "merchandise" are uncountable nouns in English.', isTrue: true },
          },
          {
            prompt: 'Customer _______ remains the primary metric for our support division.',
            options: ['satisfy', 'satisfactory', 'satisfaction', 'satisfactorily'],
            correctIndex: 2,
            explanationVi: 'Cần danh từ đứng làm chủ ngữ ghép "Customer satisfaction" -> hậu tố -tion.',
            difficulty: 'beginner',
          },
        ],
        mastery: [
          {
            prompt: 'Every _______ must submit two references along with a resume.',
            options: ['apply', 'applicable', 'applicant', 'application'],
            correctIndex: 2,
            explanationVi: 'Ngữ cảnh cần danh từ chỉ NGƯỜI nộp đơn ("submit... a resume") -> "applicant".',
            difficulty: 'intermediate',
          },
        ],
      }),
      buildLesson('zone-2-pos', {
        id: 'pos-verbs',
        order: 2,
        title: 'Verbs',
        titleVi: 'Động Từ (Verbs)',
        summaryVi: 'Nắm vững ngoại động từ, nội động từ, động từ nối (linking verbs) và hậu tố động từ.',
        explanationVi: [
          'Ngoại động từ (transitive verbs) cần tân ngữ trực tiếp phía sau (e.g., discuss the plan — KHÔNG dùng "discuss about").',
          'Động từ nối (be, become, remain, seem, stay, appear) đi với TÍNH TỪ phía sau thay vì trạng từ.',
          'Hậu tố động từ thường gặp: -ize/-ise (finalize), -ify (clarify), -ate (evaluate), -en (strengthen).',
        ],
        formulas: [
          { label: 'Động từ nối + Tính từ', formula: 'S + remain / become / seem / stay + Adjective' },
          { label: 'Hậu tố động từ', formula: '-ize, -ify, -ate, -en' },
        ],
        examples: [
          { en: 'We must finalize the seating chart by noon.', vi: 'Chúng ta phải chốt sơ đồ chỗ ngồi trước buổi trưa.' },
        ],
        commonMistakes: [
          {
            wrong: 'Let us discuss about the marketing strategy.',
            right: 'Let us discuss the marketing strategy.',
            explanationVi: '"Discuss" là ngoại động từ, theo sau trực tiếp là tân ngữ, không dùng giới từ "about".',
          },
        ],
        toeicExamples: [
          { en: 'The new software will streamline invoice tracking across all branches.', vi: 'Phần mềm mới sẽ tinh giản việc theo dõi hóa đơn ở mọi chi nhánh.' },
        ],
        practice: [
          {
            prompt: 'To _______ customer trust, the bank introduced real-time fraud alerts.',
            options: ['strength', 'strong', 'strengthen', 'strongly'],
            correctIndex: 2,
            explanationVi: 'Sau "To" chỉ mục đích cần động từ nguyên mẫu -> hậu tố -en: "strengthen".',
            difficulty: 'beginner',
          },
        ],
        mastery: [
          {
            prompt: 'Despite rising fuel costs, ticket prices remained _______ throughout the summer.',
            options: ['stability', 'stably', 'stable', 'stabilize'],
            correctIndex: 2,
            explanationVi: '"Remain" là động từ nối (linking verb), theo sau bởi tính từ -> "stable".',
            difficulty: 'intermediate',
          },
        ],
      }),
      buildLesson('zone-2-pos', {
        id: 'pos-adjectives',
        order: 3,
        title: 'Adjectives',
        titleVi: 'Tính Từ (Adjectives)',
        summaryVi: 'Cách dùng tính từ mô tả danh từ, tính từ đuôi -ed vs -ing và các hậu tố tính từ TOEIC.',
        explanationVi: [
          'Tính từ đứng trước danh từ, sau động từ nối (Linking Verbs: be, become, seem, appear, look, feel, remain, stay, sound, smell, taste, grow, turn), sau đại từ bất định (something new), sau đo lường (5 years old, 10 storeys high), hoặc trong cấu trúc "find/consider/make/think + it + adj + to V".',
          'Bẫy PDF 18 quy tắc Tính từ: (a) Đuôi -ly nhưng là TÍNH TỪ (friendly, costly, likely, lovely, lonely, timely); (b) Chỉ đứng SAU to be — không đứng trước N (afraid, asleep, awake, alive, alone, alike, well, ill, unable → dùng a frightened boy / a healthy boy); (c) Đuôi -able/-ible có thể đứng sau N (all the tickets available).',
          'Trật tự Tính từ (OSASCOMP 11 vị trí): Hạn định → Số → Đánh giá → Kích thước → Phẩm chất → Tuổi → Hình dáng → Màu sắc → Nguồn gốc → Chất liệu → Mục đích.',
          '99% Người -ed / Vật -ing · 1% ngoại lệ: -ed chỉ bị tác động (polluted water), -ing chỉ bản chất (an interesting person).',
        ],
        formulas: [
          { label: 'Vị trí & OSASCOMP', formula: 'Det → Num → Opinion → Size → Quality → Age → Shape → Color → Origin → Material → Purpose + N' },
          { label: 'Linking vs Action Verb', formula: 'look/smell/taste (nghĩa bóng) + Adj  ≠  look at / smell (ngửi) / taste (nếm) + Adv' },
        ],
        examples: [
          { en: 'The workshop provided practical tips for new managers.', vi: 'Hội thảo cung cấp những mẹo thực tế cho các quản lý mới.' },
        ],
        commonMistakes: [
          {
            wrong: 'The clients were very impressing with the demo.',
            right: 'The clients were very impressed with the demo.',
            explanationVi: 'Chỉ cảm xúc bị ấn tượng của khách hàng -> dùng tính từ phân từ -ed ("impressed").',
          },
        ],
        toeicExamples: [
          { en: 'A comprehensive review of the safety manual is mandatory for all staff.', vi: 'Việc xem xét toàn diện sổ tay an toàn là bắt buộc đối với toàn bộ nhân viên.' },
        ],
        practice: [
          {
            prompt: 'The marketing team designed an _______ campaign for the product launch.',
            options: ['innovate', 'innovation', 'innovative', 'innovatively'],
            correctIndex: 2,
            explanationVi: 'Giữa mạo từ "an" và danh từ "campaign" cần tính từ -> "innovative".',
            difficulty: 'beginner',
            sentenceOrder: ['They', 'launched', 'an', 'innovative', 'marketing', 'campaign.'],
          },
        ],
        mastery: [
          {
            prompt: 'Subscribers were _______ with the faster download speeds.',
            options: ['pleasing', 'pleased', 'pleasure', 'please'],
            correctIndex: 1,
            explanationVi: 'Diễn tả cảm xúc hài lòng của người dùng ("Subscribers") -> "pleased".',
            difficulty: 'intermediate',
          },
        ],
      }),
      buildLesson('zone-2-pos', {
        id: 'pos-adverbs',
        order: 4,
        title: 'Adverbs',
        titleVi: 'Trạng Từ (Adverbs)',
        summaryVi: 'Chức năng bổ nghĩa cho động từ, tính từ, trạng từ khác hoặc cả câu; cẩn thận bẫy trạng từ đặc biệt.',
        explanationVi: [
          'Trạng từ bổ nghĩa cho động từ (work efficiently), tính từ (highly competitive), trạng từ khác (very quickly), hoặc cả câu đầu câu có dấu phẩy (Fortunately, Traditionally, Frankly speaking,...).',
          'Bẫy PDF: "hard" (vừa adj vừa adv = chăm chỉ/mưa to/khó khăn) ≠ "hardly" (hầu như không); "Almost + adj/adv/V/every/all" (gần như / suýt nữa) ≠ "Mostly + V" (phần lớn) ≠ "Most + Nnhiều" (đa số).',
          'Thứ tự Trạng từ cuối câu: Cách thức → Nơi chốn → Phương tiện → Tần suất → Thời gian (He went to Vietnam by plane once a week last year).',
        ],
        formulas: [
          { label: 'Bổ nghĩa tính từ', formula: 'Adv + Adj + Noun (e.g., extremely reliable service)' },
          { label: 'Bổ nghĩa động từ', formula: 'be/have + Adv + V3/V-ing | V + O + Adv' },
        ],
        examples: [
          { en: 'The courier delivered the contract promptly.', vi: 'Nhân viên giao hàng đã giao hợp đồng đúng hẹn.' },
        ],
        commonMistakes: [
          {
            wrong: 'She works hardly to meet every deadline.',
            right: 'She works hard to meet every deadline.',
            explanationVi: '"Hardly" có nghĩa là "hầu như không"; để nói làm việc chăm chỉ phải dùng trạng từ "hard".',
          },
        ],
        toeicExamples: [
          { en: 'All confidential documents must be stored securely in the archive.', vi: 'Mọi tài liệu mật phải được lưu trữ an toàn trong kho lưu trữ.' },
        ],
        practice: [
          {
            prompt: 'The revised budget was _______ approved by the finance committee.',
            options: ['unanimous', 'unanimity', 'unanimously', 'unify'],
            correctIndex: 2,
            explanationVi: 'Giữa "was" và phân từ "approved" cần trạng từ bổ nghĩa cho động từ -> "unanimously".',
            difficulty: 'beginner',
          },
        ],
        mastery: [
          {
            prompt: 'Due to the severe storm, _______ any flights departed on schedule.',
            options: ['hard', 'hardly', 'harder', 'hardness'],
            correctIndex: 1,
            explanationVi: '"Hardly any" nghĩa là "hầu như không có chuyến bay nào".',
            difficulty: 'intermediate',
          },
        ],
      }),
      buildLesson('zone-2-pos', {
        id: 'pos-pronouns',
        order: 5,
        title: 'Pronouns',
        titleVi: 'Đại Từ (Pronouns)',
        summaryVi: 'Phân biệt đại từ nhân xưng, tân ngữ, tính từ sở hữu, đại từ sở hữu và đại từ phản thân.',
        explanationVi: [
          'Chủ ngữ (I, he, she, they) đứng trước động từ; Tân ngữ (me, him, her, them) đứng sau động từ/giới từ.',
          'Tính từ sở hữu (my, his, her, their) BẮT BUỘC đi trước danh từ; Đại từ sở hữu (mine, hers, theirs) đứng ĐỘC LẬP thay cho "tính từ sở hữu + danh từ".',
          'Đại từ phản thân (myself, himself, themselves) dùng khi chủ ngữ và tân ngữ là một, hoặc nhấn mạnh ("by oneself" = tự làm một mình).',
        ],
        formulas: [
          { label: 'Sở hữu', formula: 'Possessive Adj + Noun = Possessive Pronoun (their report = theirs)' },
          { label: 'Phản thân', formula: 'by + oneself = alone / without help' },
        ],
        examples: [
          { en: 'The director herself welcomed the visiting delegates.', vi: 'Chính giám đốc đã ra đón các đại biểu tới thăm.' },
        ],
        commonMistakes: [
          {
            wrong: 'Our proposal is more detailed than their.',
            right: 'Our proposal is more detailed than theirs.',
            explanationVi: 'Không có danh từ theo sau -> phải dùng đại từ sở hữu "theirs" (= their proposal).',
          },
        ],
        toeicExamples: [
          { en: 'Employees are responsible for updating their own emergency contact details.', vi: 'Nhân viên chịu trách nhiệm cập nhật thông tin liên hệ khẩn cấp của chính mình.' },
        ],
        practice: [
          {
            prompt: 'Ms. Rivera prefers to prepare the quarterly slides _______ rather than delegating.',
            options: ['she', 'her', 'hers', 'herself'],
            correctIndex: 3,
            explanationVi: 'Nhấn mạnh tự chính cô ấy làm -> đại từ phản thân "herself".',
            difficulty: 'beginner',
          },
        ],
        mastery: [
          {
            prompt: 'While our software handles payroll well, _______ also integrates tax filing.',
            options: ['they', 'their', 'theirs', 'them'],
            correctIndex: 2,
            explanationVi: 'Đứng làm chủ ngữ thay cho "their software" -> đại từ sở hữu "theirs".',
            difficulty: 'intermediate',
          },
        ],
      }),
      buildLesson('zone-2-pos', {
        id: 'pos-prepositions',
        order: 6,
        title: 'Prepositions',
        titleVi: 'Giới Từ (Prepositions)',
        summaryVi: 'Giới từ theo sau bởi danh từ/cụm danh từ/V-ing — chìa khóa phân biệt với liên từ trong TOEIC.',
        explanationVi: [
          'Nguyên tắc vàng TOEIC: Giới từ + Danh từ / Cụm danh từ / V-ing (KHÔNG theo sau bởi mệnh đề S + V).',
          'Cặp hay bẫy: despite / in spite of (+ N) vs although / even though (+ S + V); because of / due to (+ N) vs because (+ S + V); during (+ N) vs while (+ S + V).',
        ],
        formulas: [
          { label: 'Quy tắc cốt lõi', formula: 'Preposition + Noun / Noun Phrase / V-ing' },
          { label: 'Cặp đối chiếu', formula: 'Despite / Because of / During + N  ≠  Although / Because / While + S + V' },
        ],
        examples: [
          { en: 'Despite the heavy rain, the outdoor expo attracted 4,000 visitors.', vi: 'Mặc dù mưa lớn, triển lãm ngoài trời vẫn thu hút 4.000 khách.' },
        ],
        commonMistakes: [
          {
            wrong: 'Although the budget cuts, the team launched on time.',
            right: 'Despite the budget cuts, the team launched on time.',
            explanationVi: '"The budget cuts" là cụm danh từ, không có động từ -> phải dùng giới từ "Despite".',
          },
        ],
        toeicExamples: [
          { en: 'Due to scheduled maintenance, the online portal will be unavailable until 6 A.M.', vi: 'Do bảo trì định kỳ, cổng trực tuyến sẽ tạm ngưng tới 6 giờ sáng.' },
        ],
        practice: [
          {
            prompt: '_______ the brief power outage, no customer data was lost.',
            options: ['Although', 'Despite', 'Even though', 'Because'],
            correctIndex: 1,
            explanationVi: '"The brief power outage" là cụm danh từ và nghĩa tương phản -> chọn giới từ "Despite".',
            difficulty: 'beginner',
            errorSentence: { segments: ['Although', 'the tight deadline,', 'the designers delivered', 'an exceptional layout.'], errorSegmentIndex: 0, correction: 'Despite' },
          },
        ],
        mastery: [
          {
            prompt: 'All mobile phones must be silenced _______ the shareholder presentation.',
            options: ['while', 'during', 'when', 'because'],
            correctIndex: 1,
            explanationVi: 'Theo sau là cụm danh từ "the shareholder presentation" -> chọn giới từ "during".',
            difficulty: 'beginner',
          },
        ],
      }),
      buildLesson('zone-2-pos', {
        id: 'pos-conjunctions',
        order: 7,
        title: 'Conjunctions',
        titleVi: 'Liên Từ (Conjunctions)',
        summaryVi: 'Liên từ kết hợp, tương quan (both...and, either...or, neither...nor) và liên từ phụ thuộc nối hai mệnh đề.',
        explanationVi: [
          'Liên từ phụ thuộc (although, because, since, unless, whereas, provided that) luôn đi với MỆNH ĐỀ (S + V).',
          'Cặp liên từ tương quan TOEIC cực hay ra: both A and B; either A or B; neither A nor B; not only A but also B.',
        ],
        formulas: [
          { label: 'Liên từ tương quan', formula: 'both...and | either...or | neither...nor | not only...but also' },
          { label: 'Liên từ phụ thuộc', formula: 'Conjunction + S + V' },
        ],
        examples: [
          { en: 'Neither the manager nor the assistants were informed of the change.', vi: 'Cả quản lý lẫn các trợ lý đều không được thông báo về thay đổi.' },
        ],
        commonMistakes: [
          {
            wrong: 'Both the laptop or the tablet are covered under warranty.',
            right: 'Both the laptop and the tablet are covered under warranty.',
            explanationVi: '"Both" luôn đi cặp với "and", không đi với "or".',
          },
        ],
        toeicExamples: [
          { en: 'Please review the contract carefully before you sign the final page.', vi: 'Vui lòng xem kỹ hợp đồng trước khi bạn ký trang cuối.' },
        ],
        practice: [
          {
            prompt: 'The hotel offers _______ complimentary airport shuttle service and free breakfast.',
            options: ['either', 'neither', 'both', 'not'],
            correctIndex: 2,
            explanationVi: 'Phía sau có "and" -> cặp tương quan "both ... and".',
            difficulty: 'beginner',
          },
        ],
        mastery: [
          {
            prompt: '_______ the warehouse is fully automated, human inspectors still check fragile items.',
            options: ['Despite', 'In spite of', 'Although', 'Because of'],
            correctIndex: 2,
            explanationVi: 'Theo sau là mệnh đề "the warehouse is fully automated" mang nghĩa tương phản -> "Although".',
            difficulty: 'beginner',
          },
        ],
      }),
      buildLesson('zone-2-pos', {
        id: 'pos-articles',
        order: 8,
        title: 'Articles',
        titleVi: 'Mạo Từ (Articles)',
        summaryVi: 'Tổng quan vai trò định danh của a, an, the và danh từ số nhiều/không đếm được không cần mạo từ.',
        explanationVi: [
          'Mạo từ đứng đầu cụm danh từ: "a/an" cho danh từ đếm được số ít chưa xác định; "the" cho danh từ đã xác định cụ thể.',
          'Dùng "an" dựa trên ÂM ĐẦU là nguyên âm (an hour, an MBA, an urgent email) và "a" cho âm phụ âm (a university, a European partner).',
        ],
        formulas: [
          { label: 'Quy tắc phát âm', formula: 'an + vowel sound (an hour, an honor) | a + consonant sound (a unit)' },
        ],
        examples: [
          { en: 'She earned an MBA before becoming vice president.', vi: 'Cô ấy lấy bằng MBA trước khi trở thành phó chủ tịch.' },
        ],
        commonMistakes: [
          {
            wrong: 'The briefing lasted for a hour.',
            right: 'The briefing lasted for an hour.',
            explanationVi: 'Chữ "h" trong "hour" câm, phát âm bắt đầu bằng nguyên âm /aʊ/ -> dùng "an".',
          },
        ],
        toeicExamples: [
          { en: 'A representative from our billing desk will contact you within an hour.', vi: 'Một đại diện từ bộ phận thanh toán sẽ liên hệ bạn trong vòng một giờ.' },
        ],
        practice: [
          {
            prompt: 'The firm is seeking _______ experienced auditor with international credentials.',
            options: ['a', 'an', 'the', 'any'],
            correctIndex: 1,
            explanationVi: '"Experienced" bắt đầu bằng âm nguyên âm /ɪ/ và đây là lần nhắc đầu tiên chưa xác định -> "an".',
            difficulty: 'beginner',
          },
        ],
        mastery: [
          {
            prompt: 'Opening _______ regional hub in Osaka was a strategic milestone.',
            options: ['a', 'an', 'many', 'those'],
            correctIndex: 0,
            explanationVi: '"Regional" bắt đầu bằng phụ âm /r/, danh từ số ít "hub" -> "a".',
            difficulty: 'beginner',
          },
        ],
      }),
    ],
  },

  // =========================================================================
  // ZONE 3: WORD POSITION (6 lessons)
  // =========================================================================
  {
    id: 'zone-3-word-position',
    number: 3,
    title: 'Word Position',
    titleVi: 'Vị Trí Từ & Cấu Tạo Từ TOEIC',
    description: 'Master TOEIC Part 5 speed patterns: exact positions of nouns, verbs, adjectives, adverbs, and word families.',
    icon: 'Grid',
    color: 'cyan',
    lessons: [
      buildLesson('zone-3-word-position', {
        id: 'wp-noun-positions',
        order: 1,
        title: 'Noun Positions',
        titleVi: 'Vị Trí Của Danh Từ',
        summaryVi: '6 vị trí vàng của danh từ giúp chọn đáp án Part 5 chỉ trong 5 giây.',
        explanationVi: [
          '1. Làm chủ ngữ đầu câu (trước động từ chính).',
          '2. Làm tân ngữ sau ngoại động từ.',
          '3. Đứng sau mạo từ (a/an/the), tính từ sở hữu (his/her/our/their), hoặc từ chỉ định (this/these/every).',
          '4. Đứng sau giới từ (of, for, with, about, without, in).',
          '5. Đứng sau tính từ (Adj + N) hoặc đứng trước danh từ khác tạo thành danh từ ghép (marketing budget).',
        ],
        formulas: [
          { label: 'Cụm danh từ chuẩn', formula: 'Determiner + (Adv) + (Adj) + NOUN' },
          { label: 'Sau giới từ', formula: 'Preposition + NOUN (khi không có tân ngữ theo sau)' },
        ],
        examples: [
          { en: 'Your cooperation during the security audit is essential.', vi: 'Sự hợp tác của bạn trong buổi kiểm tra an ninh là thiết yếu.' },
        ],
        commonMistakes: [
          {
            wrong: 'Thank you for your assist on this project.',
            right: 'Thank you for your assistance on this project.',
            explanationVi: 'Sau tính từ sở hữu "your" bắt buộc là danh từ ("assistance"), không dùng động từ "assist".',
          },
        ],
        toeicExamples: [
          { en: 'The expansion of the northern distribution center will create 90 jobs.', vi: 'Việc mở rộng trung tâm phân phối phía bắc sẽ tạo ra 90 việc làm.' },
        ],
        practice: [
          {
            prompt: 'The board thanked Ms. Cho for her remarkable _______ to the merger.',
            options: ['contribute', 'contributory', 'contribution', 'contributed'],
            correctIndex: 2,
            explanationVi: 'Sau "her remarkable (tính từ sở hữu + tính từ)" cần danh từ -> "contribution".',
            difficulty: 'beginner',
            sentenceOrder: ['We', 'appreciate', 'your', 'prompt', 'cooperation', 'today.'],
          },
        ],
        mastery: [
          {
            prompt: 'Strict _______ with environmental standards is required of all suppliers.',
            options: ['comply', 'compliant', 'compliance', 'complied'],
            correctIndex: 2,
            explanationVi: 'Sau tính từ "Strict" và làm chủ ngữ trước "is required" cần danh từ -> "compliance".',
            difficulty: 'intermediate',
          },
        ],
      }),
      buildLesson('zone-3-word-position', {
        id: 'wp-verb-positions',
        order: 2,
        title: 'Verb Positions',
        titleVi: 'Vị Trí Của Động Từ',
        summaryVi: 'Nhận diện chỗ trống thiếu động từ chính, sau động từ khuyết thiếu, hoặc câu mệnh lệnh.',
        explanationVi: [
          'Mỗi mệnh đề bắt buộc phải có ít nhất một ĐỘNG TỪ CHÍNH đã chia thì.',
          'Sau động từ khuyết thiếu (will, should, must, can, may) luôn là động từ nguyên mẫu (V_inf) hoặc "be + V3/ed".',
          'Đầu câu mệnh lệnh (không có chủ ngữ, thường bắt đầu bằng "Please") dùng động từ nguyên mẫu.',
        ],
        formulas: [
          { label: 'Câu cơ bản', formula: 'Subject + VERB + Object' },
          { label: 'Mệnh lệnh', formula: '(Please) + V_inf + Object' },
        ],
        examples: [
          { en: 'Please verify your shipping address before clicking confirm.', vi: 'Vui lòng xác minh địa chỉ giao hàng trước khi nhấn xác nhận.' },
        ],
        commonMistakes: [
          {
            wrong: 'The committee must decision on the vendor today.',
            right: 'The committee must decide on the vendor today.',
            explanationVi: 'Sau "must" cần động từ nguyên mẫu ("decide"), không dùng danh từ "decision".',
          },
        ],
        toeicExamples: [
          { en: 'The newly hired analyst will oversee all regional forecasting models.', vi: 'Chuyên viên phân tích mới tuyển sẽ giám sát toàn bộ mô hình dự báo khu vực.' },
        ],
        practice: [
          {
            prompt: 'All department heads must _______ their travel requests by Thursday.',
            options: ['submission', 'submissive', 'submit', 'submitted'],
            correctIndex: 2,
            explanationVi: 'Sau động từ khuyết thiếu "must" phải là động từ nguyên mẫu -> "submit".',
            difficulty: 'beginner',
          },
        ],
        mastery: [
          {
            prompt: 'The revised scheduling tool _______ employees to swap shifts effortlessly.',
            options: ['enables', 'enabling', 'enablement', 'enabled to'],
            correctIndex: 0,
            explanationVi: 'Câu thiếu động từ chính; chủ ngữ số ít "The revised scheduling tool" -> "enables".',
            difficulty: 'intermediate',
          },
        ],
      }),
      buildLesson('zone-3-word-position', {
        id: 'wp-adjective-positions',
        order: 3,
        title: 'Adjective Positions',
        titleVi: 'Vị Trí Của Tính Từ',
        summaryVi: 'Nắm chắc vị trí tính từ trước danh từ, sau linking verb, và cấu trúc "make/find/keep + O + Adj".',
        explanationVi: [
          '1. Đứng ngay trước danh từ: a reliable supplier.',
          '2. Đứng sau động từ nối: be, become, remain, seem, appear, feel.',
          '3. Đứng sau tân ngữ với các động từ đặc biệt trong TOEIC: make / keep / find / consider / leave + O + Adj.',
        ],
        formulas: [
          { label: 'Cấu trúc 5 thành phần', formula: 'make / keep / find / consider + O + ADJECTIVE' },
        ],
        examples: [
          { en: 'The streamlined interface makes data entry remarkably simple.', vi: 'Giao diện tinh gọn khiến việc nhập liệu trở nên cực kỳ đơn giản.' },
        ],
        commonMistakes: [
          {
            wrong: 'We found the new policy very helpfully.',
            right: 'We found the new policy very helpful.',
            explanationVi: 'Cấu trúc "find + O + Adj" yêu cầu tính từ ("helpful"), không dùng trạng từ.',
          },
        ],
        toeicExamples: [
          { en: 'Please keep all emergency exits clear at all times.', vi: 'Vui lòng giữ tất cả lối thoát hiểm luôn thông thoáng.' },
        ],
        practice: [
          {
            prompt: 'The automated billing system makes monthly reconciliation much more _______.',
            options: ['efficiency', 'efficient', 'efficiently', 'efficiencies'],
            correctIndex: 1,
            explanationVi: 'Cấu trúc "make + O + Adj" -> chọn tính từ "efficient".',
            difficulty: 'intermediate',
          },
        ],
        mastery: [
          {
            prompt: 'Auditors considered the internal controls _______ for the upcoming IPO.',
            options: ['adequately', 'adequacy', 'adequate', 'adequateness'],
            correctIndex: 2,
            explanationVi: 'Cấu trúc "consider + O + Adj" -> "adequate".',
            difficulty: 'intermediate',
          },
        ],
      }),
      buildLesson('zone-3-word-position', {
        id: 'wp-adverb-positions',
        order: 4,
        title: 'Adverb Positions',
        titleVi: 'Vị Trí Của Trạng Từ',
        summaryVi: 'Mẹo nhận diện vị trí trạng từ khi câu đã đủ thành phần chính (S-V-O) hoặc nằm giữa trợ động từ và động từ.',
        explanationVi: [
          'Nếu che chỗ trống đi mà câu vẫn đầy đủ ngữ pháp (đủ S + V + O), 90% đáp án cần điền là TRẠNG TỪ.',
          'Vị trí hay ra nhất trong TOEIC: (1) Trợ động từ + ADV + V3/V-ing; (2) ADV + Adj + Noun; (3) Đầu câu trước dấu phẩy; (4) Cuối câu sau tân ngữ.',
        ],
        formulas: [
          { label: 'Giữa trợ & chính', formula: 'be / have / modal + ADVERB + V3 / V-ing / V_inf' },
          { label: 'Trước tính từ', formula: 'a/an/the + ADVERB + Adj + Noun' },
        ],
        examples: [
          { en: 'The newly renovated conference room seats 120 people.', vi: 'Phòng hội nghị mới được cải tạo chứa được 120 người.' },
        ],
        commonMistakes: [
          {
            wrong: 'Sales increased dramatic after the holiday campaign.',
            right: 'Sales increased dramatically after the holiday campaign.',
            explanationVi: 'Bổ nghĩa cho động từ thường "increased" phải dùng trạng từ "dramatically".',
          },
        ],
        toeicExamples: [
          { en: 'Candidates with bilingual skills are highly sought after by multinational firms.', vi: 'Ứng viên song ngữ được các tập đoàn đa quốc gia săn đón rất cao.' },
        ],
        practice: [
          {
            prompt: 'The factory has _______ reduced its water usage over the last two years.',
            options: ['significant', 'significance', 'significantly', 'signify'],
            correctIndex: 2,
            explanationVi: 'Giữa trợ động từ "has" và phân từ "reduced" cần trạng từ -> "significantly".',
            difficulty: 'beginner',
          },
        ],
        mastery: [
          {
            prompt: 'The internship offers _______ competitive compensation and mentorship.',
            options: ['exceptional', 'exception', 'exceptionally', 'except'],
            correctIndex: 2,
            explanationVi: 'Đứng trước tính từ "competitive" để bổ nghĩa mức độ -> trạng từ "exceptionally".',
            difficulty: 'intermediate',
          },
        ],
      }),
      buildLesson('zone-3-word-position', {
        id: 'wp-word-formation',
        order: 5,
        title: 'Word Formation',
        titleVi: 'Cấu Tạo Từ (Word Family)',
        summaryVi: 'Học cách giải nhanh câu hỏi gia đình từ bằng tiền tố (prefixes) và hậu tố (suffixes).',
        explanationVi: [
          'Tiền tố (un-, in-, im-, dis-, re-, over-, pre-) thường đổi NGHĨA của từ chứ không đổi từ loại.',
          'Hậu tố (-tion, -ment, -ive, -al, -ly, -ize) quyết định TỪ LOẠI của từ.',
          'Lưu ý một số từ đuôi -ly nhưng là TÍNH TỪ: friendly, costly, timely, quarterly, daily, monthly, weekly, likely.',
        ],
        formulas: [
          { label: 'Tính từ đuôi -ly hay bẫy', formula: 'timely, costly, friendly, quarterly, monthly, likely = ADJECTIVES' },
        ],
        examples: [
          { en: 'Thank you for your timely response to our inquiry.', vi: 'Cảm ơn phản hồi kịp thời của bạn đối với yêu cầu của chúng tôi.' },
        ],
        commonMistakes: [
          {
            wrong: 'A timely is important for customer service.',
            right: 'Timeliness is important for customer service.',
            explanationVi: '"Timely" là tính từ (kịp thời), không phải danh từ; danh từ là "timeliness".',
          },
        ],
        toeicExamples: [
          { en: 'Delaying the equipment upgrade could prove costly in the long run.', vi: 'Trì hoãn nâng cấp thiết bị có thể trở nên tốn kém về lâu dài.' },
        ],
        practice: [
          {
            prompt: 'We appreciate your _______ delivery of the promotional brochures.',
            options: ['time', 'timely', 'timing', 'timed'],
            correctIndex: 1,
            explanationVi: '"Timely" là tính từ mang nghĩa "kịp thời", đứng trước danh từ "delivery".',
            difficulty: 'intermediate',
            trueFalse: { statement: '"Timely" and "costly" are adjectives even though they end in -ly.', isTrue: true },
          },
        ],
        mastery: [
          {
            prompt: 'The IT director submitted a _______ budget report to the executive board.',
            options: ['quarter', 'quarterly', 'quarters', 'quartered'],
            correctIndex: 1,
            explanationVi: '"Quarterly" (hàng quý) là tính từ đứng trước cụm danh từ "budget report".',
            difficulty: 'intermediate',
          },
        ],
      }),
      buildLesson('zone-3-word-position', {
        id: 'wp-toeic-patterns',
        order: 6,
        title: 'Common TOEIC Word Patterns',
        titleVi: 'Mẫu Cụm Từ Kinh Điển Trong TOEIC',
        summaryVi: 'Tổng hợp danh từ ghép, collocation và cấu trúc rút gọn xuất hiện dày đặc trong đề thi TOEIC.',
        explanationVi: [
          'Danh từ ghép (Noun + Noun) cực phổ biến: safety regulations, customer satisfaction, registration form, performance evaluation, expiration date.',
          'Cụm tính từ + giới từ: eligible for, responsible for, familiar with, subject to, prior to, in accordance with.',
        ],
        formulas: [
          { label: 'Cụm chuẩn TOEIC', formula: 'eligible for | subject to | prior to | in accordance with' },
        ],
        examples: [
          { en: 'All schedules are subject to change without prior notice.', vi: 'Mọi lịch trình có thể thay đổi mà không cần báo trước.' },
        ],
        commonMistakes: [
          {
            wrong: 'Employees are eligible to a 20% discount.',
            right: 'Employees are eligible for a 20% discount.',
            explanationVi: 'Cụm chuẩn là "eligible for + Noun" (đủ điều kiện hưởng cái gì).',
          },
        ],
        toeicExamples: [
          { en: 'Full-time staff members are eligible for tuition reimbursement after one year.', vi: 'Nhân viên toàn thời gian đủ điều kiện được hoàn trả học phí sau một năm.' },
        ],
        practice: [
          {
            prompt: 'Only full-time employees are _______ for the annual wellness stipend.',
            options: ['eligible', 'eligibility', 'eligibly', 'elect'],
            correctIndex: 0,
            explanationVi: 'Cụm cố định TOEIC: "be eligible for + N" (đủ điều kiện cho...).',
            difficulty: 'beginner',
          },
        ],
        mastery: [
          {
            prompt: 'Promotional fares are _______ to availability and blackout dates.',
            options: ['subject', 'subjective', 'subjected to be', 'subjection'],
            correctIndex: 0,
            explanationVi: 'Cấu trúc cố định "be subject to + N" (phụ thuộc vào / chịu sự điều chỉnh của).',
            difficulty: 'intermediate',
          },
        ],
      }),
    ],
  },
];
