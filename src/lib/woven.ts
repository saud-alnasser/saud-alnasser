// What the cloth says in words, in both languages. The Arabic is an agent's
// draft until Saud has read it.
import type { Locale } from './i18n';

const en = {
  explain:
    'The cloth is the record. Each thread down it is a technology, each band across it is a project, and a pattern shows where they meet.',
  invite: 'Pick the threads your team works with, and the next band is woven for you.',
  yours: 'Your team',
  bands: 'Projects on the cloth',
  selfStudy: 'Self-study',
  picked: 'Threads you picked',
  meet: 'Together in',
  runs: 'Runs through',
  apart: 'No one project holds all of these yet.',
  studied: 'Learned in self-study, and in no project here yet.',
  clear: 'Let go',
  sampler: 'A sampler is the cloth a weaver keeps to show every pattern they know. Each colour is one kind of work.',
  draft: 'The draft',
  draftText:
    'Weavers call the written instructions for a cloth its draft. This site began as one: Saud wrote what it should be and the rules it had to keep, and an AI agent wove it from the record. A project added to the record weaves its own band.',
  draftLink: 'AEP, the protocol it was made with',
};

const ar: typeof en = {
  explain: 'هذا النسيج هو السجل. كل خيط طولي فيه تقنية، وكل شريط عرضي مشروع، ويظهر النقش حيث يلتقيان.',
  invite: 'اختر الخيوط التي يعمل بها فريقك، فيُنسج الشريط التالي لك.',
  yours: 'فريقك',
  bands: 'المشاريع على النسيج',
  selfStudy: 'التعلم الذاتي',
  picked: 'الخيوط التي اخترتها',
  meet: 'تجتمع في',
  runs: 'يمتد في',
  apart: 'لا يجمعها كلها مشروع واحد بعد.',
  studied: 'من التعلم الذاتي، ولم يظهر في مشروع هنا بعد.',
  clear: 'إفلات',
  sampler: 'يحتفظ النسّاج بقطعة تجمع كل نقش يعرفه، وهذه هي. وكل لون نوع واحد من العمل.',
  draft: 'المخطط',
  draftText:
    'يسمّي النسّاجون التعليمات المكتوبة للنسيج مخططًا، وهكذا بدأ هذا الموقع: كتب سعود ما ينبغي أن يكون عليه والقواعد التي يلتزم بها، ونسجه وكيل ذكاء اصطناعي من السجل. وكل مشروع يُضاف إلى السجل ينسج شريطه بنفسه.',
  draftLink: 'AEP، البروتوكول الذي بُني به',
};

export const woven: Record<Locale, typeof en> = { en, ar };
