// Static landing page data. A real application would load it from a content service.

export interface KeyFigure {
  id: 'projects' | 'amount' | 'processingTime';
  value: number;
}

export interface HomeFeature {
  id: 'apply' | 'documents' | 'tracking' | 'decision';
  icon: string;
}

export interface SuccessStory {
  id: 'kalamaja' | 'pelgulinn' | 'nomme' | 'kopli' | 'pirita';
  category: 'culture' | 'environment' | 'youth' | 'urbanSpace' | 'community';
  result: 'participants' | 'volunteers' | 'screenings' | 'murals' | 'visitors';
  resultCount: number;
  amount: number;
  // Which crop of the pattern the card shows, as in Figma
  pattern: 1 | 2 | 3 | 4 | 5;
}

export const APPLICATION_DEADLINE = '2027-01-15';

export const KEY_FIGURES = [
  { id: 'projects', value: 1240 },
  { id: 'amount', value: 3_200_000 },
  { id: 'processingTime', value: 12 },
] satisfies KeyFigure[];

export const HOME_FEATURES = [
  { id: 'apply', icon: 'description' },
  { id: 'documents', icon: 'folder' },
  { id: 'tracking', icon: 'insert_chart' },
  { id: 'decision', icon: 'draw' },
] satisfies HomeFeature[];

export const STEP_IDS = ['login', 'fill', 'documents', 'submit'] as const;

export const FAQ_IDS = ['privatePerson', 'editDraft', 'decisionTime', 'payment'] as const;

export const SUCCESS_STORIES = [
  {
    id: 'kalamaja',
    category: 'culture',
    result: 'participants',
    resultCount: 800,
    amount: 4500,
    pattern: 1,
  },
  {
    id: 'pelgulinn',
    category: 'environment',
    result: 'volunteers',
    resultCount: 120,
    amount: 1200,
    pattern: 2,
  },
  { id: 'nomme', category: 'youth', result: 'screenings', resultCount: 14, amount: 2800, pattern: 3 },
  { id: 'kopli', category: 'urbanSpace', result: 'murals', resultCount: 6, amount: 5000, pattern: 4 },
  {
    id: 'pirita',
    category: 'community',
    result: 'visitors',
    resultCount: 2000,
    amount: 3500,
    pattern: 5,
  },
] satisfies SuccessStory[];
