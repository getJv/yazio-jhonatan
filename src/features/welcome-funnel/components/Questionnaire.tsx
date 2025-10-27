import { useMemo } from 'react';
import { useQuestionaire } from '../hooks/useQuestionaire';
import { CTA } from './CTA';
import { QuestionHandler } from './QuestionHandler.tsx';

export function Questionnaire() {
  const { loading, error, isComplete, questions, currentQuestionIndex, handleAnswer } =
    useQuestionaire({
      auto: true,
    });

  const question = useMemo(
    () => questions[currentQuestionIndex],
    [questions, currentQuestionIndex],
  );

  const renderQuestions = () => {
    if (isComplete) return <div></div>;
    if (loading) return <div>Loading...</div>;
    if (error) return <div>Fail to load question.</div>;
    if (!question) return <div></div>;

    return <QuestionHandler question={question} handleAnswer={handleAnswer} />;
  };

  const renderCTA = () => {
    if (isComplete) return <CTA />;
    return <div></div>;
  };

  return (
    <div className="w-full flex flex-col items-center mt-6">
      {renderCTA()}
      {renderQuestions()}
    </div>
  );
}
