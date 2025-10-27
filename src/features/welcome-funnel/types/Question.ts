export type AnswerType = 'single' | 'multiple';

export interface QuestionAlternative {
  id: string;
  title_key: string;
}

export interface Question {
  id: string;
  title_key: string;
  can_skip: boolean;
  answer_type: AnswerType;
  alternatives: QuestionAlternative[];
}
