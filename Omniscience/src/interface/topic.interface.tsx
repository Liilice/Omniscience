export interface Topic {
  id: string;
  title: string;
  content: Content;
  type?: TopicType;
}

export interface Content {
  title: string;
  summary: string;
  complexity: number;
  chapters: Chapter[];
  mcq: MCQ[];
}

export interface Chapter {
  chapter_title: string;
  sections: Section[];
}

export interface Section {
  section_title: string;
  content: string;
}

export interface MCQ {
  question: string;
  options: MCQOption[];
}

export interface MCQOption {
  option: string;
  is_correct: boolean;
}

export type TopicType = 'SubDomain' | 'Topic' | 'Domain';
