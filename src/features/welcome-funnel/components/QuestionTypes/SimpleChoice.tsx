import type { QuestionProps } from '../QuestionHandler.tsx';

export const SimpleChoice = ({ question, handleAnswer }: QuestionProps) => {
  return (
    <div className="flex flex-col gap-2">
      {question.alternatives.map((alt) => (
        <button
          key={alt.id}
          className="px-4 py-2 border rounded hover:bg-gray-100 text-left"
          onClick={() => handleAnswer(question.id, [alt.id])}
        >
          {alt.title_key}
        </button>
      ))}

      {question.can_skip && (
        <div className="mt-4">
          <button
            className="px-4 py-2 border rounded"
            onClick={() => handleAnswer(question.id, [])}
          >
            Skip
          </button>
        </div>
      )}
    </div>
  );
};
