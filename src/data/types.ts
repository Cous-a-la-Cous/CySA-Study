export type DomainId = 1 | 2 | 3 | 4;

export interface Question {
  id: string;
  domain: DomainId;
  objective?: string; // e.g. "1.2" — omitted for imported banks without objective mapping
  topic: string;
  question: string;
  options: string[];
  answer: number; // index of correct option
  explanation: string;
  source?: string; // e.g. "OpenExamPrep" for imported questions; undefined = original
}

export interface Domain {
  id: DomainId;
  code: string;
  title: string;
  weight: number; // percent of exam
  color: string; // hex accent
  tagline: string;
  objectives: { code: string; title: string; notes: string }[];
}

export interface Flashcard {
  id: string;
  domain: DomainId;
  front: string;
  back: string;
}

// Performance-based questions (PBQs) — interactive sims, not multiple choice.
// Three formats, all tap-based so they work on a phone:
//   ordering    — arrange steps in the correct sequence
//   matching    — pair each left item with its right item
//   multiselect — read a scenario/log excerpt and select ALL correct entries
export interface PBQBase {
  id: string;
  domain: DomainId;
  title: string;
  prompt: string;
  explanation: string;
}

export interface PBQOrdering extends PBQBase {
  kind: "ordering";
  items: string[]; // listed in CORRECT order — shuffled at render time
}

export interface PBQMatching extends PBQBase {
  kind: "matching";
  pairs: { left: string; right: string }[];
}

export interface PBQMultiSelect extends PBQBase {
  kind: "multiselect";
  scenario?: string; // log excerpt / data table, rendered in monospace
  options: string[];
  answers: number[]; // indexes of ALL correct options
}

export type PBQ = PBQOrdering | PBQMatching | PBQMultiSelect;
