export type Language = 'zh-TW' | 'en';
export type SubjectId = 'physics' | 'linear-algebra' | 'geography';
export type Localized = Record<Language, string>;
export const copy = {
  'zh-TW': {
    brand: '學習遊樂場',
    explore: '探索科目',
    how: '如何使用',
    forTeachers: '為好奇心，留一個位置',
    title: ['把世界帶進教室，', '把好奇變成學習。'],
    intro: '讓抽象的知識，變成看得見、玩得到的體驗。',
    intro2: '從一個小小的探索，開始一堂不一樣的課。',
    heroButton: '開始探索',
    heroNote: '免費使用・免登入・為教學而生',
    sticker: '動手試試，原來如此！',
    search: '今天想探索什麼？搜尋科目或教材…',
    searchLabel: '搜尋科目與教材',
    clear: '清除搜尋',
    sectionTag: '一個科目，無限種可能',
    section: '下一堂課，從哪裡開始？',
    sectionDescription: '選一個科目，讓學習動起來。',
    all: '全部科目',
    count: '個互動教材',
    enter: '探索教材',
    noResults: '還沒找到這個主題',
    noResultsBody: '試試「物理」、「向量」或「地理」，一起探索新的可能。',
    reset: '顯示所有科目',
    tipTitle: '少一點講解，多一點「我懂了！」',
    tipBody:
      '投影到大螢幕，邀請學生先猜想、再操作、一起發現。每個互動，都是討論的起點。',
    steps: ['選擇科目', '打開互動教材', '一起探索與討論'],
    footer: '讓每一間教室，都有發現的快樂。',
    made: 'Made for curious minds.',
    back: '返回科目首頁',
    lesson: '互動實驗',
    start: '開啟互動實驗',
    close: '關閉實驗',
    classroom: '教室小提問',
    resetExperiment: '重新開始',
    language: '切換語言',
    results: '搜尋結果',
    lessonLabel: '教材',
  },
  en: {
    brand: 'Learning Playground',
    explore: 'Explore subjects',
    how: 'How it works',
    forTeachers: 'A little room for curiosity',
    title: ['Bring the world to class.', 'Let curiosity take over.'],
    intro: 'Turn abstract ideas into things you can see, touch, and try.',
    intro2: 'A little exploration. A whole new kind of lesson.',
    heroButton: 'Start exploring',
    heroNote: 'Free to use · No sign-up · Made for teaching',
    sticker: 'Try it. See it. Get it!',
    search: 'What are you curious about? Find a subject or lesson…',
    searchLabel: 'Search subjects and lessons',
    clear: 'Clear search',
    sectionTag: 'One subject. Endless possibilities.',
    section: 'Where will your next lesson begin?',
    sectionDescription: 'Pick a subject. Bring learning to life.',
    all: 'All subjects',
    count: 'interactive lesson',
    enter: 'Explore lessons',
    noResults: 'A new curiosity, still to come',
    noResultsBody:
      'Try “physics”, “vectors”, or “geography” to find an experiment.',
    reset: 'Show all subjects',
    tipTitle: 'Less explaining. More “I get it!”',
    tipBody:
      'Share your screen. Invite students to predict, experiment, and discover together. Every interaction starts a conversation.',
    steps: ['Pick a subject', 'Open an experiment', 'Explore together'],
    footer: 'A little joy of discovery. In every classroom.',
    made: 'Made for curious minds.',
    back: 'Back to subjects',
    lesson: 'Interactive experiment',
    start: 'Open experiment',
    close: 'Close experiment',
    classroom: 'A question for your class',
    resetExperiment: 'Start over',
    language: 'Change language',
    results: 'Search results',
    lessonLabel: 'Lesson',
  },
};
export const subjects: {
  id: SubjectId;
  name: Localized;
  eyebrow: string;
  description: Localized;
  tags: Localized[];
  lesson: Localized;
  lessonDescription: Localized;
  question: Localized;
  keywords: string;
}[] = [
  {
    id: 'physics',
    name: { 'zh-TW': '物理', en: 'Physics' },
    eyebrow: 'PHYSICS',
    description: {
      'zh-TW': '推一下、拉一下，發現世界運作的秘密。',
      en: 'Push, pull, and discover what makes our world move.',
    },
    tags: [
      { 'zh-TW': '力與運動', en: 'Motion' },
      { 'zh-TW': '拋體運動', en: 'Projectiles' },
    ],
    lesson: { 'zh-TW': '拋物線實驗室', en: 'The projectile lab' },
    lessonDescription: {
      'zh-TW': '改變發射角度與速度，看看小球會落在哪裡。',
      en: 'Change the angle and speed. Predict where the ball will land.',
    },
    question: {
      'zh-TW': '速度相同時，哪一個發射角度能讓小球飛得最遠？為什麼？',
      en: 'At the same speed, which launch angle gives the greatest range? Why?',
    },
    keywords: 'gravity projectile velocity angle 重力 速度 角度 拋物線',
  },
  {
    id: 'linear-algebra',
    name: { 'zh-TW': '線性代數', en: 'Linear algebra' },
    eyebrow: 'LINEAR ALGEBRA',
    description: {
      'zh-TW': '讓向量和矩陣，從紙上跳進你的眼前。',
      en: 'Watch vectors and matrices jump off the page.',
    },
    tags: [
      { 'zh-TW': '向量', en: 'Vectors' },
      { 'zh-TW': '線性變換', en: 'Transformations' },
    ],
    lesson: { 'zh-TW': '看見線性變換', en: 'See a linear transformation' },
    lessonDescription: {
      'zh-TW': '調整矩陣，觀察向量與單位正方形如何變形。',
      en: 'Adjust a matrix and see how it changes a vector and a unit square.',
    },
    question: {
      'zh-TW': '當行列式變成 0 時，正方形會變成什麼形狀？',
      en: 'What happens to the square when the determinant becomes zero?',
    },
    keywords: 'matrix vector determinant 矩陣 行列式 變形',
  },
  {
    id: 'geography',
    name: { 'zh-TW': '地理', en: 'Geography' },
    eyebrow: 'GEOGRAPHY',
    description: {
      'zh-TW': '轉動地球，展開一場不必出門的冒險。',
      en: 'Spin a new perspective on the planet we call home.',
    },
    tags: [
      { 'zh-TW': '經緯度', en: 'Coordinates' },
      { 'zh-TW': '世界探索', en: 'Our world' },
    ],
    lesson: { 'zh-TW': '地球座標探險', en: 'Find your place on Earth' },
    lessonDescription: {
      'zh-TW': '移動經緯度，認識半球與世界城市的位置。',
      en: 'Move across latitudes and longitudes to locate cities and hemispheres.',
    },
    question: {
      'zh-TW': '同一個緯度上的城市，也會有完全相同的氣候嗎？',
      en: 'Do cities at the same latitude always have the same climate?',
    },
    keywords: 'latitude longitude globe earth map 經度 緯度 地球 地圖 半球',
  },
];
