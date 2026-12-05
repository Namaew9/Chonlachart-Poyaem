import type {
  ColorThemeOption,
  LearningModule,
  ProblemItem,
  ShowcaseItem,
  UserRecord,
} from '../types';

export const HERO_IMAGE_URL = '/src/assets/images/hero_phichai_innolab_1796487124837.jpg';

export function simpleHash(str: string): string {
  let hash = 5381;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) + hash + str.charCodeAt(i);
  }
  return 'h_' + (hash >>> 0).toString(16);
}

export const INITIAL_USERS: UserRecord[] = [
  {
    email: 'student@phichai.ac.th',
    passwordHash: simpleHash('123456'),
    name: 'น้องนนท์ ม.2',
    role: 'นักเรียน',
  },
  {
    email: 'teacher@phichai.ac.th',
    passwordHash: simpleHash('123456'),
    name: 'ครูพิชัย',
    role: 'คุณครู',
  },
];

export const INITIAL_PROBLEMS: ProblemItem[] = [
  {
    id: 1,
    title: 'ขยะพลาสติกและเศษใบไม้ล้นถังในโรงเรียนช่วงบ่าย',
    category: 'สิ่งแวดล้อม',
    location: 'โรงอาหารและลานกิจกรรม',
    status: 'solved',
    urgency: 'สูง',
    desc: 'หลังพักกลางวันมักมีขวดน้ำพลาสติกล้นถัง และนักเรียนบางส่วนแยกขยะไม่ถูกประเภท ทำให้แม่บ้านจัดการยาก',
    affected: 'นักเรียนและเจ้าหน้าที่ดูแลความสะอาด',
    recommendedLearnId: 2,
    challengeCount: 3,
  },
  {
    id: 2,
    title: 'ผู้สูงอายุที่อยู่บ้านลำพังมักลืมรับประทานยาตามเวลา',
    category: 'สุขภาพ/ผู้สูงอายุ',
    location: 'ชุมชนใกล้โรงเรียน (ต.ในเมือง)',
    status: 'solved',
    urgency: 'สูงมาก',
    desc: 'ผู้สูงอายุหลายท่านอาศัยอยู่คนเดียวช่วงกลางวันเพราะลูกหลานไปทำงาน ทำให้กินยาไม่ตรงเวลาหรือกินซ้ำซ้อน',
    affected: 'ผู้สูงอายุโรคเรื้อรังและครอบครัว',
    recommendedLearnId: 2,
    challengeCount: 2,
  },
  {
    id: 3,
    title: 'แปลงผักเกษตรพอเพียงขาดน้ำในช่วงวันหยุดเสาร์-อาทิตย์',
    category: 'เกษตรอัจฉริยะ',
    location: 'แปลงเกษตรโรงเรียน',
    status: 'progress',
    urgency: 'ปานกลาง',
    desc: 'ช่วงวันหยุดยาวไม่มีคนมารดน้ำผัก ทำให้ต้นกล้าเหี่ยวเฉาและผลผลิตลดลง โดยเฉพาะช่วงฤดูแล้ง',
    affected: 'กลุ่มเกษตรนักเรียนและโรงอาหาร',
    recommendedLearnId: 2,
    challengeCount: 1,
  },
  {
    id: 4,
    title: 'จุดอับสายตาบริเวณทางม้าลายหน้าโรงเรียนช่วงเช้า',
    category: 'ความปลอดภัย',
    location: 'ประตูหน้าโรงเรียน',
    status: 'open',
    urgency: 'สูงมาก',
    desc: 'ช่วง 07.30 น. มีรถจอดส่งนักเรียนหนาแน่น บดบังทัศนวิสัยของผู้ขับขี่ที่กำลังวิ่งผ่านทางม้าลาย',
    affected: 'นักเรียนที่เดินข้ามถนนและผู้ปกครอง',
    recommendedLearnId: 3,
    challengeCount: 0,
  },
];

export const INITIAL_LEARNING_MODULES: LearningModule[] = [
  {
    id: 1,
    title: 'Design Thinking 101: เปลี่ยนเรื่องบ่นในชุมชนให้เป็นนวัตกรรม',
    category: 'Design Thinking',
    level: 'เริ่มต้น',
    duration: '20 นาที',
    color: 'from-amber-600 to-orange-700',
    summary:
      'เรียนรู้วิธีการลงพื้นที่สัมภาษณ์คนในชุมชน การจับประเด็นปัญหาที่แท้จริง และการระดมสมองหาไอเดียแปลกใหม่',
    steps: [
      '1. Empathize: วิธีตั้งคำถามสัมภาษณ์',
      '2. Define: สรุป Pain Point ให้ชัด',
      '3. Ideate: เทคนิค Crazy 8s',
      '4. Prototype: สร้างแบบจำลองอย่างง่าย',
    ],
  },
  {
    id: 2,
    title: 'เริ่มต้นสร้างอุปกรณ์อัจฉริยะด้วย Micro:bit & เซ็นเซอร์',
    category: 'IoT & Coding',
    level: 'เริ่มต้น - กลาง',
    duration: '35 นาที',
    color: 'from-blue-600 to-indigo-700',
    summary:
      'สอนต่อวงจรและเขียนโค้ดแบบลากวางเพื่ออ่านค่าเซ็นเซอร์ความชื้น เซ็นเซอร์วัดระยะ และสั่งงานเสียงแจ้งเตือน',
    steps: [
      '1. รู้จักบอร์ด Micro:bit',
      '2. ใช้ Ultrasonic Sensor วัดระยะ',
      '3. ใช้ Soil Moisture Sensor วัดความชื้นดิน',
      '4. เชื่อมต่อ Servo Motor เปิด-ปิดกลไก',
    ],
  },
  {
    id: 3,
    title: 'สร้าง AI แยกภาพและตรวจจับความเสี่ยงด้วย Teachable Machine',
    category: 'AI & Digital',
    level: 'กลาง',
    duration: '25 นาที',
    color: 'from-violet-600 to-purple-700',
    summary:
      'ฝึกสอนโมเดล AI ด้วยตัวเองโดยไม่ต้องเขียนโค้ดซับซ้อน เช่น AI แยกขวดพลาสติก หรือ AI แจ้งเตือนรถในจุดอับสายตา',
    steps: [
      '1. เตรียมชุดภาพถ่าย Dataset',
      '2. เทรนโมเดลผ่านเว็บ Teachable Machine',
      '3. ทดสอบผ่านกล้องเว็บแคม',
      '4. นำโมเดลไปเชื่อมต่อกับเว็บหรือบอร์ด',
    ],
  },
  {
    id: 4,
    title: 'ออกแบบชิ้นงานต้นแบบ 3 มิติด้วย Tinkercad',
    category: 'Prototyping',
    level: 'เริ่มต้น',
    duration: '30 นาที',
    color: 'from-emerald-600 to-teal-700',
    summary:
      'พื้นฐานการออกแบบกล่องใส่แผงวงจรและชิ้นส่วนเครื่องกล 3 มิติ เพื่อนำไปพิมพ์ด้วยเครื่องพิมพ์ 3D Printer',
    steps: [
      '1. พื้นฐานรูปทรงเรขาคณิต',
      '2. การเจาะรูและเว้นช่องสายไฟ',
      '3. การวัดขนาดจริง',
      '4. ส่งออกไฟล์ .STL เพื่อพิมพ์ 3D',
    ],
  },
];

export const INITIAL_SHOWCASES: ShowcaseItem[] = [
  {
    id: 1,
    title: 'Smart Bin: ถังขยะแยกประเภทอัจฉริยะแจ้งเตือนเต็ม',
    team: 'ทีม Eco-Maker (นักเรียนชั้น ม.2)',
    year: '2569',
    problemId: 1,
    problemTitle: 'ขยะพลาสติกและเศษใบไม้ล้นถังในโรงเรียน',
    tags: ['Micro:bit', 'AI Vision', 'สิ่งแวดล้อม'],
    color: 'from-emerald-600 to-teal-800',
    likes: 42,
    concept:
      'ใช้กล้องเว็บแคมร่วมกับ AI ตรวจจับขวดพลาสติกและเปิดฝาถังให้ถูกช่องอัตโนมัติ พร้อม Ultrasonic วัดระดับขยะส่งแจ้งเตือนแม่บ้านเมื่อใกล้เต็ม',
    impact: 'ทดลองตั้งหน้าโรงอาหาร 2 สัปดาห์ ช่วยลดการทิ้งขยะผิดประเภทได้กว่า 75%',
    mediaUrl: '',
    imageUrl: '/src/assets/images/showcase_smart_bin_1796487123721.jpg',
  },
  {
    id: 2,
    title: 'CareElder: กล่องยาอัจฉริยะเตือนกินยาสำหรับผู้สูงอายุ',
    team: 'ทีมห่วงใยรัก (นักเรียนชั้น ม.3)',
    year: '2568',
    problemId: 2,
    problemTitle: 'ผู้สูงอายุที่อยู่บ้านลำพังมักลืมรับประทานยา',
    tags: ['IoT', 'Buzzer', 'ผู้สูงอายุ'],
    color: 'from-rose-600 to-orange-700',
    likes: 58,
    concept:
      'กล่องยาแบ่งช่องเช้า-กลางวัน-เย็น มีไฟ LED กระพริบและเสียงเรียกเมื่อถึงเวลา หากยังไม่หยิบยาภายใน 15 นาที ระบบจะส่งแจ้งเตือนไปยังมือถือลูกหลาน',
    impact: 'นำไปมอบให้ผู้สูงอายุในชุมชนทดลองใช้ 3 ครัวเรือน ผู้ใช้งานพึงพอใจมาก',
    mediaUrl: '',
    imageUrl: '/src/assets/images/showcase_care_elder_1796487124231.jpg',
  },
  {
    id: 3,
    title: 'Solar Smart Farm: ระบบรดน้ำผักอัตโนมัติพลังงานแสงอาทิตย์',
    team: 'ทีมเกษตรยุคใหม่ (นักเรียนชั้น ม.1)',
    year: '2568',
    problemId: 3,
    problemTitle: 'แปลงผักขาดน้ำช่วงวันหยุดเสาร์-อาทิตย์',
    tags: ['Solar Cell', 'Sensor', 'เกษตร'],
    color: 'from-lime-600 to-green-800',
    likes: 31,
    concept:
      'ใช้เซ็นเซอร์วัดความชื้นในดินควบคุมปั๊มน้ำขนาดเล็กโดยใช้ไฟจากแผงโซลาร์เซลล์ ไม่ต้องเดินสายไฟไปยังแปลงผัก',
    impact: 'ต้นผักเจริญเติบโตสม่ำเสมอแม้ในช่วงปิดเทอมสั้น',
    mediaUrl: '',
    imageUrl: '/src/assets/images/showcase_solar_farm_1796487124153.jpg',
  },
];

export const PRESET_TAGS = [
  'Micro:bit',
  'Arduino',
  'AI Vision',
  'IoT',
  'Solar Cell',
  '3D Print',
  'สิ่งแวดล้อม',
  'เกษตร',
];

export const COLOR_THEMES: ColorThemeOption[] = [
  {
    id: 'emerald',
    label: 'เขียวมรกต',
    gradientClass: 'from-emerald-600 to-teal-800',
    previewBg: 'bg-gradient-to-br from-emerald-600 to-teal-800',
  },
  {
    id: 'blue',
    label: 'น้ำเงินอินโน',
    gradientClass: 'from-blue-600 to-indigo-800',
    previewBg: 'bg-gradient-to-br from-blue-600 to-indigo-800',
  },
  {
    id: 'rose',
    label: 'ส้มอมชมพู',
    gradientClass: 'from-rose-600 to-orange-700',
    previewBg: 'bg-gradient-to-br from-rose-600 to-orange-700',
  },
  {
    id: 'violet',
    label: 'ม่วงครีเอทีฟ',
    gradientClass: 'from-violet-600 to-purple-800',
    previewBg: 'bg-gradient-to-br from-violet-600 to-purple-800',
  },
  {
    id: 'amber',
    label: 'เหลืองอำพัน',
    gradientClass: 'from-amber-600 to-orange-700',
    previewBg: 'bg-gradient-to-br from-amber-600 to-orange-700',
  },
];
