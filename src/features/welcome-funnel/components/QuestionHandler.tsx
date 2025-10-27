import type { ReactNode } from 'react';
import { SimpleChoice } from './QuestionTypes/SimpleChoice.tsx';
import { MultipleChoice } from './QuestionTypes/MultipleChoice.tsx';
import type { AnswerType, Question } from '../types';

export type QuestionProps = {
  question: Question;
  handleAnswer: (questionId: string, answer: string[]) => void;
};

export type QuestionFunc = (p: QuestionProps) => ReactNode;

export const QuestionHandler = ({ question, handleAnswer }: QuestionProps) => {
  const components: Record<AnswerType, QuestionFunc> = {
    single: (p: QuestionProps) => (
      <SimpleChoice question={p.question} handleAnswer={handleAnswer} />
    ),
    multiple: (p: QuestionProps) => (
      <MultipleChoice question={p.question} handleAnswer={handleAnswer} />
    ),
  };

  const renderComponent = (questionType: AnswerType) => {
    return components[questionType] ? components[questionType]({ question, handleAnswer }) : null;
  };

  return (
    <div className="w-full max-w-xl">
      <h2 className="text-xl font-semibold mb-4">{question.title_key}</h2>
      {renderComponent(question.answer_type)}
    </div>
  );
};
