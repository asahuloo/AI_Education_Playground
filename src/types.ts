export type Language = 'zh-TW' | 'en';
export type SubjectId =
  'physics' | 'linear-algebra' | 'geography' | 'car-parts';
export type Localized = Record<Language, string>;
export type Subject = {
  id: SubjectId;
  name: Localized;
  eyebrow: string;
  description: Localized;
  tags: Localized[];
  lesson: Localized;
  lessonDescription: Localized;
  question: Localized;
  keywords: string;
  lessonCount?: number;
};
