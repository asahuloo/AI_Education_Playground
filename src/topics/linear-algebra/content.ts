import type { Subject } from '../../types';

export const subject: Subject = {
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
};
