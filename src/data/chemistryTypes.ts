export type QuestionType = 'mcq' | 'numeric';
export type QuestionKind = 'Problem-Solving' | 'Conceptual' | 'Practical Lab';

export interface ChemistryQuestion {
  id: string;
  type: QuestionType;
  kind: QuestionKind;
  prompt: string;
  options?: string[];
  correctIndex?: number;
  numericAnswer?: number;
  numericUnit?: string;
  tolerance?: number;
  hint: string;
  formulaUsed: string;
  explanation: string;
}

export interface TopicLevel {
  levelNumber: number; // 1, 2, 3
  title: string;
  subtitle: string;
  questions: ChemistryQuestion[];
}

export interface ChemistryTopic {
  id: string;
  moduleTag: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  accentColor: 'teal' | 'coral' | 'sky' | 'amber' | 'lavender' | 'emerald' | 'rose' | 'indigo' | 'orange';
  iconKey:
    | 'shield'
    | 'ruler'
    | 'atom'
    | 'hexagon'
    | 'flask'
    | 'wind'
    | 'flame'
    | 'balance'
    | 'zap'
    | 'droplet'
    | 'cube'
    | 'radiation'
    | 'dna';
  rewardCardId: string;
  levels: TopicLevel[];
}
