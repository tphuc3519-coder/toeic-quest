import { AudioLine, DifficultyLevel, PhotoSceneSpec, ToeicQuestion } from '../types';

// ============================================================================
// PART 1: PHOTOGRAPHS (6 Official-Format Questions + Extra Practice = 10 Total)
// ============================================================================

const PART1_RAW: {
  id: string;
  difficulty: DifficultyLevel;
  topicTag: string;
  scene: PhotoSceneSpec;
  options: [string, string, string, string];
  correctIndex: number;
  explanationVi: string;
}[] = [
  {
    id: 'l-p1-1',
    difficulty: 'beginner',
    topicTag: 'Office & Meetings',
    scene: {
      id: 'scene-office-meeting',
      title: 'Conference Room Discussion',
      sceneType: 'office-meeting',
      caption: 'Four colleagues seated around a glass conference table reviewing charts on a wall display.',
    },
    options: [
      'Some colleagues are gathered around a conference table.',
      'A presenter is erasing notes from a chalkboard.',
      'The chairs have been stacked against the far wall.',
      'Several people are waiting in line near an elevator.',
    ],
    correctIndex: 0,
    explanationVi: 'Bức ảnh mô tả các đồng nghiệp đang ngồi quanh bàn họp xem biểu đồ -> đáp án (A).',
  },
  {
    id: 'l-p1-2',
    difficulty: 'beginner',
    topicTag: 'Travel & Airport',
    scene: {
      id: 'scene-airport-terminal',
      title: 'Airport Departure Lounge',
      sceneType: 'airport-terminal',
      caption: 'Travelers with rolling suitcases checking an overhead flight departures board.',
    },
    options: [
      'Passengers are boarding a train from an outdoor platform.',
      'Travelers are looking up at a flight information display.',
      'Luggage is being loaded onto a delivery truck.',
      'A flight attendant is closing an overhead bin.',
    ],
    correctIndex: 1,
    explanationVi: 'Hành khách kéo vali đang nhìn lên bảng thông tin chuyến bay -> đáp án (B).',
  },
  {
    id: 'l-p1-3',
    difficulty: 'beginner',
    topicTag: 'Workspace',
    scene: {
      id: 'scene-desk-laptop',
      title: 'Modern Workstation',
      sceneType: 'desk-laptop',
      caption: 'An employee typing on a laptop beside a notebook, coffee mug, and desk lamp.',
    },
    options: [
      'A worker is repairing a desktop monitor with a screwdriver.',
      'Books are scattered across the office floor.',
      'An employee is typing on a laptop at a tidy desk.',
      'A coffee cup has been knocked over near a printer.',
    ],
    correctIndex: 2,
    explanationVi: 'Nhân viên đang gõ máy tính xách tay tại bàn làm việc gọn gàng -> đáp án (C).',
  },
  {
    id: 'l-p1-4',
    difficulty: 'intermediate',
    topicTag: 'Manufacturing & Logistics',
    scene: {
      id: 'scene-warehouse',
      title: 'Distribution Warehouse',
      sceneType: 'warehouse-workers',
      caption: 'Two warehouse workers in safety vests checking inventory boxes stacked on tall metal shelves.',
    },
    options: [
      'Workers are painting the exterior walls of a warehouse.',
      'Empty shelves are being disassembled by a technician.',
      'Cardboard boxes are floating down a conveyor belt outdoors.',
      'Two workers in safety vests are inspecting stacked inventory.',
    ],
    correctIndex: 3,
    explanationVi: 'Hai nhân viên mặc áo phản quang đang kiểm tra các thùng hàng xếp trên kệ -> đáp án (D).',
  },
  {
    id: 'l-p1-5',
    difficulty: 'intermediate',
    topicTag: 'Hospitality & Dining',
    scene: {
      id: 'scene-cafe-dining',
      title: 'Bistro Patio',
      sceneType: 'cafe-dining',
      caption: 'A server placing plates on a neatly set dining table with menus and glassware.',
    },
    options: [
      'A server is setting plates on a dining table.',
      'Diners are paying their bill at a self-service kiosk.',
      'The restaurant umbrellas have all been folded shut.',
      'A chef is chopping vegetables behind a glass counter.',
    ],
    correctIndex: 0,
    explanationVi: 'Nhân viên phục vụ đang đặt đĩa lên bàn ăn -> đáp án (A).',
  },
  {
    id: 'l-p1-6',
    difficulty: 'advanced',
    topicTag: 'Hotels & Reception',
    scene: {
      id: 'scene-hotel-lobby',
      title: 'Hotel Reception Lobby',
      sceneType: 'hotel-lobby',
      caption: 'A guest standing at a marble hotel front desk handing a passport to the receptionist.',
    },
    options: [
      'Bellhops are polishing brass railings along a staircase.',
      'A guest is checking in at a hotel reception desk.',
      'Suitcases are lined up outside a revolving entrance door.',
      'The lobby seating area is crowded with conference attendees.',
    ],
    correctIndex: 1,
    explanationVi: 'Một vị khách đang làm thủ tục nhận phòng tại quầy lễ tân khách sạn -> đáp án (B).',
  },
  {
    id: 'l-p1-7',
    difficulty: 'beginner',
    topicTag: 'Transportation',
    scene: {
      id: 'scene-train-station',
      title: 'Commuter Rail Platform',
      sceneType: 'train-station',
      caption: 'A commuter train stopped along a sheltered station platform with signage overhead.',
    },
    options: [
      'A train is stopped alongside a covered platform.',
      'Mechanics are inspecting the tracks with flashlights.',
      'Commuters are running up a steep pedestrian bridge.',
      'Tickets are being sold from a wooden booth.',
    ],
    correctIndex: 0,
    explanationVi: 'Đoàn tàu đang dừng dọc theo sân ga có mái che -> đáp án (A).',
  },
  {
    id: 'l-p1-8',
    difficulty: 'intermediate',
    topicTag: 'Shopping & Retail',
    scene: {
      id: 'scene-retail-store',
      title: 'Apparel Boutique',
      sceneType: 'retail-store',
      caption: 'Folded sweaters arranged neatly on wooden shelves inside a brightly lit clothing store.',
    },
    options: [
      'Garments are hanging on racks out on the sidewalk.',
      'Folded clothing is neatly arranged on store shelves.',
      'A cashier is wrapping a boxed gift in ribbon.',
      'Shoppers are exiting through an emergency doorway.',
    ],
    correctIndex: 1,
    explanationVi: 'Quần áo gấp gọn gàng được bày trên kệ cửa hàng -> đáp án (B).',
  },
];

export const PART1_QUESTIONS: ToeicQuestion[] = PART1_RAW.map((item, idx) => ({
  id: item.id,
  part: 1,
  section: 'listening',
  number: idx + 1,
  difficulty: item.difficulty,
  topicTag: item.topicTag,
  photoScene: {
    ...item.scene,
    imageUrl: `images/toeic/${item.scene.sceneType}.jpg`,
  },
  audioScript: [
    {
      speaker: 'Narrator',
      text: `Number ${idx + 1}. Look at the picture marked number ${idx + 1}.`,
      voiceRole: 'narrator',
      pauseAfterMs: 1200,
    },
    { speaker: 'Narrator', optionLabel: 'A', text: item.options[0], voiceRole: 'narrator', pauseAfterMs: 1350 },
    { speaker: 'Narrator', optionLabel: 'B', text: item.options[1], voiceRole: 'narrator', pauseAfterMs: 1350 },
    { speaker: 'Narrator', optionLabel: 'C', text: item.options[2], voiceRole: 'narrator', pauseAfterMs: 1350 },
    { speaker: 'Narrator', optionLabel: 'D', text: item.options[3], voiceRole: 'narrator', pauseAfterMs: 1600 },
  ],
  prompt: 'Select the statement (A, B, C, or D) that best describes what you see in the photograph.',
  options: item.options,
  correctIndex: item.correctIndex,
  explanationVi: item.explanationVi,
}));

// ============================================================================
// PART 2: QUESTION-RESPONSE (25 Official-Format Questions)
// ============================================================================

const PART2_RAW: [string, DifficultyLevel, string, string, [string, string, string], number, string][] = [
  ['l-p2-1', 'beginner', 'Meetings', 'When is the quarterly budget review scheduled?', ['In the third-floor conference room.', 'Next Tuesday at 10 A.M.', 'Yes, the numbers look promising.'], 1, 'Câu hỏi "When" hỏi thời gian -> "Next Tuesday at 10 A.M."'],
  ['l-p2-2', 'beginner', 'Office', 'Where can I pick up a replacement security badge?', ['At the main reception desk.', 'Because mine expired yesterday.', 'No, I already printed it.'], 0, 'Câu hỏi "Where" hỏi địa điểm -> "At the main reception desk."'],
  ['l-p2-3', 'beginner', 'Recruitment', 'Who is interviewing the marketing candidates this afternoon?', ['In Human Resources.', 'Ms. Takahashi and Mr. Brooks.', 'For about forty minutes.'], 1, 'Câu hỏi "Who" hỏi người -> "Ms. Takahashi and Mr. Brooks."'],
  ['l-p2-4', 'beginner', 'Transportation', 'How do you usually commute to the downtown branch?', ['I take the express subway line.', 'Around eight-thirty every morning.', 'The fare went up last month.'], 0, 'Câu hỏi "How" hỏi phương thức di chuyển -> "I take the express subway line."'],
  ['l-p2-5', 'beginner', 'Customer Service', 'Did the supplier confirm our revised shipping address?', ['Yes, they sent an email an hour ago.', 'The package weighs four kilograms.', 'On the bottom shelf.'], 0, 'Câu hỏi Yes/No quá khứ "Did..." -> "Yes, they sent an email an hour ago."'],
  ['l-p2-6', 'intermediate', 'Meetings', 'Would you like to review the slides now or after lunch?', ['Let’s go over them right after lunch.', 'Yes, I really enjoyed the lunch.', 'The projector is in Room 4B.'], 0, 'Câu hỏi lựa chọn A or B -> chọn phương án "right after lunch".'],
  ['l-p2-7', 'intermediate', 'Finance', 'Why was the equipment order delayed?', ['Our supplier ran out of alloy casings.', 'By express air courier.', 'Nearly twelve thousand dollars.'], 0, 'Câu hỏi "Why" hỏi nguyên nhân -> "Our supplier ran out of alloy casings."'],
  ['l-p2-8', 'intermediate', 'Travel', 'Have you booked your hotel near the convention center yet?', ['No, I’m waiting for my travel approval.', 'The keynote starts at nine.', 'A single room with a balcony.'], 0, 'Câu hỏi Hiện tại hoàn thành với "yet" -> "No, I’m waiting for my travel approval."'],
  ['l-p2-9', 'intermediate', 'Office', 'Could you print twenty copies of the onboarding checklist?', ['Sure, I’ll bring them to your desk shortly.', 'The printer was purchased in May.', 'No, I checked the list already.'], 0, 'Lời nhờ vả lịch sự "Could you..." -> đáp lại đồng ý "Sure, I’ll bring them..."'],
  ['l-p2-10', 'intermediate', 'Technology', 'How long will the network upgrade take tonight?', ['Approximately ninety minutes.', 'All workstations on the second floor.', 'Yes, it runs much faster now.'], 0, 'Câu hỏi "How long" hỏi thời lượng -> "Approximately ninety minutes."'],
  ['l-p2-11', 'intermediate', 'Shopping', 'How much is the extended two-year warranty?', ['It adds thirty-five dollars to the total.', 'At the customer service counter.', 'We sell three different models.'], 0, 'Câu hỏi "How much" hỏi giá tiền -> "It adds thirty-five dollars..."'],
  ['l-p2-12', 'intermediate', 'Hotels', 'Does the conference rate include breakfast?', ['Yes, a full buffet is served until ten.', 'Check-in starts at three o’clock.', 'In the east tower.'], 0, 'Câu hỏi "Does..." về dịch vụ đi kèm -> "Yes, a full buffet is served..."'],
  ['l-p2-13', 'advanced', 'Meetings', 'You emailed the revised agenda to the Seoul team, didn’t you?', ['Actually, Elena took care of that.', 'The flight arrives on Wednesday.', 'No, it’s not on my desk.'], 0, 'Câu hỏi đuôi + câu trả lời gián tiếp kiểu TOEIC 750+ -> "Actually, Elena took care of that."'],
  ['l-p2-14', 'advanced', 'Office', 'Isn’t the new intern starting this Monday?', ['Her start date was moved to next week.', 'She graduated with honors.', 'Yes, the orientation room is upstairs.'], 0, 'Câu hỏi phủ định "Isn’t..." -> trả lời đính chính thông tin "Her start date was moved to next week."'],
  ['l-p2-15', 'intermediate', 'Restaurants', 'Should we reserve a private room for the client dinner?', ['That’s a great idea—it’ll be much quieter.', 'The menu was updated last spring.', 'Around twelve guests attended.'], 0, 'Câu hỏi gợi ý "Should we..." -> đồng ý kèm lý do "That’s a great idea..."'],
  ['l-p2-16', 'advanced', 'Technology', 'The projector in Suite C still isn’t connecting to my laptop.', ['Let me call IT to bring a spare adapter.', 'Yes, I saw the presentation yesterday.', 'Suite C seats thirty people.'], 0, 'Câu trần thuật nêu vấn đề -> phản hồi đưa giải pháp "Let me call IT..."'],
  ['l-p2-17', 'intermediate', 'Manufacturing', 'How often are the warehouse forklifts inspected?', ['Once at the start of every month.', 'Near loading dock three.', 'By a certified safety contractor.'], 0, 'Câu hỏi "How often" hỏi tần suất -> "Once at the start of every month."'],
  ['l-p2-18', 'advanced', 'Travel', 'Do you know which gate the Chicago shuttle departs from?', ['Check the monitor—it just changed.', 'Yes, it’s a direct flight.', 'About two hours ago.'], 0, 'Câu hỏi gián tiếp "Do you know which gate..." -> phản hồi tự nhiên chỉ cách tra cứu.'],
  ['l-p2-19', 'intermediate', 'Recruitment', 'Which department posted the data analyst vacancy?', ['Operations and Supply Chain.', 'Next Friday is the deadline.', 'Over forty people applied.'], 0, 'Câu hỏi "Which department" -> "Operations and Supply Chain."'],
  ['l-p2-20', 'advanced', 'Finance', 'Why don’t we ask accounting to double-check these tax figures?', ['I already sent the file over to them.', 'The tax rate rose slightly.', 'Because the office closes at six.'], 0, 'Lời đề nghị "Why don’t we..." -> trả lời rằng việc đó đã được làm rồi ("I already sent...").'],
  ['l-p2-21', 'beginner', 'Customer Service', 'What time does the showroom close on Saturdays?', ['At seven in the evening.', 'It’s located on Elm Avenue.', 'Yes, we offer free parking.'], 0, 'Câu hỏi "What time" -> "At seven in the evening."'],
  ['l-p2-22', 'intermediate', 'Marketing', 'Whose brochure layout did the client select?', ['The one designed by Marco’s team.', 'Five thousand copies were printed.', 'For the autumn trade fair.'], 0, 'Câu hỏi sở hữu "Whose" -> "The one designed by Marco’s team."'],
  ['l-p2-23', 'advanced', 'Office', 'I noticed we’re nearly out of letterhead stationery.', ['I’ll add two boxes to today’s supply order.', 'The stationery store moved downtown.', 'Yes, the letter was mailed promptly.'], 0, 'Câu trần thuật báo sắp hết vật tư -> đáp lại hành động xử lý "I’ll add two boxes..."'],
  ['l-p2-24', 'intermediate', 'Hotels', 'Can I leave my luggage with the concierge after checkout?', ['Certainly, we’ll tag it for you free of charge.', 'Checkout is at eleven o’clock.', 'No, I only brought a carry-on.'], 0, 'Câu hỏi xin phép "Can I..." -> đồng ý lịch sự "Certainly..."'],
  ['l-p2-25', 'advanced', 'Business English', 'Has the legal team finalized the distribution contract?', ['They’re still reviewing one pricing clause.', 'It was signed last quarter.', 'Yes, the warehouse is fully stocked.'], 0, 'Câu hỏi tiến độ -> câu trả lời gián tiếp nêu tình trạng hiện tại "They’re still reviewing..."'],
];

export const PART2_QUESTIONS: ToeicQuestion[] = PART2_RAW.map(
  ([id, difficulty, topicTag, promptLine, options, correctIndex, explanationVi], idx) => ({
    id,
    part: 2,
    section: 'listening',
    number: 7 + idx,
    difficulty,
    topicTag,
    audioScript: [
      { speaker: 'Narrator', text: `Number ${7 + idx}.`, voiceRole: 'narrator', pauseAfterMs: 700 },
      { speaker: 'Speaker', text: promptLine, voiceRole: 'female', pauseAfterMs: 1500 },
      { speaker: 'Narrator', optionLabel: 'A', text: options[0], voiceRole: 'male', pauseAfterMs: 1250 },
      { speaker: 'Narrator', optionLabel: 'B', text: options[1], voiceRole: 'male', pauseAfterMs: 1250 },
      { speaker: 'Narrator', optionLabel: 'C', text: options[2], voiceRole: 'male', pauseAfterMs: 1500 },
    ],
    prompt: 'Listen to the question or statement and select the best response (A, B, or C).',
    options,
    correctIndex,
    explanationVi,
  })
);

// ============================================================================
// PART 3: CONVERSATIONS (13 Conversations × 3 Questions = 39 Official Questions)
// ============================================================================

interface Part3SetSpec {
  groupId: string;
  title: string;
  topicTag: string;
  difficulty: DifficultyLevel;
  script: AudioLine[];
  questions: {
    prompt: string;
    options: [string, string, string, string];
    correctIndex: number;
    explanationVi: string;
  }[];
}

const PART3_SETS: Part3SetSpec[] = [
  {
    groupId: 'p3-set-1',
    title: 'Relocating a Client Presentation',
    topicTag: 'Meetings',
    difficulty: 'beginner',
    script: [
      { speaker: 'Woman', text: 'David, I just heard the air-conditioning unit in Conference Room A broke down.', voiceRole: 'female' },
      { speaker: 'Man', text: 'Really? Our presentation for the Osaka clients starts in forty minutes. Can we move it to Room C?', voiceRole: 'male' },
      { speaker: 'Woman', text: 'I already checked the booking calendar—Room C is open until four. I’ll ask Facilities to move the catering trays over right now.', voiceRole: 'female' },
      { speaker: 'Man', text: 'Thanks, Claire. I’ll email the guests so they head straight to the fourth floor.', voiceRole: 'male' },
    ],
    questions: [
      { prompt: 'What problem does the woman mention?', options: ['A flight has been delayed.', 'The air conditioning in a meeting room failed.', 'The caterer delivered the wrong menu.', 'A projector cable is missing.'], correctIndex: 1, explanationVi: 'Người phụ nữ nói máy điều hòa ở phòng họp A vừa bị hỏng ("broke down").' },
      { prompt: 'What will the woman ask Facilities to do?', options: ['Repair the elevator', 'Move the catering trays to Room C', 'Print extra brochures', 'Unlock the rooftop lounge'], correctIndex: 1, explanationVi: 'Cô ấy sẽ nhờ bộ phận Facilities chuyển khay đồ ăn sang phòng C.' },
      { prompt: 'What does the man say he will do next?', options: ['Email the visiting clients', 'Postpone the meeting until tomorrow', 'Call an HVAC contractor', 'Order extra coffee'], correctIndex: 0, explanationVi: 'David nói anh sẽ gửi email cho khách mời để họ lên thẳng tầng bốn.' },
    ],
  },
  {
    groupId: 'p3-set-2',
    title: 'Missing Shipment Components',
    topicTag: 'Manufacturing',
    difficulty: 'intermediate',
    script: [
      { speaker: 'Man', text: 'Good morning, Apex Industrial Supply. This is Daniel speaking.', voiceRole: 'male' },
      { speaker: 'Woman', text: 'Hi Daniel, this is Priya from Meridian Robotics. We received Order 8840 this morning, but twenty mounting brackets are missing.', voiceRole: 'female' },
      { speaker: 'Man', text: 'I apologize for that, Priya. Let me check the packing manifest—ah, they were packed in a separate box that got held up at our Chicago hub.', voiceRole: 'male' },
      { speaker: 'Woman', text: 'Our assembly team needs them by tomorrow afternoon to stay on schedule.', voiceRole: 'female' },
      { speaker: 'Man', text: 'I’ll upgrade that box to overnight air freight at no cost and text you the tracking link within ten minutes.', voiceRole: 'male' },
    ],
    questions: [
      { prompt: 'Why is the woman calling?', options: ['To cancel a contract', 'To report missing items from a shipment', 'To request a price quote', 'To schedule a factory tour'], correctIndex: 1, explanationVi: 'Priya gọi báo đơn hàng 8840 bị thiếu 20 giá đỡ ("twenty mounting brackets are missing").' },
      { prompt: 'What happened to the missing parts?', options: ['They were sent to the wrong city.', 'They are out of stock until May.', 'They were delayed in a separate box in Chicago.', 'They were damaged in transit.'], correctIndex: 2, explanationVi: 'Daniel kiểm tra và thấy chúng được đóng ở hộp riêng bị giữ lại ở trung tâm Chicago.' },
      { prompt: 'What does the man offer to do?', options: ['Issue a 50% refund', 'Send the box via free overnight air freight', 'Drive the parts personally', 'Send an alternative brand'], correctIndex: 1, explanationVi: 'Anh ấy nâng cấp lên vận chuyển hàng không qua đêm miễn phí ("overnight air freight at no cost").' },
    ],
  },
  {
    groupId: 'p3-set-3',
    title: 'Hotel Room Upgrade & Conference Wi-Fi',
    topicTag: 'Hotels',
    difficulty: 'beginner',
    script: [
      { speaker: 'Woman', text: 'Welcome to the Harbor Grand Hotel. Checking in?', voiceRole: 'female' },
      { speaker: 'Man', text: 'Yes, under Kenji Watanabe. I’m here for the FinTech Summit.', voiceRole: 'male' },
      { speaker: 'Woman', text: 'Welcome, Mr. Watanabe. Since you’re a gold loyalty member, we’ve upgraded you to a corner suite on the fourteenth floor.', voiceRole: 'female' },
      { speaker: 'Man', text: 'That’s wonderful! Could you also confirm whether the business lounge has color printing?', voiceRole: 'male' },
      { speaker: 'Woman', text: 'It does, and it’s open 24 hours with your room key card.', voiceRole: 'female' },
    ],
    questions: [
      { prompt: 'Why is the man staying at the hotel?', options: ['He is on a family vacation.', 'He is attending the FinTech Summit.', 'He is interviewing for a hotel job.', 'He missed a connecting flight.'], correctIndex: 1, explanationVi: 'Ông Watanabe nói ông tới dự hội nghị FinTech Summit.' },
      { prompt: 'Why did the man receive a room upgrade?', options: ['His original room was under renovation.', 'He paid an extra fee online.', 'He holds gold loyalty status.', 'He booked a five-night package.'], correctIndex: 2, explanationVi: 'Lễ tân nâng hạng vì ông là thành viên thân thiết hạng vàng ("gold loyalty member").' },
      { prompt: 'What does the man ask about?', options: ['Airport shuttle hours', 'Color printing in the business lounge', 'Room service breakfast', 'Gym locker access'], correctIndex: 1, explanationVi: 'Ông hỏi xem phòng làm việc có dịch vụ in màu hay không.' },
    ],
  },
  {
    groupId: 'p3-set-4',
    title: 'Website Checkout Redesign',
    topicTag: 'Technology',
    difficulty: 'intermediate',
    script: [
      { speaker: 'Man', text: 'Sofia, have you looked at last month’s mobile checkout analytics?', voiceRole: 'male' },
      { speaker: 'Woman', text: 'Yes, cart abandonment dropped by 14% after we removed the mandatory account-creation step.', voiceRole: 'female' },
      { speaker: 'Man', text: 'That’s huge. Are we ready to roll out the one-click wallet option next week?', voiceRole: 'male' },
      { speaker: 'Woman', text: 'Almost—QA found a minor layout glitch on older Android screens, so we’re pushing the launch to next Thursday.', voiceRole: 'female' },
    ],
    questions: [
      { prompt: 'What caused cart abandonment to drop?', options: ['Offering free shipping', 'Removing required account creation', 'Lowering product prices', 'Adding live phone support'], correctIndex: 1, explanationVi: 'Sofia nói tỷ lệ bỏ giỏ giảm 14% sau khi bỏ bước bắt buộc tạo tài khoản.' },
      { prompt: 'What feature is the team preparing to launch?', options: ['A loyalty mobile game', 'A one-click wallet payment option', 'Voice search', 'Dark mode billing'], correctIndex: 1, explanationVi: 'Họ đang chuẩn bị tung ra tùy chọn ví thanh toán một chạm ("one-click wallet option").' },
      { prompt: 'Why is the release being delayed until Thursday?', options: ['A server outage', 'A display bug on older Android devices', 'Pending legal approval', 'Staff vacations'], correctIndex: 1, explanationVi: 'Đội QA phát hiện lỗi giao diện nhỏ trên màn hình Android cũ.' },
    ],
  },
  {
    groupId: 'p3-set-5',
    title: 'Hiring a Bilingual Coordinator',
    topicTag: 'Recruitment',
    difficulty: 'intermediate',
    script: [
      { speaker: 'Woman', text: 'Carlos, how did the final interviews for the customer operations coordinator go?', voiceRole: 'female' },
      { speaker: 'Man', text: 'Two candidates stood out, especially Hannah Cho. She speaks fluent Korean and English and ran a call center team of twelve.', voiceRole: 'male' },
      { speaker: 'Woman', text: 'Did she mention when she could start?', voiceRole: 'female' },
      { speaker: 'Man', text: 'She needs to give three weeks’ notice at her current employer, so she could join us on June 15. Let’s send the offer letter by Friday.', voiceRole: 'male' },
    ],
    questions: [
      { prompt: 'What impressed the man about Hannah Cho?', options: ['Her software coding skills', 'Her bilingual fluency and management experience', 'Her willingness to start tomorrow', 'Her degree in finance'], correctIndex: 1, explanationVi: 'Hannah thông thạo tiếng Hàn-Anh và từng dẫn dắt đội tổng đài 12 người.' },
      { prompt: 'When could Hannah Cho begin working?', options: ['Immediately', 'June 15', 'July 1', 'Next Monday'], correctIndex: 1, explanationVi: 'Cô cần báo trước 3 tuần nên có thể gia nhập ngày 15 tháng 6.' },
      { prompt: 'What do the speakers plan to do by Friday?', options: ['Post the job again', 'Send an offer letter', 'Conduct a fourth interview', 'Check her driving record'], correctIndex: 1, explanationVi: 'Họ dự định gửi thư mời nhận việc trước thứ Sáu.' },
    ],
  },
  {
    groupId: 'p3-set-6',
    title: 'Catering for the Annual Banquet',
    topicTag: 'Restaurants',
    difficulty: 'beginner',
    script: [
      { speaker: 'Man', text: 'Rachel, we have 180 confirmed RSVPs for Friday’s awards banquet—thirty more than our original estimate.', voiceRole: 'male' },
      { speaker: 'Woman', text: 'Good thing you told me today! I’ll contact Olive Branch Catering to increase the entree count and add twenty vegetarian plates.', voiceRole: 'female' },
      { speaker: 'Man', text: 'Do we also need extra round tables from the venue?', voiceRole: 'male' },
      { speaker: 'Woman', text: 'Yes, three more tables of ten. I’ll call the ballroom coordinator right after I email the caterer.', voiceRole: 'female' },
    ],
    questions: [
      { prompt: 'What changed about Friday’s banquet?', options: ['The event was moved outdoors.', 'Thirty more guests confirmed attendance.', 'The awards trophies arrived late.', 'The keynote speaker cancelled.'], correctIndex: 1, explanationVi: 'Số khách xác nhận đạt 180 — nhiều hơn 30 người so với dự tính ban đầu.' },
      { prompt: 'What special dietary request does the woman mention?', options: ['Gluten-free desserts', 'Twenty additional vegetarian plates', 'Nut-free appetizers', 'Sugar-free beverages'], correctIndex: 1, explanationVi: 'Rachel sẽ thêm 20 suất ăn chay ("twenty vegetarian plates").' },
      { prompt: 'Who will the woman contact second?', options: ['The florist', 'The ballroom coordinator', 'The sound engineer', 'The accounting manager'], correctIndex: 1, explanationVi: 'Sau khi gửi email cho bên tiệc, cô ấy sẽ gọi điều phối viên phòng khiêu vũ.' },
    ],
  },
  {
    groupId: 'p3-set-7',
    title: 'Office Commuter Transit Pass',
    topicTag: 'Transportation',
    difficulty: 'beginner',
    script: [
      { speaker: 'Woman', text: 'Excuse me, I’m new in marketing. How do I sign up for the company’s subsidized rail pass?', voiceRole: 'female' },
      { speaker: 'Man', text: 'Welcome aboard! Just log in to the employee benefits portal and upload a photo of your commuter card before the twentieth of the month.', voiceRole: 'male' },
      { speaker: 'Woman', text: 'Does the subsidy cover bus transfers too?', voiceRole: 'female' },
      { speaker: 'Man', text: 'Yes, up to ninety dollars per month on any regional rail or bus route.', voiceRole: 'male' },
    ],
    questions: [
      { prompt: 'What is the woman asking about?', options: ['Parking garage rates', 'Enrolling in a commuter transit subsidy', 'Booking a business flight', 'Requesting remote work'], correctIndex: 1, explanationVi: 'Cô ấy hỏi cách đăng ký thẻ tàu đi làm được công ty trợ giá.' },
      { prompt: 'What is the monthly enrollment deadline?', options: ['The first of the month', 'The tenth of the month', 'The twentieth of the month', 'The last Friday'], correctIndex: 2, explanationVi: 'Cần tải ảnh thẻ lên cổng phúc lợi trước ngày 20 hàng tháng.' },
      { prompt: 'What is the maximum monthly reimbursement?', options: ['$45', '$60', '$90', '$120'], correctIndex: 2, explanationVi: 'Mức trợ cấp tối đa là 90 đô la mỗi tháng.' },
    ],
  },
  {
    groupId: 'p3-set-8',
    title: 'Quarterly Marketing Brochure Revisions',
    topicTag: 'Marketing',
    difficulty: 'intermediate',
    script: [
      { speaker: 'Man', text: 'Maya, the print shop needs final artwork for the autumn catalog by 3 P.M. today.', voiceRole: 'male' },
      { speaker: 'Woman', text: 'I’m almost done, though product management just updated the battery life spec on page twelve from 18 hours to 22 hours.', voiceRole: 'female' },
      { speaker: 'Man', text: 'Glad we caught that before printing ten thousand copies! Do you need help proofreading the pricing table?', voiceRole: 'male' },
      { speaker: 'Woman', text: 'That would save me thirty minutes. I’ll share the PDF link with you right now.', voiceRole: 'female' },
    ],
    questions: [
      { prompt: 'When is the print shop’s deadline?', options: ['Noon today', '3 P.M. today', 'Tomorrow morning', 'Friday at 5 P.M.'], correctIndex: 1, explanationVi: 'Nhà in cần bản thiết kế cuối cùng trước 3 giờ chiều hôm nay.' },
      { prompt: 'What detail was updated on page twelve?', options: ['The product warranty', 'The battery life specification', 'The store phone number', 'The color choices'], correctIndex: 1, explanationVi: 'Thông số thời lượng pin được cập nhật từ 18 giờ lên 22 giờ.' },
      { prompt: 'How will the man assist the woman?', options: ['By driving to the print shop', 'By proofreading the pricing table', 'By taking new product photos', 'By emailing retail partners'], correctIndex: 1, explanationVi: 'Anh ấy đề nghị soát lỗi bảng giá ("proofreading the pricing table").' },
    ],
  },
  {
    groupId: 'p3-set-9',
    title: 'Reimbursement Policy Clarification',
    topicTag: 'Finance',
    difficulty: 'intermediate',
    script: [
      { speaker: 'Woman', text: 'Hi Ben, my expense report from the Denver trade show was flagged by accounting.', voiceRole: 'female' },
      { speaker: 'Man', text: 'Let me pull it up. Ah—you uploaded the credit card summary instead of the itemized hotel receipt.', voiceRole: 'male' },
      { speaker: 'Woman', text: 'Oh, I still have the itemized PDF in my email. If I attach it today, will it make Friday’s payroll cycle?', voiceRole: 'female' },
      { speaker: 'Man', text: 'Yes, anything approved before Wednesday at 5 P.M. goes out on Friday.', voiceRole: 'male' },
    ],
    questions: [
      { prompt: 'Why was the woman’s expense report flagged?', options: ['It exceeded the travel budget.', 'It lacked an itemized hotel receipt.', 'It was submitted a month late.', 'The client name was misspelled.'], correctIndex: 1, explanationVi: 'Cô ấy tải lên sao kê thẻ thay vì hóa đơn khách sạn chi tiết từng khoản ("itemized hotel receipt").' },
      { prompt: 'Where is the missing document?', options: ['In her suitcase', 'In her email inbox', 'At the hotel front desk', 'On her manager’s desk'], correctIndex: 1, explanationVi: 'Cô ấy vẫn lưu file PDF chi tiết trong email.' },
      { prompt: 'When must the report be approved to be paid on Friday?', options: ['Monday noon', 'Tuesday at 3 P.M.', 'Wednesday at 5 P.M.', 'Thursday morning'], correctIndex: 2, explanationVi: 'Mọi báo cáo duyệt trước 5 giờ chiều thứ Tư sẽ được chi trả vào thứ Sáu.' },
    ],
  },
  {
    groupId: 'p3-set-10',
    title: 'Retail Store Clearance Display',
    topicTag: 'Shopping',
    difficulty: 'beginner',
    script: [
      { speaker: 'Man', text: 'Nadia, corporate wants the summer footwear clearance racks moved closer to the front entrance before we open.', voiceRole: 'male' },
      { speaker: 'Woman', text: 'Got it. Should we also swap the window posters to highlight the 40% discount?', voiceRole: 'female' },
      { speaker: 'Man', text: 'Definitely. The new banners arrived yesterday and are stacked behind register two.', voiceRole: 'male' },
      { speaker: 'Woman', text: 'I’ll set up the posters while Leo rearranges the racks.', voiceRole: 'female' },
    ],
    questions: [
      { prompt: 'Where are the speakers most likely working?', options: ['A shipping port', 'A retail footwear store', 'A design agency', 'A print warehouse'], correctIndex: 1, explanationVi: 'Họ nói về kệ xả hàng giày dép, quầy thu ngân và áp phích cửa kính -> cửa hàng bán lẻ.' },
      { prompt: 'Where are the new promotional banners located?', options: ['In the basement', 'Behind register two', 'In the manager’s car', 'At the loading dock'], correctIndex: 1, explanationVi: 'Các biểu ngữ mới xếp phía sau quầy thu ngân số hai.' },
      { prompt: 'What will Leo do?', options: ['Update the price scanner', 'Rearrange the clearance racks', 'Hang the window posters', 'Train new cashiers'], correctIndex: 1, explanationVi: 'Nadia sẽ treo áp phích còn Leo sắp xếp lại các kệ xả hàng.' },
    ],
  },
  {
    groupId: 'p3-set-11',
    title: 'Customer Warranty Exchange',
    topicTag: 'Customer Service',
    difficulty: 'intermediate',
    script: [
      { speaker: 'Woman', text: 'Thank you for calling Solis Home Appliances. How can I help you today?', voiceRole: 'female' },
      { speaker: 'Man', text: 'Hi, the espresso machine I bought eight months ago stopped heating water this morning.', voiceRole: 'male' },
      { speaker: 'Woman', text: 'I’m sorry to hear that. Since it’s well within our two-year warranty, we can send a brand-new replacement unit with a prepaid return label.', voiceRole: 'female' },
      { speaker: 'Man', text: 'That sounds great. Do I need the original cardboard box to ship the broken one back?', voiceRole: 'male' },
      { speaker: 'Woman', text: 'Not at all—just reuse the shipping box your replacement arrives in.', voiceRole: 'female' },
    ],
    questions: [
      { prompt: 'What is wrong with the man’s appliance?', options: ['The power cord is frayed.', 'It no longer heats water.', 'The glass carafe cracked.', 'The display screen is blank.'], correctIndex: 1, explanationVi: 'Máy pha espresso ngừng làm nóng nước vào sáng nay.' },
      { prompt: 'How long is the product warranty?', options: ['Six months', 'One year', 'Two years', 'Five years'], correctIndex: 2, explanationVi: 'Nhân viên xác nhận sản phẩm nằm trong bảo hành hai năm.' },
      { prompt: 'How should the man pack the faulty machine?', options: ['Bring it to a retail branch', 'Reuse the replacement unit’s box', 'Purchase a wooden crate', 'Leave it unwrapped for the driver'], correctIndex: 1, explanationVi: 'Ông chỉ cần dùng lại hộp giao chiếc máy thay thế mới gửi tới.' },
    ],
  },
  {
    groupId: 'p3-set-12',
    title: 'Airport Gate Change & Lounge',
    topicTag: 'Travel',
    difficulty: 'advanced',
    script: [
      { speaker: 'Man', text: 'Excuse me, my boarding pass says Flight 718 to Zurich leaves from Gate D4, but the sign here says Frankfurt.', voiceRole: 'male' },
      { speaker: 'Woman', text: 'Let me check—yes, Flight 718 was reassigned ten minutes ago to Gate D14 due to an incoming aircraft delay.', voiceRole: 'female' },
      { speaker: 'Man', text: 'Will boarding still begin at 6:15?', voiceRole: 'male' },
      { speaker: 'Woman', text: 'It’s been pushed back to 6:45, so you have plenty of time to grab dinner before walking over.', voiceRole: 'female' },
    ],
    questions: [
      { prompt: 'Why did the man approach the agent?', options: ['He lost his passport.', 'The gate sign showed a different destination.', 'He wanted a window seat.', 'His suitcase was overweight.'], correctIndex: 1, explanationVi: 'Thẻ lên tàu ghi cổng D4 đi Zurich nhưng biển hiệu hiển thị Frankfurt.' },
      { prompt: 'What is the new departure gate for Flight 718?', options: ['Gate D2', 'Gate D4', 'Gate D14', 'Gate C14'], correctIndex: 2, explanationVi: 'Chuyến bay 718 vừa được chuyển sang cổng D14.' },
      { prompt: 'What is the revised boarding time?', options: ['6:15', '6:30', '6:45', '7:15'], correctIndex: 2, explanationVi: 'Giờ lên máy bay được lùi sang 6 giờ 45.' },
    ],
  },
  {
    groupId: 'p3-set-13',
    title: 'Solar Panel Rooftop Inspection',
    topicTag: 'Business English',
    difficulty: 'advanced',
    script: [
      { speaker: 'Woman', text: 'Omar, the municipal inspector just signed off on our rooftop solar array!', voiceRole: 'female' },
      { speaker: 'Man', text: 'Fantastic news! When can we connect it to the building’s power grid?', voiceRole: 'male' },
      { speaker: 'Woman', text: 'The utility company scheduled the final meter switch for Monday at 7 A.M. before staff arrive, so nobody loses power during work hours.', voiceRole: 'female' },
      { speaker: 'Man', text: 'Smart timing. Let’s include the projected energy savings in next month’s sustainability newsletter.', voiceRole: 'male' },
    ],
    questions: [
      { prompt: 'What did the municipal inspector just approve?', options: ['A new parking deck', 'The rooftop solar panel system', 'An office kitchen renovation', 'A fire escape staircase'], correctIndex: 1, explanationVi: 'Thanh tra thành phố vừa ký duyệt hệ thống pin mặt trời trên mái ("rooftop solar array").' },
      { prompt: 'Why is the meter switch scheduled for 7 A.M.?', options: ['Utility rates are lower at dawn.', 'To avoid disrupting employees during work hours', 'Because the roof gets too hot later', 'Because the inspector leaves at 8 A.M.'], correctIndex: 1, explanationVi: 'Thực hiện trước khi nhân viên đến để không làm gián đoạn điện trong giờ làm việc.' },
      { prompt: 'What does the man suggest sharing next month?', options: ['Construction photos', 'Projected energy savings in the newsletter', 'Utility bills with clients', 'New parking rules'], correctIndex: 1, explanationVi: 'Omar đề xuất đưa mức tiết kiệm năng lượng dự kiến vào bản tin bền vững tháng tới.' },
    ],
  },
];

export const PART3_QUESTIONS: ToeicQuestion[] = PART3_SETS.flatMap((set, setIdx) => {
  const startNum = 32 + setIdx * 3;
  const pacedScript: AudioLine[] = [
    {
      speaker: 'Narrator',
      text: `Questions ${startNum} through ${startNum + 2} refer to the following conversation.`,
      voiceRole: 'narrator',
      pauseAfterMs: 1000,
    },
    ...set.script.map((line, i) => ({
      ...line,
      pauseAfterMs: i === set.script.length - 1 ? 1000 : 650,
    })),
  ];
  return set.questions.map((q, qIdx) => ({
    id: `l-p3-${setIdx + 1}-${qIdx + 1}`,
    part: 3 as const,
    section: 'listening' as const,
    number: startNum + qIdx,
    difficulty: set.difficulty,
    topicTag: set.topicTag,
    groupId: set.groupId,
    groupTitle: set.title,
    audioScript: pacedScript,
    prompt: q.prompt,
    options: q.options,
    correctIndex: q.correctIndex,
    explanationVi: q.explanationVi,
  }));
});

// ============================================================================
// PART 4: TALKS (10 Talks × 3 Questions = 30 Official Questions)
// ============================================================================

interface Part4SetSpec {
  groupId: string;
  title: string;
  topicTag: string;
  difficulty: DifficultyLevel;
  script: AudioLine[];
  questions: {
    prompt: string;
    options: [string, string, string, string];
    correctIndex: number;
    explanationVi: string;
  }[];
}

const PART4_SETS: Part4SetSpec[] = [
  {
    groupId: 'p4-set-1',
    title: 'Voicemail: Dentist & Clinic Reschedule',
    topicTag: 'Customer Service',
    difficulty: 'beginner',
    script: [
      { speaker: 'Speaker', text: 'Hello Mr. Evans, this is Mia calling from Cedar Grove Medical Clinic. We’re calling to confirm your annual checkup with Dr. Patel tomorrow at 9:30 A.M. Please note that our main parking lot is being repaved this week, so we encourage patients to use the complimentary valet stand on Oak Street. If you need to reschedule, call us before 5 P.M. today.', voiceRole: 'female' },
    ],
    questions: [
      { prompt: 'What is the main purpose of the message?', options: ['To send lab results', 'To confirm an upcoming medical appointment', 'To announce a new doctor', 'To collect an unpaid balance'], correctIndex: 1, explanationVi: 'Mia gọi để xác nhận lịch khám thường niên với bác sĩ Patel vào 9h30 sáng mai.' },
      { prompt: 'Why should Mr. Evans use the Oak Street entrance?', options: ['The lobby is locked.', 'The main parking lot is being repaved.', 'Oak Street has faster elevators.', 'Dr. Patel moved offices.'], correctIndex: 1, explanationVi: 'Bãi đỗ xe chính đang được trải nhựa lại tuần này.' },
      { prompt: 'What is offered free of charge?', options: ['Prescription delivery', 'Valet parking', 'Blood pressure screening', 'Shuttle bus rides'], correctIndex: 1, explanationVi: 'Dịch vụ đỗ xe hộ miễn phí ("complimentary valet stand").' },
    ],
  },
  {
    groupId: 'p4-set-2',
    title: 'Announcement: Museum Closing & Lecture',
    topicTag: 'Travel',
    difficulty: 'beginner',
    script: [
      { speaker: 'Speaker', text: 'Attention museum visitors: our special architectural photography exhibit in Gallery Three will close in twenty minutes. However, the sculpture courtyard and museum café remain open until 7 P.M. Also, please join chief curator Elena Morales at 5:30 in the East Auditorium for a free talk on sustainable urban design.', voiceRole: 'male' },
    ],
    questions: [
      { prompt: 'Which area will close in twenty minutes?', options: ['The museum café', 'The sculpture courtyard', 'Gallery Three', 'The East Auditorium'], correctIndex: 2, explanationVi: 'Triển lãm ảnh kiến trúc tại Phòng trưng bày số 3 sẽ đóng cửa sau 20 phút.' },
      { prompt: 'When does the museum café close?', options: ['5:00 P.M.', '5:30 P.M.', '6:30 P.M.', '7:00 P.M.'], correctIndex: 3, explanationVi: 'Sân điêu khắc và quán cà phê mở cửa đến 7 giờ tối.' },
      { prompt: 'What will Elena Morales speak about?', options: ['Ancient pottery', 'Sustainable urban design', 'Digital photography tools', 'Museum fundraising'], correctIndex: 1, explanationVi: 'Chủ đề bài nói miễn phí là thiết kế đô thị bền vững.' },
    ],
  },
  {
    groupId: 'p4-set-3',
    title: 'Radio Advertisement: Cloud Accounting Software',
    topicTag: 'Technology',
    difficulty: 'intermediate',
    script: [
      { speaker: 'Speaker', text: 'Tired of spending your Sunday evenings sorting paper receipts? Switch to LedgerFlow, the cloud accounting platform built for growing businesses. LedgerFlow automatically scans invoices, syncs with over forty major banks, and generates tax-ready quarterly reports in seconds. Visit ledgerflow.io before June 30 to claim a free sixty-day trial with zero setup fees.', voiceRole: 'female' },
    ],
    questions: [
      { prompt: 'What product is being advertised?', options: ['A tax consulting agency', 'Cloud accounting software', 'A receipt printer', 'A commercial bank account'], correctIndex: 1, explanationVi: 'LedgerFlow là nền tảng kế toán đám mây cho doanh nghiệp đang phát triển.' },
      { prompt: 'Which feature is mentioned?', options: ['Free laptop rentals', 'Automatic invoice scanning and bank syncing', 'In-person bookkeeping', '24-hour legal counsel'], correctIndex: 1, explanationVi: 'Quét hóa đơn tự động và đồng bộ với hơn 40 ngân hàng lớn.' },
      { prompt: 'What promotional offer ends on June 30?', options: ['50% off annual plans', 'A free 60-day trial with no setup fees', 'Free business credit cards', 'A complimentary tablet'], correctIndex: 1, explanationVi: 'Dùng thử miễn phí 60 ngày không mất phí thiết lập trước ngày 30/6.' },
    ],
  },
  {
    groupId: 'p4-set-4',
    title: 'Staff Briefing: Warehouse Safety Update',
    topicTag: 'Manufacturing',
    difficulty: 'intermediate',
    script: [
      { speaker: 'Speaker', text: 'Good morning everyone, thanks for gathering before the shift starts. Starting next Monday, we’re introducing barcode wristbands for all pallet handlers to speed up loading dock check-ins. You’ll pick up your wristband from Supervisor Rivera during Friday’s fifteen-minute training session. Remember, steel-toed boots remain mandatory across all aisles.', voiceRole: 'male' },
    ],
    questions: [
      { prompt: 'Who is the intended audience?', options: ['Retail cashiers', 'Warehouse pallet handlers', 'Delivery truck buyers', 'Human resources interns'], correctIndex: 1, explanationVi: 'Thông báo dành cho nhân viên bốc xếp pallet trong kho trước ca làm.' },
      { prompt: 'What new tool is being introduced next Monday?', options: ['Voice-activated headsets', 'Barcode wristbands', 'Electric conveyor belts', 'Digital clipboards'], correctIndex: 1, explanationVi: 'Vòng tay mã vạch giúp tăng tốc điểm danh bốc hàng ở bến tải.' },
      { prompt: 'When will workers receive the new equipment?', options: ['At the end of today’s shift', 'During Friday’s training session', 'Next Monday morning', 'By mail next week'], correctIndex: 1, explanationVi: 'Nhận vòng tay từ giám sát Rivera trong buổi tập huấn 15 phút ngày thứ Sáu.' },
    ],
  },
  {
    groupId: 'p4-set-5',
    title: 'Train Station Commuter Announcement',
    topicTag: 'Transportation',
    difficulty: 'beginner',
    script: [
      { speaker: 'Speaker', text: 'Attention passengers waiting for the 8:15 express train to Northgate Harbor. Due to signal maintenance near Riverview Junction, today’s departure has moved from Platform 4 to Platform 7 and will leave ten minutes late at 8:25. Complimentary coffee vouchers are available at the ticket office for all express pass holders.', voiceRole: 'female' },
    ],
    questions: [
      { prompt: 'Why is the train delayed?', options: ['Severe snowstorms', 'Signal maintenance near Riverview Junction', 'A mechanical fault on the locomotive', 'Heavy passenger volume'], correctIndex: 1, explanationVi: 'Do bảo trì tín hiệu gần nút giao Riverview.' },
      { prompt: 'Where will the 8:25 train depart from?', options: ['Platform 2', 'Platform 4', 'Platform 7', 'Platform 10'], correctIndex: 2, explanationVi: 'Tàu được đổi từ sân ga số 4 sang sân ga số 7.' },
      { prompt: 'What can express pass holders pick up?', options: ['Seat upgrades', 'Free coffee vouchers', 'Printed timetables', 'Taxi refunds'], correctIndex: 1, explanationVi: 'Phiếu cà phê miễn phí tại phòng vé.' },
    ],
  },
  {
    groupId: 'p4-set-6',
    title: 'Event Introduction: Sustainability Keynote',
    topicTag: 'Meetings',
    difficulty: 'intermediate',
    script: [
      { speaker: 'Speaker', text: 'Good afternoon delegates, and welcome back from the networking break. It is my honor to introduce our afternoon keynote speaker, Dr. Henrik Lindqvist. Over the past decade, Dr. Lindqvist has led circular-packaging initiatives across thirty European manufacturers, cutting plastic waste by more than 60%. Following his remarks, he will sign copies of his latest book in the main foyer.', voiceRole: 'male' },
    ],
    questions: [
      { prompt: 'What is Dr. Lindqvist known for?', options: ['Designing electric aircraft', 'Leading circular-packaging initiatives', 'Founding a commercial bank', 'Directing architectural films'], correctIndex: 1, explanationVi: 'Ông dẫn dắt các sáng kiến bao bì tuần hoàn giảm hơn 60% rác thải nhựa.' },
      { prompt: 'How long has Dr. Lindqvist worked on these initiatives?', options: ['Three years', 'Five years', 'Ten years', 'Twenty years'], correctIndex: 2, explanationVi: '"Over the past decade" = trong thập kỷ qua (10 năm).' },
      { prompt: 'What will happen in the main foyer after the talk?', options: ['Dinner will be served.', 'Dr. Lindqvist will sign copies of his book.', 'Shuttle buses will depart.', 'Awards will be presented.'], correctIndex: 1, explanationVi: 'Ông sẽ ký tặng cuốn sách mới nhất của mình tại sảnh chính.' },
    ],
  },
  {
    groupId: 'p4-set-7',
    title: 'Recorded Store Greeting: Furniture Showroom',
    topicTag: 'Shopping',
    difficulty: 'beginner',
    script: [
      { speaker: 'Speaker', text: 'Thank you for calling Nordika Home Furnishings. Our showroom is open Tuesday through Sunday from 10 A.M. to 8 P.M., and closed on Mondays for restocking. To check an existing delivery status, press one. To book a complimentary interior design consultation, press two. Please note that custom sofa orders currently require four weeks for fabrication.', voiceRole: 'female' },
    ],
    questions: [
      { prompt: 'Why is the showroom closed on Mondays?', options: ['For staff training', 'For restocking', 'For building repairs', 'Because of low traffic'], correctIndex: 1, explanationVi: 'Đóng cửa vào thứ Hai để nhập/bổ sung hàng ("restocking").' },
      { prompt: 'Which option should a caller press to schedule a design consultation?', options: ['Press one', 'Press two', 'Press three', 'Stay on the line'], correctIndex: 1, explanationVi: 'Nhấn phím 2 để đặt lịch tư vấn thiết kế nội thất miễn phí.' },
      { prompt: 'How long do custom sofa orders currently take?', options: ['One week', 'Two weeks', 'Four weeks', 'Eight weeks'], correctIndex: 2, explanationVi: 'Đơn ghế sofa đặt riêng cần 4 tuần gia công.' },
    ],
  },
  {
    groupId: 'p4-set-8',
    title: 'Company Town Hall: New Flexible Work Policy',
    topicTag: 'Office',
    difficulty: 'advanced',
    script: [
      { speaker: 'Speaker', text: 'Thanks for joining today’s quarterly town hall. Following feedback from our spring employee survey, we are launching a permanent hybrid schedule beginning September 1. Teams will collaborate on-site every Tuesday and Wednesday, while working flexibly on Mondays, Thursdays, and Fridays. Each department head will also receive a stipend to upgrade home-office ergonomic monitors.', voiceRole: 'male' },
    ],
    questions: [
      { prompt: 'What prompted the new policy?', options: ['An office lease expiration', 'Results of the spring employee survey', 'A government mandate', 'Rising utility costs'], correctIndex: 1, explanationVi: 'Xuất phát từ phản hồi trong khảo sát nhân viên mùa xuân.' },
      { prompt: 'Which days are mandatory on-site collaboration days?', options: ['Monday and Friday', 'Tuesday and Wednesday', 'Wednesday and Thursday', 'Monday and Tuesday'], correctIndex: 1, explanationVi: 'Các nhóm sẽ làm việc trực tiếp tại văn phòng vào thứ Ba và thứ Tư.' },
      { prompt: 'What additional support will be provided?', options: ['Free gym memberships', 'A stipend for ergonomic monitors', 'Company smartphones', 'Childcare vouchers'], correctIndex: 1, explanationVi: 'Khoản trợ cấp nâng cấp màn hình làm việc tại nhà chuẩn công thái học.' },
    ],
  },
  {
    groupId: 'p4-set-9',
    title: 'Guided Tour: Artisan Coffee Roastery',
    topicTag: 'Restaurants',
    difficulty: 'intermediate',
    script: [
      { speaker: 'Speaker', text: 'Welcome to Summit Bean Roasters! Before we step onto the roasting floor, please put on the hairnets located in the basket beside me. We’ll first observe our small-batch drum roasters, which operate at 210 degrees Celsius, then head upstairs to our tasting lab to sample three single-origin brews. Every tour guest receives a 15% coupon valid in our gift shop today.', voiceRole: 'female' },
    ],
    questions: [
      { prompt: 'What must visitors put on before entering the roasting floor?', options: ['Safety goggles', 'Hairnets', 'Earplugs', 'Rubber gloves'], correctIndex: 1, explanationVi: 'Khách tham quan cần đội lưới trùm tóc ("hairnets").' },
      { prompt: 'What will guests do in the upstairs lab?', options: ['Pack coffee bags', 'Sample three single-origin coffees', 'Watch a historical documentary', 'Meet local farmers'], correctIndex: 1, explanationVi: 'Nếm thử ba loại cà phê đơn nguồn gốc ("three single-origin brews").' },
      { prompt: 'What perk do tour participants receive?', options: ['A free ceramic mug', 'A 15% gift shop discount coupon', 'Free monthly delivery', 'A recipe booklet'], correctIndex: 1, explanationVi: 'Phiếu giảm giá 15% dùng tại cửa hàng quà tặng trong ngày.' },
    ],
  },
  {
    groupId: 'p4-set-10',
    title: 'Executive Earnings Call Excerpt',
    topicTag: 'Finance',
    difficulty: 'advanced',
    script: [
      { speaker: 'Speaker', text: 'Turning to slide six, third-quarter net revenue reached 48 million dollars, an increase of 16% year over year. This performance was driven primarily by enterprise cloud subscriptions in the Asia-Pacific region. Looking ahead to Q4, we plan to hire forty additional software engineers in our Singapore hub while keeping marketing expenditure flat.', voiceRole: 'male' },
    ],
    questions: [
      { prompt: 'What was the main driver of third-quarter revenue growth?', options: ['Hardware price hikes', 'Enterprise cloud subscriptions in Asia-Pacific', 'Real estate sales', 'Retail store openings'], correctIndex: 1, explanationVi: 'Chủ yếu đến từ gói đăng ký đám mây doanh nghiệp tại khu vực châu Á - Thái Bình Dương.' },
      { prompt: 'How much did net revenue grow year over year?', options: ['6%', '12%', '16%', '48%'], correctIndex: 2, explanationVi: 'Tăng 16% so với cùng kỳ năm ngoái.' },
      { prompt: 'What does the company plan for Q4?', options: ['Doubling marketing spend', 'Hiring 40 software engineers in Singapore', 'Closing European offices', 'Launching a consumer phone'], correctIndex: 1, explanationVi: 'Tuyển thêm 40 kỹ sư phần mềm tại trung tâm Singapore và giữ nguyên chi phí tiếp thị.' },
    ],
  },
];

export const PART4_QUESTIONS: ToeicQuestion[] = PART4_SETS.flatMap((set, setIdx) => {
  const startNum = 71 + setIdx * 3;
  const pacedScript: AudioLine[] = [
    {
      speaker: 'Narrator',
      text: `Questions ${startNum} through ${startNum + 2} refer to the following talk.`,
      voiceRole: 'narrator',
      pauseAfterMs: 1000,
    },
    ...set.script.map((line) => ({
      ...line,
      pauseAfterMs: 900,
    })),
  ];
  return set.questions.map((q, qIdx) => ({
    id: `l-p4-${setIdx + 1}-${qIdx + 1}`,
    part: 4 as const,
    section: 'listening' as const,
    number: startNum + qIdx,
    difficulty: set.difficulty,
    topicTag: set.topicTag,
    groupId: set.groupId,
    groupTitle: set.title,
    audioScript: pacedScript,
    prompt: q.prompt,
    options: q.options,
    correctIndex: q.correctIndex,
    explanationVi: q.explanationVi,
  }));
});

export const ALL_LISTENING_QUESTIONS: ToeicQuestion[] = [
  ...PART1_QUESTIONS.slice(0, 6),
  ...PART2_QUESTIONS,
  ...PART3_QUESTIONS,
  ...PART4_QUESTIONS,
]; // Exact 100 official Listening questions (6 + 25 + 39 + 30 = 100)

export const ALL_LISTENING_PRACTICE_BANK: ToeicQuestion[] = [
  ...PART1_QUESTIONS,
  ...PART2_QUESTIONS,
  ...PART3_QUESTIONS,
  ...PART4_QUESTIONS,
];
