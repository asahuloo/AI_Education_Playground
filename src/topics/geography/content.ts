import type { Subject } from '../../types';

export const subject: Subject = {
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
};
