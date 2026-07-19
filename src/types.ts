export interface PlatformConfig {
  name: string;
  category: 'Textbooks' | 'Video Playlists' | 'Test Papers & Drive Portals';
  baseUrl: string;
  footprint: string;
  selectors: {
    title: string;
    description: string;
    container: string;
    item: string;
    downloadLink?: string;
  };
  note: string;
}

export interface GyanmulokQA {
  id: string;
  questionEn: string;
  questionBn: string;
  answerBn: string;
  frequency: string; // e.g., "Dhaka Board '22, Jessore Board '20"
}

export interface AnudhabonmulokQA {
  id: string;
  questionEn: string;
  questionBn: string;
  answerBn: string;
  frequency: string;
}

export interface CQQuestion {
  id: string;
  stimulusBn: string; // Uddipok
  stimulusEn: string;
  qA: { q: string; qEn: string; marks: number; ansHintBn: string }; // Gyanmulok
  qB: { q: string; qEn: string; marks: number; ansHintBn: string }; // Anudhabonmulok
  qC: { q: string; qEn: string; marks: number; formulaUsed: string; ansHintBn: string }; // Prayogik
  qD: { q: string; qEn: string; marks: number; formulaUsed: string; ansHintBn: string }; // Ucchotor Dokkhota
  boardFrequency: string;
}

export interface MCQQuestion {
  id: string;
  questionBn: string;
  questionEn: string;
  options: string[]; // 4 options
  correctIndex: number;
  explanationBn: string;
}

export interface FormulaBlock {
  name: string;
  latex: string;
  variables: string[]; // e.g., "s = displacement (m)", "u = initial velocity (ms⁻¹)"
  useCase: string;
}

export interface ChapterDetails {
  id: string;
  chapterNumber: number;
  nameBn: string;
  nameEn: string;
  highYieldTopics: string[];
  formulas: FormulaBlock[];
  gyanmulok: GyanmulokQA[];
  anudhabonmulok: AnudhabonmulokQA[];
  cqs: CQQuestion[];
  mcqs: MCQQuestion[];
  suggestedDorks: {
    label: string;
    query: string;
  }[];
}

export interface SubjectDetails {
  id: string;
  nameBn: string;
  nameEn: string;
  code: string;
  chapters: ChapterDetails[];
}
