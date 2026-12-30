import type { Subject } from '../../types';

export const subject: Subject = {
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
};
