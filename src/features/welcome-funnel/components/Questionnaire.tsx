import { useEffect, useMemo } from 'react';
import { useQuestionaire } from '../hooks/useQuestionaire';
import { useCta } from '../hooks/useCta';
import { CtaHandler } from './CtaHandler.tsx';
import { QuestionHandler } from './QuestionHandler.tsx';

export function Questionnaire() {
  const { loading, error, isComplete, questions, currentQuestionIndex, handleAnswer } =
    useQuestionaire({
      auto: true,
    });

  const { ctaType, loading: ctaLoading, error: ctaError, fetchCta } = useCta();

  const question = useMemo(
    () => questions[currentQuestionIndex],
    [questions, currentQuestionIndex],
  );

  useEffect(() => {
    if (isComplete) {
      void fetchCta();
      //TODO: add analytics here
    }
  }, [isComplete, fetchCta]);

  const renderQuestions = () => {
    if (isComplete) return <div></div>;
    if (loading) return <div>Loading...</div>;
    if (error) return <div>Fail to load question.</div>;
    if (!question) return <div></div>;

    return <QuestionHandler question={question} handleAnswer={handleAnswer} />;
  };

  const renderCTA = () => {
    if (!isComplete) return null;
    if (ctaLoading) return <div>Loading CTA...</div>;
    if (ctaError) return <div>Fail to load CTA.</div>;
    if (!ctaType) return null;
    return <CtaHandler type={ctaType} />;
  };

  return (
    <div className="w-full flex flex-col items-center mt-6">
      {renderCTA()}
      {renderQuestions()}
    </div>
  );
}
