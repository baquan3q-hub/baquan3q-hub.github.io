// ✏️ Projects. Each one has the same text in English (en) and Vietnamese (vi).
// start / end: 'YYYY-MM'; end: null = still running.
// context: where the project came from (labels in ui.ts → contexts).
// ai: leave empty [] to hide the "how I used AI" part.
// cover: polaroid colours, used when a project has no photos. Photos live in gallery.ts (projectPhotos).
// start: null = no date shown. status 'wip' = red "in progress" stamp on the polaroid.
// Empty thinking / ai / outcome lists are hidden in the case-study panel.
// Learning-design projects (second tab) live in learningProjects.ts.

import type { L } from '../lib/i18n'
import type { ContextKey } from './ui'

export type ProjectText = {
  title: string
  subtitle: string
  role: string
  goal: string
  thinking: string[]
  ai: string[]
  outcome: string[]
  linkLabel: string
}

export type Project = {
  short: string // name on the polaroid
  start: string | null
  end: string | null
  status?: 'wip'
  context: ContextKey
  tags: string[]
  tools: string[]
  link: string
  extraLinks?: { href: string; label: L }[]
  cover: { bg: string; ink: string }
  text: L<ProjectText>
  /** Optional sub-projects shown inside the panel (each with its own photos and links). */
  parts?: ProjectPart[]
}

export type ProjectPart = {
  name: string
  start: string
  end: string | null
  photos: string // key in projectPhotos (gallery.ts)
  links: { web?: string; git?: string; video?: string }
  text: L<{ subtitle: string; points: string[] }>
}

export const projects: Project[] = [
  {
    short: 'SmartLife',
    start: '2026-06',
    end: null,
    context: 'personal',
    tags: ['Strategy', 'Problem Solving', 'Research', 'Project Management', 'Website Design', 'AI Workflow'],
    tools: ['Claude Code', 'Antigravity IDE', 'Google Workspace', 'Draw.io', 'Figma', 'GitHub'],
    link: 'https://smartlife.courses',
    cover: { bg: '#111111', ink: '#f2f2ef' },
    text: {
      en: {
        title: 'SmartLife — All-in-one Life & Study App for Students',
        subtitle: 'A personal "control center" for university students',
        role: 'Product Owner + BA, built solo with AI',
        goal: "Students keep their lives in pieces: grades in one app, spending in another, to-dos and habits everywhere. They can't see the full picture, so planning study, money and career is guesswork. I wanted one place that joins it all up and gives advice based on the student's own data.",
        thinking: [
          'Started from my own week and my friends’: listed every app we opened and where we lost track. The real pain was jumping between apps, not missing features.',
          'Grouped the needs into four areas (study, money, habits, career) and set one rule: a module only ships if it shares data with the others.',
          'Kept the first version to daily essentials (to-dos, GPA, spending, focus timer), launched early, then added modules in small releases based on what people actually used.',
          'Wrote short product docs before building (who it is for, the problem, Free vs Pro pricing, market size), so every decision had a reason on paper.',
          'Connected the tools students already live in (Google Calendar, Tasks, Drive) instead of asking them to move everything over.',
        ],
        ai: [
          'Used AI as a sparring partner to challenge my feature list, then kept only what students opened every day.',
          'Built the app with AI coding assistants: I wrote the requirements and the checks for "done", AI wrote the code, and I tested every screen before release.',
          'Put AI inside the product: an AI coach reads the student’s own grades, tasks and spending and gives specific advice, not generic tips.',
          'Let users link their data to Claude, Gemini or a Telegram bot with a private key, so they can ask "what should I study today?" wherever they are.',
        ],
        outcome: [
          '240+ users have signed up and use it.',
          'Live web app (installable on phones) at smartlife.courses with 10+ connected modules.',
          'Learned to prioritise: launch small, watch what people use, then build the next piece.',
        ],
        linkLabel: 'Visit smartlife.courses',
      },
      vi: {
        title: 'SmartLife — Ứng dụng “tất cả trong một” cho sinh viên',
        subtitle: 'Một “trung tâm điều khiển” cá nhân cho sinh viên đại học',
        role: 'Product Owner + BA, tự xây cùng AI',
        goal: 'Dữ liệu của sinh viên nằm rải rác: điểm ở một app, chi tiêu ở app khác, việc cần làm và thói quen mỗi nơi một chút. Không nhìn thấy bức tranh tổng thể nên việc lên kế hoạch học tập, tài chính, nghề nghiệp chủ yếu là đoán. Mình muốn một nơi kết nối tất cả và đưa lời khuyên dựa trên chính dữ liệu của sinh viên.',
        thinking: [
          'Bắt đầu từ tuần học của chính mình và bạn bè: liệt kê mọi app đang dùng và chỗ nào hay bị quên. Nỗi đau thật là phải nhảy qua lại giữa nhiều app, chứ không phải thiếu tính năng.',
          'Gom nhu cầu thành 4 mảng (học tập, tài chính, thói quen, nghề nghiệp) và đặt một nguyên tắc: module nào không chia sẻ dữ liệu với các module khác thì chưa ra mắt.',
          'Bản đầu tiên chỉ giữ những thứ dùng hằng ngày (việc cần làm, GPA, chi tiêu, hẹn giờ tập trung), ra mắt sớm, rồi thêm module qua từng đợt nhỏ dựa trên những gì người dùng thực sự dùng.',
          'Viết tài liệu sản phẩm ngắn trước khi làm (dành cho ai, giải quyết vấn đề gì, gói Free/Pro, quy mô thị trường), để mỗi quyết định đều có lý do rõ ràng.',
          'Kết nối với công cụ sinh viên đang dùng sẵn (Google Calendar, Tasks, Drive) thay vì bắt họ chuyển hết dữ liệu sang.',
        ],
        ai: [
          'Dùng AI như một người phản biện để chất vấn danh sách tính năng, rồi chỉ giữ lại những gì sinh viên thực sự mở mỗi ngày.',
          'Xây app cùng trợ lý lập trình AI: mình viết yêu cầu và tiêu chí “xong”, AI viết code, mình kiểm thử từng màn hình trước khi phát hành.',
          'Đưa AI vào trong sản phẩm: trợ lý AI đọc điểm số, công việc và chi tiêu của chính người dùng để đưa lời khuyên cụ thể, không chung chung.',
          'Cho phép người dùng kết nối dữ liệu với Claude, Gemini hoặc bot Telegram bằng khoá riêng, để hỏi “hôm nay nên học gì?” ở bất cứ đâu.',
        ],
        outcome: [
          'Hơn 240 người dùng đã tạo tài khoản và sử dụng.',
          'Web app đang chạy (cài được lên điện thoại) tại smartlife.courses với hơn 10 module kết nối với nhau.',
          'Học được cách ưu tiên: ra mắt bản nhỏ, quan sát người dùng, rồi mới làm phần tiếp theo.',
        ],
        linkLabel: 'Truy cập smartlife.courses',
      },
    },
  },
  {
    short: 'LMS EdTech',
    start: '2026-02',
    end: '2026-05',
    context: 'course',
    tags: ['Research', 'Strategy', 'Problem Solving', 'Project Management', 'Writing', 'Data Analytics'],
    tools: ['Antigravity IDE', 'Draw.io', 'Google Workspace'],
    link: 'https://github.com/baquan3q-hub/lms-edtech-platform',
    cover: { bg: '#2f5bea', ink: '#ffffff' },
    text: {
      en: {
        title: 'LMS EdTech — A Learning Platform that Warns Early',
        subtitle: 'One platform for admins, teachers, students and parents',
        role: 'Product Owner & solution designer',
        goal: 'English centres run on scattered tools: one for classes, one for homework, chat groups for parents. Nobody sees the learning data, so a struggling student is noticed only after a bad test. Goal: one platform that spots warning signs early.',
        thinking: [
          'Started with learning science, not features: read about 5 theories (self-regulated learning, formative assessment, learning analytics, parental involvement, constructivism) and turned each into a design principle.',
          'Mapped the four users and the decision each one needs to make: a teacher asks "who is falling behind this week?", a parent asks "is my child OK?".',
          'Drew the full feature map and user flows before building, so the scope stayed under control.',
          'Every feature had to pass one test: does it help someone act earlier?',
        ],
        ai: [
          'Asked AI to argue against my features and find gaps in the user flows before I committed to them.',
          'Built a working product with an AI coding tool, while I owned the requirements, testing and final decisions.',
          'Used AI inside the product to read test results and show the teacher each student’s knowledge gaps.',
        ],
        outcome: [
          'Working MVP with 4 portals: admin, teacher, student and parent.',
          'Early-warning features: AI knowledge-gap analysis and a live dashboard for parents.',
          'Learned to go from theory → design principles → features, and to own a product end to end.',
        ],
        linkLabel: 'View on GitHub',
      },
      vi: {
        title: 'LMS EdTech — Nền tảng học tập cảnh báo sớm',
        subtitle: 'Một nền tảng cho quản trị viên, giáo viên, học sinh và phụ huynh',
        role: 'Product Owner & thiết kế giải pháp',
        goal: 'Các trung tâm tiếng Anh dùng nhiều công cụ rời rạc: một cái quản lý lớp, một cái giao bài, nhóm chat cho phụ huynh. Không ai nhìn thấy dữ liệu học tập, nên học sinh yếu chỉ được phát hiện sau một bài kiểm tra kém. Mục tiêu: một nền tảng phát hiện dấu hiệu sớm.',
        thinking: [
          'Bắt đầu từ khoa học học tập thay vì tính năng: tìm hiểu 5 lý thuyết (tự điều chỉnh việc học, đánh giá quá trình, phân tích dữ liệu học tập, sự tham gia của phụ huynh, kiến tạo) và biến mỗi lý thuyết thành một nguyên tắc thiết kế.',
          'Xác định 4 nhóm người dùng và quyết định mà mỗi nhóm cần đưa ra: giáo viên cần biết “tuần này ai đang tụt lại?”, phụ huynh cần biết “con mình có ổn không?”.',
          'Vẽ sơ đồ chức năng và luồng người dùng đầy đủ trước khi làm, để kiểm soát phạm vi.',
          'Mỗi tính năng phải trả lời được một câu: nó có giúp ai đó hành động sớm hơn không?',
        ],
        ai: [
          'Nhờ AI phản biện các tính năng và tìm lỗ hổng trong luồng người dùng trước khi chốt.',
          'Xây sản phẩm chạy được bằng công cụ lập trình AI, còn mình chịu trách nhiệm yêu cầu, kiểm thử và quyết định cuối cùng.',
          'Dùng AI trong sản phẩm để đọc kết quả bài kiểm tra và chỉ ra lỗ hổng kiến thức của từng học sinh cho giáo viên.',
        ],
        outcome: [
          'MVP chạy được với 4 cổng: quản trị, giáo viên, học sinh và phụ huynh.',
          'Tính năng cảnh báo sớm: AI phân tích lỗ hổng kiến thức và bảng theo dõi trực tiếp cho phụ huynh.',
          'Học được cách đi từ lý thuyết → nguyên tắc thiết kế → tính năng, và làm chủ sản phẩm từ đầu đến cuối.',
        ],
        linkLabel: 'Xem trên GitHub',
      },
    },
  },
  {
    short: 'CogniLearn',
    start: '2025-10',
    end: '2026-04',
    context: 'research',
    tags: ['Research', 'Data Analytics', 'Communication', 'Problem Solving', 'Writing', 'Reporting'],
    tools: ['Antigravity IDE', 'Google Workspace', 'GitHub'],
    link: 'https://github.com/ducduong12123/cogni_learn',
    cover: { bg: '#f2c94c', ink: '#111111' },
    text: {
      en: {
        title: 'CogniLearn — AI Adaptive Learning Platform',
        subtitle: 'A K-12 platform that finds each student’s knowledge gaps',
        role: 'Product & research team member',
        goal: "Teachers don't have time to find each student's knowledge gaps. CogniLearn diagnoses weak spots, personalises practice and gives hints during a test without revealing the answer — for students, teachers and parents.",
        thinking: [
          'Looked at the product through teachers’ and students’ eyes: pointed out confusing steps and suggested simpler flows.',
          'Helped read the pilot data: which questions students got stuck on, how many tries they needed, and what each student’s knowledge profile looked like.',
          'Turned the results into a clear story for judges and teachers: problem → evidence → impact.',
          'Prepared proposals, guides and slides so new teachers could start on their own.',
        ],
        ai: [
          'AI is the heart of the product: it finds each student’s weak spots and gives hints without giving the answer away. My part was checking it from the user’s side — are the hints useful, and is the diagnosis clear to a teacher?',
        ],
        outcome: [
          '1st Prize, Student Research — Faculty & VNU University of Education (2026).',
          'Aspiring Youth Award — ActTNE: Green Intelligence Challenge, British Council (2026).',
          'Pilot: 83 submissions, 1,335 attempts, 225 learner knowledge profiles.',
        ],
        linkLabel: 'View on GitHub',
      },
      vi: {
        title: 'CogniLearn — Nền tảng học tập thích ứng bằng AI',
        subtitle: 'Nền tảng K-12 tìm ra lỗ hổng kiến thức của từng học sinh',
        role: 'Thành viên nhóm sản phẩm & nghiên cứu',
        goal: 'Giáo viên không đủ thời gian để tìm lỗ hổng kiến thức của từng học sinh. CogniLearn chẩn đoán điểm yếu, cá nhân hoá bài luyện tập và gợi ý trong lúc làm bài mà không lộ đáp án — dành cho học sinh, giáo viên và phụ huynh.',
        thinking: [
          'Nhìn sản phẩm bằng góc nhìn của giáo viên và học sinh: chỉ ra các bước gây khó hiểu và đề xuất luồng đơn giản hơn.',
          'Cùng phân tích dữ liệu thử nghiệm: học sinh hay vướng ở câu nào, cần bao nhiêu lần thử, hồ sơ kiến thức của từng em ra sao.',
          'Biến kết quả thành một câu chuyện rõ ràng cho giám khảo và giáo viên: vấn đề → bằng chứng → tác động.',
          'Chuẩn bị đề xuất, hướng dẫn và slide để giáo viên mới tự bắt đầu sử dụng được.',
        ],
        ai: [
          'AI là trái tim của sản phẩm: tìm điểm yếu của từng học sinh và gợi ý mà không lộ đáp án. Phần của mình là kiểm tra từ phía người dùng — gợi ý có thực sự giúp ích không, và giáo viên có hiểu kết quả chẩn đoán không?',
        ],
        outcome: [
          'Giải Nhất Nghiên cứu khoa học sinh viên — cấp Khoa và cấp Trường, ĐH Giáo dục – ĐHQGHN (2026).',
          'Giải Aspiring Youth — ActTNE: Green Intelligence Challenge, British Council (2026).',
          'Thử nghiệm: 83 bài nộp, 1.335 lượt làm bài, 225 hồ sơ kiến thức người học.',
        ],
        linkLabel: 'Xem trên GitHub',
      },
    },
  },
  {
    short: 'EnglishGo',
    start: '2026-06',
    end: '2026-06',
    context: 'courseTeam',
    tags: ['Website Design', 'Graphic Design', 'Research', 'Problem Solving'],
    tools: ['Figma'],
    link: 'https://www.figma.com/design/qVED8pcvQ4GAdAWFZHw0xJ/Final-Exam-Ptr-Web-APp?node-id=3-29',
    cover: { bg: '#8fd3ff', ink: '#111111' },
    text: {
      en: {
        title: 'EnglishGo — English Learning Website (UI/UX)',
        subtitle: 'A self-study site for grades 6–9',
        role: 'UI/UX designer',
        goal: 'Design a friendly English learning website for lower-secondary students: short lessons, videos, notes and quick tests, clear enough to study alone.',
        thinking: [
          'Designed for a 12–15-year-old studying alone: 5–10 minute lessons, one clear next step on every screen, nothing extra.',
          'Designed the main journey first (home → lesson → unit → 15-minute test), then filled in the rest.',
          'Built a small design system (type, colours, ~60 icons) so every page felt consistent and was easy to hand over.',
          'Handed the design to a teammate who built it, and answered questions during the build.',
        ],
        ai: [],
        outcome: [
          '6 responsive pages built closely from the Figma design.',
          'Practised designing for a specific age group and handing a design over to a developer.',
        ],
        linkLabel: 'Open in Figma',
      },
      vi: {
        title: 'EnglishGo — Website học tiếng Anh (UI/UX)',
        subtitle: 'Trang tự học cho học sinh lớp 6–9',
        role: 'Thiết kế UI/UX',
        goal: 'Thiết kế một website học tiếng Anh thân thiện cho học sinh THCS: bài học ngắn, video, ghi chú và bài kiểm tra nhanh, đủ rõ ràng để các em tự học.',
        thinking: [
          'Thiết kế cho một em 12–15 tuổi tự học: bài 5–10 phút, mỗi màn hình chỉ một bước tiếp theo rõ ràng, không thừa thứ gì.',
          'Thiết kế hành trình chính trước (trang chủ → bài học → unit → bài kiểm tra 15 phút), rồi mới làm các phần còn lại.',
          'Xây một bộ design system nhỏ (chữ, màu, ~60 icon) để các trang đồng bộ và dễ bàn giao.',
          'Bàn giao thiết kế cho bạn cùng nhóm lập trình, và giải đáp thắc mắc trong lúc bạn làm.',
        ],
        ai: [],
        outcome: [
          '6 trang responsive được dựng sát với thiết kế Figma.',
          'Rèn kỹ năng thiết kế cho một nhóm tuổi cụ thể và bàn giao thiết kế cho lập trình viên.',
        ],
        linkLabel: 'Mở trong Figma',
      },
    },
  },
  {
    short: 'WorkFlowEnglish',
    start: '2025-11',
    end: '2026-02',
    context: 'side',
    tags: ['Problem Solving', 'User Research', 'Strategy', 'Website Design', 'AI Workflow'],
    tools: ['Claude Code', 'Antigravity IDE', 'Google Workspace'],
    link: '',
    cover: { bg: '#f2f2ef', ink: '#111111' },
    text: {
      en: {
        title: 'WorkFlowEnglish — AI-powered English & IELTS Self-Study',
        subtitle: 'One daily study path across 5 IELTS areas',
        role: 'Learner + Product Owner, built solo',
        goal: 'My IELTS study was scattered: words in a notebook, flashcards in one app, tests on random sites, and no view of my weak question types. Goal: one tool that turns my own vocabulary and mistakes into a daily study path.',
        thinking: [
          'Started from my own problem, then checked it wasn’t just me: interviewed classmates about how they study and where they get stuck.',
          'Found the real gap: people collect words and mistakes but never come back to them. So the core became a loop: save a word → review it at the right time → practise → log mistakes → see progress.',
          'Asked my English teacher to review the learning flow, and reshaped it based on that feedback.',
          'Shipped in 50+ small releases, each fixing one thing my classmates or I struggled with.',
        ],
        ai: [
          'AI gives feedback on Writing and Speaking answers, so practice doesn’t stop when there’s no teacher around.',
          'Built the whole tool with AI coding assistants: I planned the roadmap and tested each release, AI did the coding.',
        ],
        outcome: [
          'Covers all 12 IELTS Reading question types, Listening with dictation, and AI feedback for Writing and Speaking.',
          'Learned to improve from real feedback instead of guessing.',
        ],
        linkLabel: '',
      },
      vi: {
        title: 'WorkFlowEnglish — Tự học tiếng Anh & IELTS cùng AI',
        subtitle: 'Một lộ trình học mỗi ngày cho 5 mảng IELTS',
        role: 'Người học + Product Owner, tự xây',
        goal: 'Việc học IELTS của mình rất rời rạc: từ vựng ở sổ tay, flashcard ở một app, đề thi ở nhiều web khác nhau, và không biết mình yếu dạng câu hỏi nào. Mục tiêu: một công cụ biến chính từ vựng và lỗi sai của mình thành lộ trình học mỗi ngày.',
        thinking: [
          'Bắt đầu từ vấn đề của mình, rồi kiểm tra xem có phải chỉ mình gặp không: phỏng vấn bạn cùng lớp về cách học và chỗ hay bị kẹt.',
          'Tìm ra khoảng trống thật: mọi người ghi từ và ghi lỗi sai nhưng không bao giờ quay lại xem. Vì vậy cốt lõi là một vòng lặp: lưu từ → ôn đúng lúc → luyện tập → ghi lỗi sai → xem tiến bộ.',
          'Nhờ giáo viên tiếng Anh góp ý luồng học, rồi điều chỉnh theo góp ý đó.',
          'Phát hành hơn 50 bản cập nhật nhỏ, mỗi bản giải quyết một điều mình hoặc bạn bè gặp khó.',
        ],
        ai: [
          'AI chấm và góp ý bài Writing, Speaking, để việc luyện tập không bị dừng khi không có giáo viên bên cạnh.',
          'Xây toàn bộ công cụ cùng trợ lý lập trình AI: mình lên lộ trình và kiểm thử từng bản, AI viết code.',
        ],
        outcome: [
          'Có đủ 12 dạng câu hỏi IELTS Reading, Listening kèm nghe chép chính tả, và AI góp ý cho Writing, Speaking.',
          'Học được cách cải tiến dựa trên phản hồi thật thay vì phỏng đoán.',
        ],
        linkLabel: '',
      },
    },
  },
  {
    short: 'SSCS',
    start: '2026-05',
    end: '2026-06',
    context: 'course',
    tags: ['Research', 'Problem Solving', 'Data Analytics', 'Strategy', 'Reporting'],
    tools: ['Antigravity IDE', 'GitHub'],
    link: 'https://github.com/baquan3q-hub/smart-student-classifier',
    cover: { bg: '#1f8a5b', ink: '#f2f2ef' },
    text: {
      en: {
        title: 'SSCS — Smart Student Classifier & Early Warning',
        subtitle: 'Vietnam’s student assessment rules + machine learning',
        role: 'Solo, from idea to a live app',
        goal: 'Teachers classify students by hand under Circular 22/2021 (Vietnam’s student assessment rules). It is slow, easy to get wrong, and only happens at the end of term — too late to help. Goal: classify exactly as the rules say, predict results mid-term, and warn teachers early.',
        thinking: [
          'Read the regulation line by line and turned every rule (score thresholds, absence limit, special cases) into a clear checklist — that became the core of the tool.',
          'Decided the rules always win: if the prediction and the official rules disagree, the rules decide, and the teacher sees why.',
          'Created a practice set of 1,000 students with tricky edge cases on purpose, to test the rules before trusting them.',
          'Designed for teachers, not data scientists: a 0–100 early-warning score with a plain Vietnamese explanation and tips on what the student needs to move up a level.',
        ],
        ai: [
          'Used machine learning to predict end-of-term results from mid-term data, and kept every prediction explainable so teachers can trust it.',
          'Built and launched the app with an AI pair-programmer; I focused on the rules, the test cases and checking the results.',
        ],
        outcome: [
          'Live web app with 8 modules, plus a report and a user manual.',
          'Learned to turn a regulation into business rules — a core BA skill.',
        ],
        linkLabel: 'View on GitHub',
      },
      vi: {
        title: 'SSCS — Phân loại học sinh thông minh & cảnh báo sớm',
        subtitle: 'Quy chế đánh giá học sinh (Thông tư 22) + học máy',
        role: 'Tự làm, từ ý tưởng đến app chạy thật',
        goal: 'Giáo viên xếp loại học sinh thủ công theo Thông tư 22/2021/TT-BGDĐT: chậm, dễ sai, và chỉ làm vào cuối kỳ — khi đã quá muộn để hỗ trợ. Mục tiêu: xếp loại đúng quy chế, dự đoán kết quả từ giữa kỳ và cảnh báo sớm cho giáo viên.',
        thinking: [
          'Đọc kỹ từng điều của Thông tư và chuyển mọi quy định (ngưỡng điểm, giới hạn số buổi nghỉ, trường hợp đặc biệt) thành một bộ quy tắc rõ ràng — đó là lõi của công cụ.',
          'Quyết định quy chế luôn được ưu tiên: nếu dự đoán và quy định chính thức khác nhau thì theo quy định, và giáo viên thấy được lý do.',
          'Tự tạo bộ dữ liệu luyện tập 1.000 học sinh với nhiều trường hợp khó, để kiểm tra bộ quy tắc trước khi tin dùng.',
          'Thiết kế cho giáo viên chứ không phải chuyên gia dữ liệu: điểm cảnh báo 0–100 kèm giải thích bằng tiếng Việt dễ hiểu và gợi ý học sinh cần làm gì để lên mức.',
        ],
        ai: [
          'Dùng học máy để dự đoán kết quả cuối kỳ từ dữ liệu giữa kỳ, và giữ mọi dự đoán có thể giải thích được để giáo viên tin tưởng.',
          'Xây và đưa app lên mạng cùng trợ lý lập trình AI; mình tập trung vào quy tắc, tình huống kiểm thử và kiểm tra kết quả.',
        ],
        outcome: [
          'Web app chạy thật với 8 module, kèm báo cáo và hướng dẫn sử dụng.',
          'Học được cách chuyển một văn bản quy định thành quy tắc nghiệp vụ — kỹ năng cốt lõi của BA.',
        ],
        linkLabel: 'Xem trên GitHub',
      },
    },
  },
  {
    short: 'Truyện mở ra',
    start: '2026-08',
    end: '2026-09',
    context: 'probono',
    tags: ['Research', 'Problem Solving', 'Strategy', 'Website Design', 'Communication'],
    tools: ['Antigravity IDE', 'GitHub'],
    link: 'https://github.com/baquan3q-hub/Khohoclieusotieuhoc',
    extraLinks: [
      {
        href: 'https://tamlygiaoduc.com.vn/ai-ho-tro-sinh-vien-to-chuc-doc-hieu-truyen-lop-4/',
        label: { en: 'Read the article (Vietnamese)', vi: 'Đọc bài báo' },
      },
    ],
    cover: { bg: '#f08bb0', ink: '#111111' },
    text: {
      en: {
        title: 'Truyện mở ra – Điều hay nở hoa',
        subtitle: 'A zero-cost digital library for primary teachers',
        role: 'BA + builder · article co-author',
        goal: 'Primary Education students wanted to share ~86 grade-4 reading materials (videos, podcasts, worksheets, scripts). The files were too heavy for free storage, and the budget was 0 VND.',
        thinking: [
          'Before building anything, measured the size of each type of material: videos were most of the weight.',
          'Key decision: put videos and audio on YouTube and embed them, so the site only stores links and descriptions. That is what made 0 VND possible.',
          'Said no to scope creep: this is a resource library, not a full learning platform.',
          'Made it ready to hand over: added admin roles and a moderated community so the team can run it without me.',
        ],
        ai: [
          'Made a quick prototype with AI to show the team and agree on the idea before building the real site.',
          'Built the final site with an AI coding tool, then handed it over to the team.',
        ],
        outcome: [
          'In the press: co-authored “AI supports students in organising Grade 4 story reading comprehension” in the Psychology – Education e-Journal (22 Dec 2026), drawing on a survey of 66 Primary Education students.',
          'A free-to-run website: 0 VND hosting.',
          '~86 materials organised by lesson and purpose; the team manages the content themselves.',
        ],
        linkLabel: 'View on GitHub',
      },
      vi: {
        title: 'Truyện mở ra – Điều hay nở hoa',
        subtitle: 'Kho học liệu số miễn phí cho giáo viên tiểu học',
        role: 'BA + người xây dựng · đồng tác giả bài báo',
        goal: 'Các bạn sinh viên ngành Giáo dục Tiểu học muốn chia sẻ ~86 học liệu đọc lớp 4 (video, podcast, phiếu học tập, kịch bản). Dung lượng quá lớn so với các gói lưu trữ miễn phí, trong khi ngân sách là 0 đồng.',
        thinking: [
          'Trước khi làm gì, đo dung lượng của từng loại học liệu: video chiếm phần lớn.',
          'Quyết định then chốt: đưa video và audio lên YouTube rồi nhúng vào, để website chỉ lưu đường link và mô tả. Nhờ vậy mới đạt được chi phí 0 đồng.',
          'Nói “không” với việc phình phạm vi: đây là kho học liệu, không phải một nền tảng học tập đầy đủ.',
          'Chuẩn bị để bàn giao: thêm vai trò quản trị và khu cộng đồng có kiểm duyệt để nhóm tự vận hành mà không cần mình.',
        ],
        ai: [
          'Làm nhanh một bản mẫu bằng AI để nhóm xem và thống nhất ý tưởng trước khi làm bản thật.',
          'Xây website hoàn chỉnh bằng công cụ lập trình AI, rồi bàn giao cho nhóm.',
        ],
        outcome: [
          'Được lên báo: đồng tác giả bài “AI hỗ trợ sinh viên tổ chức đọc hiểu truyện lớp 4” trên Tạp chí điện tử Tâm lý – Giáo dục (22/12/2026), dựa trên khảo sát 66 sinh viên ngành Giáo dục Tiểu học.',
          'Website vận hành miễn phí: 0 đồng chi phí lưu trữ.',
          '~86 học liệu được sắp xếp theo bài học và mục đích; nhóm tự quản lý nội dung.',
        ],
        linkLabel: 'Xem trên GitHub',
      },
    },
  },
  {
    short: '3D Product Story - Web & Video',
    start: '2026-11',
    end: '2026-12',
    context: 'work',
    tags: ['Strategy', 'Problem Solving', 'Writing', 'Website Design', 'Video Editing'],
    tools: ['Claude Code', 'GitHub', 'Vercel'],
    link: 'https://ischoolbus-cityschoolbus.vercel.app', // not shown: parts carry the links
    cover: { bg: '#e31b23', ink: '#ffffff' },
    text: {
      en: {
        title: 'AI-built 3D web tours & narrated videos for iSchoolBus + SchoolCare',
        subtitle: 'Two interactive 3D stories: one school day at a booth, and one day of a city-wide school bus service',
        role: 'Product Owner + scriptwriter',
        goal: 'People meeting iSchoolBus and SchoolCare for the first time need to see quickly how they work in real life — who does what, who gets notified, and how the parts connect. A feature list does not show that; a short visit or a pitch meeting leaves only a few minutes.',
        thinking: [
          'Told one day instead of listing features. Every step answers three questions: what happens, who gets notified, who acts next.',
          'Designed for people who arrive mid-way and for the presenter: a laptop control panel drives the TV, and if nobody touches it for 60 seconds, the TV plays by itself.',
          'Content with an owner: my manager edited the narration in a Word file without touching code; I merged each change and exported the final record.',
          'No over-claiming: numbers checked with the product team, optional features always marked optional, and a script scans every build for banned words and names before it goes online.',
        ],
        ai: [
          'Built with Claude Code from one shared script per project, so the web tour, the narrated MP4 video and the Word script never drift apart.',
          'Generated street details in Blender with Python, recorded narration with Gemini TTS and checked every line with Whisper speech-to-text.',
          'Automatic checks before every update (40+ and 36), so the demos do not break on the day.',
        ],
        outcome: [
          'Two live 3D demos and narrated videos, deployed from GitHub to Vercel.',
          'Every feedback round had a working version to try, from script to final film.',
        ],
        linkLabel: 'Open',
      },
      vi: {
        title: 'Web 3D tương tác & video thuyết minh làm cùng AI cho iSchoolBus + SchoolCare',
        subtitle: 'Hai câu chuyện 3D tương tác: một ngày ở trường tại gian hàng, và một ngày của dịch vụ xe đưa đón học sinh trong đô thị',
        role: 'Product Owner + viết kịch bản',
        goal: 'Người lần đầu biết tới iSchoolBus và SchoolCare cần thấy nhanh hai sản phẩm chạy thế nào ngoài đời: ai làm gì, ai được báo, các phần nối với nhau ra sao. Danh sách tính năng không cho thấy điều đó, mà một lần ghé gian hàng hay một buổi gặp chỉ có vài phút.',
        thinking: [
          'Kể một ngày thay vì liệt kê tính năng. Mỗi bước trả lời 3 câu: chuyện gì xảy ra, ai được báo, ai làm tiếp.',
          'Thiết kế cho người đến giữa chừng và cho người thuyết minh: bảng điều khiển trên laptop điều khiển TV, 60 giây không ai bấm thì TV tự chạy.',
          'Nội dung có người duyệt: sếp sửa lời đọc trong file Word, không cần đọc code; mình đối chiếu từng chỗ sửa và xuất bản ghi nhận cuối.',
          'Không nói quá: số liệu đối chiếu với đội sản phẩm, tính năng tùy chọn luôn ghi rõ, và một script quét mọi bản build tìm từ cấm và tên riêng trước khi đưa lên mạng.',
        ],
        ai: [
          'Dùng Claude Code, mỗi dự án đi từ một kịch bản chung, nên web 3D, video MP4 có thuyết minh và file Word kịch bản không lệch nhau.',
          'Dựng chi tiết phố trong Blender bằng Python, thu giọng bằng Gemini TTS và kiểm từng câu bằng Whisper.',
          'Kiểm tra tự động trước mỗi lần cập nhật (hơn 40 mục và 36 mục), để bản demo không lỗi vào ngày dùng.',
        ],
        outcome: [
          'Hai bản demo 3D chạy thật và video thuyết minh, đưa lên Vercel từ GitHub.',
          'Vòng góp ý nào cũng có một bản chạy được để thử, từ kịch bản đến phim cuối.',
        ],
        linkLabel: 'Mở',
      },
    },
    parts: [
      {
        name: 'A Day with Quan',
        start: '2026-11',
        end: '2026-12',
        photos: 'A Day with Quan',
        links: {
          web: 'https://liberal-a-day-with-quan.vercel.app',
          git: 'https://github.com/baquan3q-hub/liberal-a-day-with-quan',
          video: 'https://drive.google.com/file/d/1qRERqWqyzMI_okbShnhCEephU1Q2Z8V6/view?usp=sharing',
        },
        text: {
          en: {
            subtitle: 'An interactive booth story: one school day with iSchoolBus + SchoolCare',
            points: [
              'Booth visitors stay only 1–3 minutes, arrive mid-way, and the booth is noisy.',
              'One school day in 17 steps and 8 chapters; every step makes sense on its own.',
              'A looping video built from the same script; 40+ automatic checks compare the control panel with the TV.',
            ],
          },
          vi: {
            subtitle: 'Câu chuyện tương tác tại gian hàng: một ngày ở trường với iSchoolBus + SchoolCare',
            points: [
              'Khách ghé gian hàng chỉ dừng 1–3 phút, thường đến giữa chừng, không gian ồn.',
              'Một ngày ở trường gồm 17 bước trong 8 chương; bước nào cũng tự hiểu được.',
              'Video chạy lặp dựng từ cùng kịch bản; hơn 40 bài kiểm tra tự động so bảng điều khiển với màn TV.',
            ],
          },
        },
      },
      {
        name: 'City SchoolBus',
        start: '2026-12',
        end: '2026-12',
        photos: 'City SchoolBus',
        links: {
          web: 'https://ischoolbus-cityschoolbus.vercel.app',
          git: 'https://github.com/baquan3q-hub/iSchoolBus_CityBus_Introduce',
          video: 'https://drive.google.com/file/d/1YthFCH2UCL6sYCRDT3ii8ke6QqT0jJnU/view?usp=sharing',
        },
        text: {
          en: {
            subtitle: 'One day of a city-wide school bus service, from registration to drop-off',
            points: [
              'Many schools, routes and parties: parents, students, bus monitors and drivers, schools, bus operators, the operations centre and the authorities. 24 steps in 6 chapters, 7 roles.',
              'Five ways to view one map (process, by role, 12 scenarios, 6 setup steps, free explore); viewers can orbit and zoom while the tour keeps playing.',
              '26 low-poly street models made in Blender with Python; a 5-minute 1080p narrated video with subtitles; first load on a mid-range phone cut from about 43 s to about 12 s by compressing the 3D models.',
            ],
          },
          vi: {
            subtitle: 'Một ngày của dịch vụ xe đưa đón học sinh trong đô thị, từ đăng ký tới lúc về nhà',
            points: [
              'Nhiều trường, nhiều tuyến, nhiều bên: phụ huynh, học sinh, giám sinh và tài xế, nhà trường, nhà xe, trung tâm điều hành, cơ quan quản lý. 24 bước trong 6 chương, 7 vai trò.',
              '5 cách xem trên một bản đồ (quy trình, theo vai, 12 tình huống, 6 bước thiết lập, khám phá tự do); người xem xoay, phóng camera khi tour vẫn chạy.',
              '26 mẫu chi tiết phố low-poly dựng trong Blender bằng Python; video thuyết minh 5 phút, 1080p, có phụ đề; thời gian mở trên điện thoại tầm trung giảm từ khoảng 43 giây xuống khoảng 12 giây nhờ nén mô hình 3D.',
            ],
          },
        },
      },
    ],
  },
]
