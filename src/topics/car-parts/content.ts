import type { Subject } from '../../types';

export const subject: Subject = {
  id: 'car-parts',
  name: { en: 'Car Parts Explained', 'zh-TW': '汽車零件解密' },
  eyebrow: 'UNDER THE HOOD',
  description: {
    en: 'A little car, a closer look. Discover what makes it go.',
    'zh-TW': '轉動小車、探索零件，發現汽車運作的秘密。',
  },
  tags: [
    { en: '3D exploration', 'zh-TW': '3D 探索' },
    { en: 'Everyday engineering', 'zh-TW': '生活工程' },
  ],
  lesson: { en: 'The little garage', 'zh-TW': '小小汽車工作室' },
  lessonDescription: {
    en: 'Explore eight essential car systems.',
    'zh-TW': '探索八個基本汽車系統。',
  },
  question: {
    en: 'How do the parts work together?',
    'zh-TW': '各個零件如何一起運作？',
  },
  lessonCount: 8,
  keywords:
    'car auto vehicle engine suspension brakes transmission wheels tires steering battery cooling radiator 汽車 引擎 懸吊 煞車 變速箱 車輪 輪胎 轉向 電瓶 冷卻 水箱',
};
