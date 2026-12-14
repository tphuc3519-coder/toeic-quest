import { VocabTopic, VocabWord } from '../types';

export const VOCAB_TOPICS: VocabTopic[] = [
  { id: 'business-english', name: 'Business English', nameVi: 'Tiếng Anh Thương Mại', description: 'Contracts, partnerships, mergers, and corporate strategy.', icon: 'Briefcase' },
  { id: 'office', name: 'Office', nameVi: 'Văn Phòng', description: 'Supplies, equipment, memos, and workplace routines.', icon: 'Building2' },
  { id: 'meetings', name: 'Meetings', nameVi: 'Họp & Hội Nghị', description: 'Agendas, presentations, proposals, and consensus.', icon: 'Users' },
  { id: 'recruitment', name: 'Recruitment', nameVi: 'Tuyển Dụng & Nhân Sự', description: 'Hiring, interviews, onboarding, and employee benefits.', icon: 'UserPlus' },
  { id: 'marketing', name: 'Marketing', nameVi: 'Tiếp Thị & Thương Hiệu', description: 'Campaigns, branding, demographics, and promotions.', icon: 'Megaphone' },
  { id: 'finance', name: 'Finance', nameVi: 'Tài Chính & Kế Toán', description: 'Budgets, audits, invoices, and quarterly revenue.', icon: 'Wallet' },
  { id: 'travel', name: 'Travel', nameVi: 'Công Tác & Du Lịch', description: 'Itineraries, flights, boarding, and visas.', icon: 'Plane' },
  { id: 'transportation', name: 'Transportation', nameVi: 'Giao Thông & Hậu Cần', description: 'Commuting, transit schedules, freight, and customs.', icon: 'Train' },
  { id: 'restaurants', name: 'Restaurants', nameVi: 'Nhà Hàng & Ẩm Thực', description: 'Reservations, catering, menus, and dining hospitality.', icon: 'Utensils' },
  { id: 'hotels', name: 'Hotels', nameVi: 'Khách Sạn & Lưu Trú', description: 'Check-in, amenities, suites, and concierge services.', icon: 'BedDouble' },
  { id: 'customer-service', name: 'Customer Service', nameVi: 'Chăm Sóc Khách Hàng', description: 'Warranties, refunds, complaints, and client retention.', icon: 'Headphones' },
  { id: 'shopping', name: 'Shopping', nameVi: 'Mua Sắm & Bán Lẻ', description: 'Merchandise, discounts, receipts, and store displays.', icon: 'ShoppingBag' },
  { id: 'manufacturing', name: 'Manufacturing', nameVi: 'Sản Xuất & Nhà Máy', description: 'Assembly lines, quality control, safety, and maintenance.', icon: 'Factory' },
  { id: 'technology', name: 'Technology', nameVi: 'Công Nghệ & CNTT', description: 'Software updates, cybersecurity, networks, and prototypes.', icon: 'Cpu' },
];

type RawVocab = [
  string, // id
  VocabWord['topicId'],
  string, // word
  string, // meaningVi
  string, // partOfSpeech
  string, // pronunciation
  string, // exampleEn
  string, // exampleVi
  string[], // synonyms
  VocabWord['difficulty']
];

const RAW_VOCAB: RawVocab[] = [
  // Business English
  ['v-biz-1', 'business-english', 'negotiate', 'đàm phán, thương lượng', 'verb', '/nɪˈɡoʊ.ʃi.eɪt/', 'Both firms negotiated a five-year supply agreement.', 'Cả hai công ty đã đàm phán thỏa thuận cung ứng 5 năm.', ['bargain', 'mediate'], 'intermediate'],
  ['v-biz-2', 'business-english', 'merger', 'sự sáp nhập doanh nghiệp', 'noun', '/ˈmɜːr.dʒər/', 'The merger created the largest telecom provider in the region.', 'Thương vụ sáp nhập tạo nên nhà cung cấp viễn thông lớn nhất khu vực.', ['consolidation', 'union'], 'advanced'],
  ['v-biz-3', 'business-english', 'subsidiary', 'công ty con', 'noun', '/səbˈsɪd.i.er.i/', 'Apex opened a wholly owned subsidiary in Osaka.', 'Apex đã mở một công ty con sở hữu toàn phần tại Osaka.', ['affiliate', 'branch'], 'advanced'],
  ['v-biz-4', 'business-english', 'clause', 'điều khoản (trong hợp đồng)', 'noun', '/klɔːz/', 'Legal counsel reviewed the confidentiality clause carefully.', 'Bộ phận pháp chế đã xem xét kỹ điều khoản bảo mật.', ['provision', 'stipulation'], 'intermediate'],
  ['v-biz-5', 'business-english', 'mutually', 'lẫn nhau, cùng có lợi', 'adverb', '/ˈmjuː.tʃu.ə.li/', 'We aim to build a mutually beneficial partnership.', 'Chúng tôi hướng tới xây dựng quan hệ đối tác đôi bên cùng có lợi.', ['reciprocally', 'jointly'], 'intermediate'],
  ['v-biz-6', 'business-english', 'venture', 'dự án kinh doanh mạo hiểm', 'noun', '/ˈven.tʃər/', 'The joint venture will develop clean-energy turbines.', 'Liên doanh này sẽ phát triển tua-bin năng lượng sạch.', ['enterprise', 'undertaking'], 'intermediate'],

  // Office
  ['v-off-1', 'office', 'memorandum', 'bản ghi nhớ nội bộ', 'noun', '/ˌmem.əˈræn.dəm/', 'HR circulated a memorandum regarding holiday hours.', 'Phòng nhân sự đã gửi bản ghi nhớ về giờ làm ngày lễ.', ['memo', 'notice'], 'beginner'],
  ['v-off-2', 'office', 'stationery', 'văn phòng phẩm', 'noun', '/ˈsteɪ.ʃə.ner.i/', 'Please replenish the stationery cabinet on the third floor.', 'Vui lòng bổ sung tủ văn phòng phẩm ở tầng ba.', ['office supplies'], 'intermediate'],
  ['v-off-3', 'office', 'correspondence', 'thư từ trao đổi công việc', 'noun', '/ˌkɔːr.əˈspɑːn.dəns/', 'Keep all client correspondence archived for three years.', 'Lưu trữ toàn bộ thư từ khách hàng trong vòng ba năm.', ['communication', 'letters'], 'intermediate'],
  ['v-off-4', 'office', 'delegate', 'ủy quyền, giao việc', 'verb', '/ˈdel.ə.ɡeɪt/', 'Effective managers delegate routine tasks to team leads.', 'Những quản lý hiệu quả biết giao việc thường nhật cho trưởng nhóm.', ['assign', 'entrust'], 'intermediate'],
  ['v-off-5', 'office', 'premises', 'khuôn viên, cơ sở văn phòng', 'noun', '/ˈprem.ɪ.sɪz/', 'Smoking is strictly prohibited on company premises.', 'Cấm hút thuốc tuyệt đối trong khuôn viên công ty.', ['facility', 'grounds'], 'advanced'],
  ['v-off-6', 'office', 'clutter', 'sự bừa bộn', 'noun', '/ˈklʌt.ər/', 'Keeping desks free of clutter improves workplace safety.', 'Giữ bàn làm việc gọn gàng giúp cải thiện an toàn nơi làm việc.', ['mess', 'disorder'], 'beginner'],

  // Meetings
  ['v-mtg-1', 'meetings', 'agenda', 'chương trình nghị sự', 'noun', '/əˈdʒen.də/', 'The quarterly budget is the first item on today’s agenda.', 'Ngân sách quý là mục đầu tiên trong chương trình họp hôm nay.', ['schedule', 'program'], 'beginner'],
  ['v-mtg-2', 'meetings', 'consensus', 'sự đồng thuận', 'noun', '/kənˈsen.səs/', 'The committee reached a consensus on the launch date.', 'Ủy ban đã đạt được đồng thuận về ngày ra mắt.', ['agreement', 'accord'], 'advanced'],
  ['v-mtg-3', 'meetings', 'adjourn', 'tạm dừng / kết thúc phiên họp', 'verb', '/əˈdʒɜːrn/', 'The chairperson adjourned the meeting at 4:30 P.M.', 'Chủ tọa đã kết thúc phiên họp lúc 4 giờ 30 chiều.', ['conclude', 'suspend'], 'advanced'],
  ['v-mtg-4', 'meetings', 'minutes', 'biên bản cuộc họp', 'noun', '/ˈmɪn.ɪts/', 'Ms. Lin emailed the meeting minutes to all attendees.', 'Bà Lin đã gửi biên bản cuộc họp qua email cho mọi người tham dự.', ['notes', 'transcript'], 'intermediate'],
  ['v-mtg-5', 'meetings', 'keynote', 'bài phát biểu chính (hội nghị)', 'noun', '/ˈkiː.noʊt/', 'Over 800 delegates attended the opening keynote address.', 'Hơn 800 đại biểu đã dự bài diễn văn khai mạc chính.', ['main speech'], 'intermediate'],
  ['v-mtg-6', 'meetings', 'unanimous', 'nhất trí hoàn toàn', 'adjective', '/juːˈnæn.ə.məs/', 'The board gave unanimous approval to the expansion plan.', 'Hội đồng quản trị đã nhất trí thông qua kế hoạch mở rộng.', ['united', 'undivided'], 'advanced'],

  // Recruitment
  ['v-rec-1', 'recruitment', 'applicant', 'ứng viên nộp đơn', 'noun', '/ˈæp.lɪ.kənt/', 'Each applicant must pass a technical assessment.', 'Mỗi ứng viên phải vượt qua bài đánh giá kỹ thuật.', ['candidate', 'contender'], 'beginner'],
  ['v-rec-2', 'recruitment', 'credentials', 'bằng cấp, chứng chỉ chuyên môn', 'noun', '/krɪˈden.ʃəlz/', 'Her financial credentials impressed the hiring panel.', 'Bằng cấp tài chính của cô ấy gây ấn tượng mạnh với hội đồng tuyển dụng.', ['qualifications'], 'intermediate'],
  ['v-rec-3', 'recruitment', 'probation', 'thời gian thử việc', 'noun', '/proʊˈbeɪ.ʃən/', 'New hires complete a ninety-day probation period.', 'Nhân viên mới hoàn tất giai đoạn thử việc 90 ngày.', ['trial period'], 'intermediate'],
  ['v-rec-4', 'recruitment', 'remuneration', 'thù lao, lương thưởng', 'noun', '/rɪˌmjuː.nəˈreɪ.ʃən/', 'The package offers competitive remuneration and stock options.', 'Gói đãi ngộ mang lại thù lao cạnh tranh và quyền chọn cổ phiếu.', ['compensation', 'pay'], 'advanced'],
  ['v-rec-5', 'recruitment', 'vacancy', 'vị trí tuyển dụng còn trống', 'noun', '/ˈveɪ.kən.si/', 'We posted two vacancies in the logistics department.', 'Chúng tôi đã đăng hai vị trí trống tại phòng hậu cần.', ['opening', 'position'], 'beginner'],
  ['v-rec-6', 'recruitment', 'onboarding', 'quy trình hội nhập nhân viên mới', 'noun', '/ˈɑːn.bɔːr.dɪŋ/', 'Digital onboarding reduced paperwork by half.', 'Quy trình hội nhập số hóa đã giảm một nửa giấy tờ.', ['orientation', 'induction'], 'intermediate'],

  // Marketing
  ['v-mkt-1', 'marketing', 'demographic', 'nhóm nhân khẩu học khách hàng', 'noun', '/ˌdem.əˈɡræf.ɪk/', 'The campaign targets a younger urban demographic.', 'Chiến dịch nhắm đến nhóm khách hàng trẻ thành thị.', ['audience segment'], 'advanced'],
  ['v-mkt-2', 'marketing', 'endorsement', 'sự quảng bá/bảo chứng thương hiệu', 'noun', '/ɪnˈdɔːrs.mənt/', 'Celebrity endorsement boosted quarterly sales by 24%.', 'Sự bảo chứng của người nổi tiếng giúp doanh số quý tăng 24%.', ['sponsorship', 'backing'], 'intermediate'],
  ['v-mkt-3', 'marketing', 'brochure', 'tờ gấp giới thiệu sản phẩm', 'noun', '/broʊˈʃʊr/', 'Updated product brochures are available at the booth.', 'Tờ giới thiệu sản phẩm mới nhất có sẵn tại gian hàng.', ['pamphlet', 'leaflet'], 'beginner'],
  ['v-mkt-4', 'marketing', 'outreach', 'hoạt động tiếp cận khách hàng', 'noun', '/ˈaʊt.riːtʃ/', 'Our social outreach doubled newsletter subscriptions.', 'Hoạt động tiếp cận cộng đồng đã tăng gấp đôi lượt đăng ký bản tin.', ['engagement'], 'intermediate'],
  ['v-mkt-5', 'marketing', 'niche', 'thị trường ngách', 'noun', '/niːʃ/', 'The start-up carved out a profitable niche in eco-packaging.', 'Công ty khởi nghiệp đã tạo ra thị trường ngách sinh lời về bao bì xanh.', ['specialty market'], 'advanced'],
  ['v-mkt-6', 'marketing', 'promotional', 'thuộc về khuyến mãi / quảng bá', 'adjective', '/prəˈmoʊ.ʃən.əl/', 'Promotional rates apply to orders placed before June 30.', 'Giá khuyến mãi áp dụng cho đơn đặt trước ngày 30 tháng 6.', ['advertising', 'discounted'], 'beginner'],

  // Finance
  ['v-fin-1', 'finance', 'reimburse', 'hoàn trả chi phí', 'verb', '/ˌriː.ɪmˈbɜːrs/', 'The company will reimburse approved client meal expenses.', 'Công ty sẽ hoàn trả các chi phí tiếp khách đã được duyệt.', ['refund', 'repay'], 'intermediate'],
  ['v-fin-2', 'finance', 'audit', 'cuộc kiểm toán', 'noun', '/ˈɔː.dɪt/', 'External accountants completed the annual financial audit.', 'Kế toán độc lập đã hoàn tất cuộc kiểm toán tài chính thường niên.', ['inspection', 'review'], 'intermediate'],
  ['v-fin-3', 'finance', 'expenditure', 'khoản chi tiêu', 'noun', '/ɪkˈspen.dɪ.tʃər/', 'Capital expenditure was focused on warehouse automation.', 'Chi tiêu vốn tập trung vào tự động hóa nhà kho.', ['outlay', 'spending'], 'advanced'],
  ['v-fin-4', 'finance', 'invoice', 'hóa đơn yêu cầu thanh toán', 'noun', '/ˈɪn.vɔɪs/', 'Please settle the attached invoice within thirty days.', 'Vui lòng thanh toán hóa đơn đính kèm trong vòng 30 ngày.', ['bill', 'statement'], 'beginner'],
  ['v-fin-5', 'finance', 'fiscal', 'thuộc về tài khóa / tài chính', 'adjective', '/ˈfɪs.kəl/', 'Our fiscal year concludes on March 31.', 'Năm tài chính của chúng tôi kết thúc vào ngày 31 tháng 3.', ['financial', 'budgetary'], 'intermediate'],
  ['v-fin-6', 'finance', 'discrepancy', 'sự chênh lệch, sai khác số liệu', 'noun', '/dɪˈskrep.ən.si/', 'The clerk spotted a minor discrepancy in the ledger.', 'Nhân viên phát hiện một sự chênh lệch nhỏ trong sổ cái.', ['mismatch', 'variance'], 'advanced'],

  // Travel
  ['v-trv-1', 'travel', 'itinerary', 'lịch trình chuyến đi', 'noun', '/aɪˈtɪn.ə.rer.i/', 'Check your email for the updated flight itinerary.', 'Hãy kiểm tra email để xem lịch trình bay cập nhật.', ['schedule', 'route plan'], 'intermediate'],
  ['v-trv-2', 'travel', 'layover', 'thời gian quá cảnh', 'noun', '/ˈleɪ.oʊ.vər/', 'The flight to London includes a two-hour layover in Doha.', 'Chuyến bay tới London có thời gian quá cảnh 2 giờ tại Doha.', ['stopover'], 'intermediate'],
  ['v-trv-3', 'travel', 'boarding', 'việc lên máy bay/tàu', 'noun', '/ˈbɔːr.dɪŋ/', 'Boarding for Flight 402 begins at Gate B12.', 'Lên máy bay cho chuyến 402 bắt đầu tại cổng B12.', ['embarkation'], 'beginner'],
  ['v-trv-4', 'travel', 'customs', 'hải quan', 'noun', '/ˈkʌs.təmz/', 'Declare any commercial samples when passing through customs.', 'Khai báo mọi hàng mẫu thương mại khi qua cửa hải quan.', ['border control'], 'beginner'],
  ['v-trv-5', 'travel', 'excursion', 'chuyến tham quan ngắn', 'noun', '/ɪkˈskɜːr.ʒən/', 'Delegates joined a guided harbor excursion after the summit.', 'Các đại biểu tham gia chuyến tham quan cảng sau hội nghị.', ['outing', 'trip'], 'intermediate'],
  ['v-trv-6', 'travel', 'voucher', 'phiếu đổi dịch vụ / phiếu ưu đãi', 'noun', '/ˈvaʊ.tʃər/', 'Passengers affected by the delay received meal vouchers.', 'Hành khách bị ảnh hưởng bởi chuyến bay trễ đã nhận phiếu ăn.', ['coupon', 'certificate'], 'beginner'],

  // Transportation
  ['v-trn-1', 'transportation', 'commute', 'di chuyển đi làm hàng ngày', 'verb', '/kəˈmjuːt/', 'Over half our staff commute by light rail.', 'Hơn một nửa nhân viên chúng tôi đi làm bằng tàu điện nhẹ.', ['travel daily'], 'beginner'],
  ['v-trn-2', 'transportation', 'detour', 'đường vòng tránh tắc/sửa chữa', 'noun', '/ˈdiː.tʊr/', 'Bridge repairs forced delivery vans onto a ten-minute detour.', 'Việc sửa cầu buộc xe giao hàng phải đi đường vòng mất 10 phút.', ['diversion', 'bypass'], 'intermediate'],
  ['v-trn-3', 'transportation', 'freight', 'hàng hóa vận chuyển đường bộ/biển/hàng không', 'noun', '/freɪt/', 'Ocean freight rates stabilized during the third quarter.', 'Giá cước vận tải biển đã ổn định trong quý ba.', ['cargo', 'shipment'], 'intermediate'],
  ['v-trn-4', 'transportation', 'congestion', 'tình trạng tắc nghẽn giao thông', 'noun', '/kənˈdʒes.tʃən/', 'Flexible hours help staff avoid peak traffic congestion.', 'Giờ làm linh hoạt giúp nhân viên tránh tắc nghẽn giờ cao điểm.', ['gridlock', 'bottleneck'], 'intermediate'],
  ['v-trn-5', 'transportation', 'dispatch', 'điều phối, gửi hàng đi', 'verb', '/dɪˈspætʃ/', 'Orders confirmed before 2 P.M. are dispatched the same day.', 'Đơn hàng xác nhận trước 2 giờ chiều được gửi đi trong ngày.', ['send out', 'ship'], 'intermediate'],
  ['v-trn-6', 'transportation', 'punctual', 'đúng giờ', 'adjective', '/ˈpʌŋk.tʃu.əl/', 'The express shuttle is renowned for its punctual departures.', 'Xe trung chuyển nhanh nổi tiếng nhờ khởi hành đúng giờ.', ['on time', 'prompt'], 'beginner'],

  // Restaurants
  ['v-res-1', 'restaurants', 'catering', 'dịch vụ cung cấp tiệc / suất ăn', 'noun', '/ˈkeɪ.tər.ɪŋ/', 'We hired an eco-friendly catering service for the banquet.', 'Chúng tôi đã thuê dịch vụ tiệc thân thiện môi trường cho buổi yến tiệc.', ['food service'], 'beginner'],
  ['v-res-2', 'restaurants', 'complimentary', 'miễn phí (tặng kèm)', 'adjective', '/ˌkɑːm.pləˈmen.tər.i/', 'Every lunch set includes complimentary herbal tea.', 'Mỗi suất ăn trưa đều kèm trà thảo mộc miễn phí.', ['free of charge', 'on the house'], 'intermediate'],
  ['v-res-3', 'restaurants', 'banquet', 'tiệc lớn, yến tiệc trang trọng', 'noun', '/ˈbæŋ.kwɪt/', 'The awards banquet will seat 240 invited guests.', 'Tiệc trao giải sẽ đón 240 khách mời.', ['feast', 'gala dinner'], 'intermediate'],
  ['v-res-4', 'restaurants', 'cuisine', 'ẩm thực', 'noun', '/kwɪˈziːn/', 'The bistro specializes in modern Mediterranean cuisine.', 'Quán ăn chuyên về ẩm thực Địa Trung Hải hiện đại.', ['cooking style'], 'beginner'],
  ['v-res-5', 'restaurants', 'patron', 'thực khách / khách hàng quen', 'noun', '/ˈpeɪ.trən/', 'Patrons may request allergen-free dishes from the server.', 'Thực khách có thể yêu cầu món không chất gây dị ứng từ nhân viên.', ['diner', 'customer'], 'advanced'],
  ['v-res-6', 'restaurants', 'beverage', 'đồ uống', 'noun', '/ˈbev.ər.ɪdʒ/', 'Hot beverages are served in the foyer during breaks.', 'Đồ uống nóng được phục vụ ở tiền sảnh trong giờ giải lao.', ['drink', 'refreshment'], 'beginner'],

  // Hotels
  ['v-hot-1', 'hotels', 'amenities', 'tiện nghi (khách sạn/tòa nhà)', 'noun', '/əˈmen.ə.tiz/', 'Guest amenities include a rooftop pool and business lounge.', 'Tiện nghi cho khách gồm hồ bơi sân thượng và phòng làm việc.', ['facilities', 'perks'], 'intermediate'],
  ['v-hot-2', 'hotels', 'concierge', 'nhân viên hỗ trợ khách sạn', 'noun', '/ˌkɑːn.siˈerʒ/', 'Ask the concierge to arrange a private airport transfer.', 'Hãy nhờ nhân viên concierge đặt xe đưa đón sân bay riêng.', ['guest advisor'], 'advanced'],
  ['v-hot-3', 'hotels', 'occupancy', 'tỷ lệ lấp đầy phòng', 'noun', '/ˈɑːk.jə.pən.si/', 'Hotel occupancy exceeded 92% during the trade expo.', 'Tỷ lệ lấp đầy khách sạn vượt 92% trong dịp triển lãm thương mại.', ['utilization'], 'advanced'],
  ['v-hot-4', 'hotels', 'accommodate', 'đáp ứng / chứa được', 'verb', '/əˈkɑː.mə.deɪt/', 'The grand ballroom can accommodate up to 500 guests.', 'Phòng khiêu vũ lớn có thể chứa tối đa 500 khách.', ['house', 'hold'], 'intermediate'],
  ['v-hot-5', 'hotels', 'renovation', 'việc cải tạo, nâng cấp', 'noun', '/ˌren.əˈveɪ.ʃən/', 'The east wing is undergoing a six-week renovation.', 'Khu cánh đông đang trải qua đợt cải tạo kéo dài sáu tuần.', ['remodeling', 'upgrade'], 'beginner'],
  ['v-hot-6', 'hotels', 'checkout', 'thủ tục trả phòng', 'noun', '/ˈtʃek.aʊt/', 'Loyalty members enjoy late checkout until 2:00 P.M.', 'Thành viên thân thiết được hưởng trả phòng muộn tới 2 giờ chiều.', ['departure'], 'beginner'],

  // Customer Service
  ['v-cs-1', 'customer-service', 'warranty', 'chế độ bảo hành', 'noun', '/ˈwɔːr.ən.ti/', 'All laptops carry a two-year international warranty.', 'Mọi máy tính xách tay đều có bảo hành quốc tế hai năm.', ['guarantee'], 'beginner'],
  ['v-cs-2', 'customer-service', 'inconvenience', 'sự bất tiện', 'noun', '/ˌɪn.kənˈviːn.jəns/', 'We sincerely apologize for any inconvenience caused by the outage.', 'Chúng tôi thành thật xin lỗi vì bất kỳ sự bất tiện nào do sự cố gây ra.', ['disruption', 'trouble'], 'beginner'],
  ['v-cs-3', 'customer-service', 'promptly', 'ngay lập tức, kịp thời', 'adverb', '/ˈprɑːmpt.li/', 'Support agents resolved the billing ticket promptly.', 'Nhân viên hỗ trợ đã xử lý yêu cầu hóa đơn kịp thời.', ['swiftly', 'immediately'], 'beginner'],
  ['v-cs-4', 'customer-service', 'defective', 'bị lỗi, hư hỏng từ sản xuất', 'adjective', '/dɪˈfek.tɪv/', 'Return any defective merchandise for an instant exchange.', 'Trả lại mọi hàng hóa bị lỗi để được đổi mới ngay lập tức.', ['faulty', 'flawed'], 'intermediate'],
  ['v-cs-5', 'customer-service', 'inquiry', 'câu hỏi, yêu cầu thông tin', 'noun', '/ɪnˈkwaɪ.ri/', 'Direct all wholesale inquiries to our regional desk.', 'Chuyển mọi yêu cầu mua sỉ tới bộ phận khu vực.', ['query', 'question'], 'beginner'],
  ['v-cs-6', 'customer-service', 'retention', 'tỷ lệ giữ chân khách hàng', 'noun', '/rɪˈten.ʃən/', 'Proactive follow-ups improved annual customer retention.', 'Việc chủ động chăm sóc sau bán đã cải thiện tỷ lệ giữ chân khách hàng.', ['loyalty'], 'advanced'],

  // Shopping
  ['v-shp-1', 'shopping', 'merchandise', 'hàng hóa bày bán', 'noun', '/ˈmɜːr.tʃən.daɪz/', 'Seasonal merchandise is marked down by 30% this weekend.', 'Hàng hóa theo mùa được giảm 30% cuối tuần này.', ['goods', 'stock'], 'intermediate'],
  ['v-shp-2', 'shopping', 'clearance', 'đợt xả hàng giảm giá mạnh', 'noun', '/ˈklɪr.əns/', 'The winter clearance event runs through Sunday evening.', 'Đợt xả hàng mùa đông kéo dài hết tối Chủ Nhật.', ['closeout sale'], 'intermediate'],
  ['v-shp-3', 'shopping', 'receipt', 'biên lai mua hàng', 'noun', '/rɪˈsiːt/', 'Present your original receipt to claim a store credit.', 'Xuất trình biên lai gốc để nhận phiếu tín dụng cửa hàng.', ['proof of purchase'], 'beginner'],
  ['v-shp-4', 'shopping', 'aisle', 'lối đi giữa các kệ hàng', 'noun', '/aɪl/', 'Organic teas are displayed in aisle four.', 'Trà hữu cơ được trưng bày ở lối đi số bốn.', ['corridor', 'lane'], 'beginner'],
  ['v-shp-5', 'shopping', 'inventory', 'hàng tồn kho / kiểm kê kho', 'noun', '/ˈɪn.vən.tɔːr.i/', 'The boutique closes early Monday for inventory counting.', 'Cửa hàng đóng sớm thứ Hai để kiểm kê hàng tồn kho.', ['stock', 'supply'], 'intermediate'],
  ['v-shp-6', 'shopping', 'affordable', 'giá cả phải chăng', 'adjective', '/əˈfɔːr.də.bəl/', 'Our new line delivers durable cookware at an affordable price.', 'Dòng sản phẩm mới mang lại dụng cụ nấu bền bỉ với mức giá phải chăng.', ['economical', 'reasonable'], 'beginner'],

  // Manufacturing
  ['v-mfg-1', 'manufacturing', 'assembly', 'sự lắp ráp', 'noun', '/əˈsem.bli/', 'Robotic arms accelerated the final assembly line.', 'Cánh tay robot đã tăng tốc dây chuyền lắp ráp cuối cùng.', ['fabrication', 'construction'], 'intermediate'],
  ['v-mfg-2', 'manufacturing', 'calibrate', 'hiệu chuẩn thiết bị đo', 'verb', '/ˈkæl.ə.breɪt/', 'Technicians calibrate the optical sensors every Monday.', 'Kỹ thuật viên hiệu chuẩn cảm biến quang học mỗi thứ Hai.', ['adjust', 'tune'], 'advanced'],
  ['v-mfg-3', 'manufacturing', 'durable', 'bền bỉ, chịu lực tốt', 'adjective', '/ˈdʊr.ə.bəl/', 'The casing is molded from lightweight yet durable alloy.', 'Vỏ máy được đúc từ hợp kim nhẹ nhưng bền bỉ.', ['sturdy', 'long-lasting'], 'beginner'],
  ['v-mfg-4', 'manufacturing', 'malfunction', 'sự trục trặc máy móc', 'noun', '/ˌmælˈfʌŋk.ʃən/', 'A cooling valve malfunction paused production for an hour.', 'Trục trặc van làm mát khiến sản xuất tạm dừng một giờ.', ['breakdown', 'failure'], 'intermediate'],
  ['v-mfg-5', 'manufacturing', 'specification', 'thông số kỹ thuật', 'noun', '/ˌspes.ə.fəˈkeɪ.ʃən/', 'Every batch is tested against strict aerospace specifications.', 'Mỗi lô hàng được kiểm định theo thông số hàng không nghiêm ngặt.', ['technical standard'], 'intermediate'],
  ['v-mfg-6', 'manufacturing', 'inspection', 'sự kiểm định / thanh tra', 'noun', '/ɪnˈspek.ʃən/', 'The plant passed its annual safety inspection with zero citations.', 'Nhà máy vượt qua kỳ thanh tra an toàn thường niên không lỗi nào.', ['examination', 'check'], 'beginner'],

  // Technology
  ['v-tech-1', 'technology', 'compatible', 'tương thích', 'adjective', '/kəmˈpæt.ə.bəl/', 'The new dock is compatible with both Windows and macOS.', 'Đế kết nối mới tương thích với cả Windows và macOS.', ['interoperable'], 'intermediate'],
  ['v-tech-2', 'technology', 'streamline', 'tinh giản, tối ưu quy trình', 'verb', '/ˈstriːm.laɪn/', 'Cloud automation helped streamline payroll approval.', 'Tự động hóa đám mây giúp tinh giản khâu duyệt lương.', ['optimize', 'simplify'], 'advanced'],
  ['v-tech-3', 'technology', 'prototype', 'nguyên mẫu thử nghiệm', 'noun', '/ˈproʊ.tə.taɪp/', 'Engineers unveiled a working prototype at the Berlin summit.', 'Các kỹ sư đã giới thiệu nguyên mẫu hoạt động tại hội nghị Berlin.', ['model', 'mock-up'], 'intermediate'],
  ['v-tech-4', 'technology', 'encryption', 'mã hóa dữ liệu', 'noun', '/ɪnˈkrɪp.ʃən/', 'End-to-end encryption protects every customer transaction.', 'Mã hóa đầu cuối bảo vệ mọi giao dịch của khách hàng.', ['coding', 'ciphering'], 'advanced'],
  ['v-tech-5', 'technology', 'outage', 'sự cố gián đoạn hệ thống / điện', 'noun', '/ˈaʊ.tɪdʒ/', 'Redundant servers prevented a regional service outage.', 'Máy chủ dự phòng đã ngăn chặn sự cố gián đoạn dịch vụ khu vực.', ['downtime', 'blackout'], 'intermediate'],
  ['v-tech-6', 'technology', 'upgrade', 'nâng cấp phần cứng/phần mềm', 'verb', '/ˈʌp.ɡreɪd/', 'IT will upgrade all office workstations this Saturday.', 'Phòng CNTT sẽ nâng cấp toàn bộ máy trạm văn phòng thứ Bảy này.', ['modernize', 'enhance'], 'beginner'],
];

export const VOCABULARY_WORDS: VocabWord[] = RAW_VOCAB.map(
  ([id, topicId, word, meaningVi, partOfSpeech, pronunciation, exampleEn, exampleVi, synonyms, difficulty]) => ({
    id,
    topicId,
    word,
    meaningVi,
    partOfSpeech,
    pronunciation,
    exampleEn,
    exampleVi,
    synonyms,
    difficulty,
  })
);
