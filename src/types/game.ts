export type StageType = 'middle' | 'high';

export type DistrictId =
  | 1
  | 2
  | 3
  | 4
  | 5
  | 6
  | 7
  | 8
  | 9
  | 10
  | 11
  | 12
  | 13
  | 14
  | 15
  | 16;

export type ScreenName =
  | 'start'
  | 'story'
  | 'hero'
  | 'map'
  | 'district-intro'
  | 'game'
  | 'result'
  | 'finale';

export type HijabColorId =
  | 'teal'
  | 'gold'
  | 'lavender'
  | 'rose'
  | 'emerald'
  | 'sky';

export interface HijabColorOption {
  id: HijabColorId;
  label: string;
  main: string;
  shade: string;
}

export interface PlayerProfile {
  nickname: string;
  hijabColor: HijabColorId;
  stage: StageType;
}

export interface DistrictResult {
  completed: boolean;
  stars: number; // 0..3
  bestAccuracy: number; // 0..100
  gemsEarned: number;
  attempts: number;
  streakBadge: boolean; // 5 consecutive correct answers
}

export interface NotebookEntry {
  id: string;
  title: string;
  category: string;
  completed: boolean;
  note?: string;
  dateISO: string;
}

export interface ClassTeam {
  id: string;
  name: string;
  color: string;
  gems: number;
  completedDistricts: DistrictId[];
}

export interface ClassChallengeState {
  active: boolean;
  roomCode: string;
  teams: ClassTeam[];
  currentTeamIndex: number;
}

export interface MistakeStat {
  districtId: DistrictId;
  prompt: string;
  wrongCount: number;
}

export interface GameProgress {
  profile: PlayerProfile | null;
  gems: number;
  unlockedUpTo: DistrictId;
  unlockedNewCitiesUpTo: DistrictId;
  teacherUnlockAll: boolean;
  districts: Record<DistrictId, DistrictResult>;
  badges: string[];
  notebook: NotebookEntry[];
  classChallenge: ClassChallengeState;
  mistakeStats: Record<string, MistakeStat>;
  muted: boolean;
  storySeen: boolean;
}

export interface QuranVerse {
  text: string;
  surahRef: string;
}

export interface HadithItem {
  text: string;
  takhrij: string;
}

export interface DistrictMeta {
  id: DistrictId;
  name: string;
  virtueTitle: string;
  gameTypeLabel: string;
  color: string;
  symbolName: string;
  enterQuoteSpeaker: string;
  enterQuote: string;
  successQuoteSpeaker?: string;
  successQuote: string;
  introSteps: [string, string, string];
  verses: QuranVerse[];
  hadiths: HadithItem[];
  reflectionPrompt: string;
  reflectionChoices: string[];
  badgeTitle: string;
}

export interface ChoiceQuestion {
  id: string;
  situation: string;
  correct: string;
  wrong: string;
  explanationCorrect: string;
  explanationWrong: string;
  hint: string;
}

export interface PhraseTransformItem {
  id: string;
  hurtful: string;
  polite: string;
  distractor1: string;
  distractor2: string;
  explanation: string;
}

export interface HadithOrderPuzzle {
  id: string;
  words: string[];
  takhrij: string;
}

export interface RapidVirtueQuestion {
  id: string;
  question: string;
  answer: string;
  distractors: string[];
}
