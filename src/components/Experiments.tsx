import { lazy } from 'react';
import type { Language, SubjectId } from '../types';

const experiments = {
  physics: lazy(() => import('../topics/physics/Experiment')),
  'linear-algebra': lazy(() => import('../topics/linear-algebra/Experiment')),
  geography: lazy(() => import('../topics/geography/Experiment')),
};
export default function Experiment({
  subject,
  language,
}: {
  subject: SubjectId;
  language: Language;
}) {
  if (subject === 'car-parts') return null;
  const TopicExperiment = experiments[subject];
  return <TopicExperiment en={language === 'en'} />;
}
