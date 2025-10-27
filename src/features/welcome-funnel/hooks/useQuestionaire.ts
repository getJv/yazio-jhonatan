import { useCallback, useEffect, useMemo, useState } from 'react';
import type { Question } from '../types';
import { fetchQuestions } from '../services/questions.api';

export function useQuestionaire(options?: { auto?: boolean }) {
  const auto = options?.auto ?? true;
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<unknown>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string[]>>({}); // questionId -> alternativeIds
  const refetch = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchQuestions();
      setQuestions(data);
    } catch (err) {
      setError(err);
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (auto) void refetch();
  }, [auto, refetch]);

  const handleAnswer = (questionId: string, alternativeIds: string[]) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: alternativeIds,
    }));

    setCurrentQuestionIndex((prev) => prev + 1);
  };

  const isComplete = useMemo(
    () => questions.length > 0 && currentQuestionIndex >= questions.length,
    [questions, currentQuestionIndex],
  );

  return {
    questions,
    loading,
    error,
    refetch,
    currentQuestionIndex,
    answers,
    isComplete,
    handleAnswer,
  } as const;
}
