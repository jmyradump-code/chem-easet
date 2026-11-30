import { ChemistryQuestion, ChemistryTopic } from './chemistryTypes';
import { MODULES_1_TO_6 } from './topicsModules1to6';
import { MODULES_7_TO_13 } from './topicsModules7to13';

export type { QuestionType, QuestionKind, ChemistryQuestion, TopicLevel, ChemistryTopic } from './chemistryTypes';

export const CHEMISTRY_TOPICS: ChemistryTopic[] = [
  ...MODULES_1_TO_6,
  ...MODULES_7_TO_13,
];

// Deterministic date-seeded Daily Puzzle generator pulling across ALL 13 active modules
export function getDailyPuzzleQuestions(
  dateStr: string,
  salt = 0
): { topicTitle: string; question: ChemistryQuestion }[] {
  const pool: { topicTitle: string; question: ChemistryQuestion }[] = [];
  for (const t of CHEMISTRY_TOPICS) {
    for (const lvl of t.levels) {
      for (const q of lvl.questions) {
        pool.push({ topicTitle: t.shortTitle, question: q });
      }
    }
  }

  let seed = salt * 9973;
  for (let i = 0; i < dateStr.length; i++) {
    seed = (seed * 31 + dateStr.charCodeAt(i)) >>> 0;
  }

  const nextRand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  const copy = [...pool];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(nextRand() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }

  const picked: { topicTitle: string; question: ChemistryQuestion }[] = [];
  const usedTopics = new Set<string>();
  for (const item of copy) {
    if (!usedTopics.has(item.topicTitle)) {
      picked.push(item);
      usedTopics.add(item.topicTitle);
    }
    if (picked.length === 5) break;
  }

  return picked;
}
