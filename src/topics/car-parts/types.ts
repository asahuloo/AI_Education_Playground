import type { Localized } from '../../types';

export const text = (en: string, zh: string): Localized => ({
  en,
  'zh-TW': zh,
});
export type PartId =
  | 'engine'
  | 'suspension'
  | 'brakes'
  | 'transmission'
  | 'wheels'
  | 'steering'
  | 'battery'
  | 'cooling';
export type CarPart = {
  id: PartId;
  color: string;
  name: Localized;
  purpose: Localized;
  location: Localized;
  introduction: Localized;
  analogy: Localized;
  steps: { title: Localized; body: Localized }[];
  takeaway: Localized;
  question: Localized;
  options: Localized[];
  answer: number;
  explanation: Localized;
  related: PartId[];
  anchor: [number, number, number];
};
