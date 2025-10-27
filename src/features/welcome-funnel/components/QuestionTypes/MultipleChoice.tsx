import type { QuestionProps } from '../QuestionHandler.tsx';
import { useState } from 'react';

export const MultipleChoice = ({ question, handleAnswer }: QuestionProps) => {
  const [selected, setSelected] = useState<string[]>([]);

  const onToggleMultiple = (altId: string) => {
    setSelected((prev) =>
      prev.includes(altId) ? prev.filter((id) => id !== altId) : [...prev, altId],
    );
  };

  const onNextMultiple = () => {
    if (!question) return;
    handleAnswer(question.id, selected);
  };

  return (
    <div className="flex flex-col gap-3">
      <ul className="flex flex-col gap-2">
        {question.alternatives.map((alt) => (
          <li key={alt.id} className="flex items-center gap-2">
            <input
              type="checkbox"
              id={`alt-${alt.id}`}
              checked={selected.includes(alt.id)}
              onChange={() => onToggleMultiple(alt.id)}
            />
            <label htmlFor={`alt-${alt.id}`}>{alt.title_key}</label>
          </li>
        ))}
      </ul>
      <div className="flex gap-2">
        <button
          className="px-4 py-2 bg-blue-600 text-white rounded disabled:opacity-50"
          onClick={onNextMultiple}
          disabled={!question.can_skip && selected.length === 0}
        >
          Next
        </button>
        {question.can_skip && (
          <button
            className="px-4 py-2 border rounded"
            onClick={() => handleAnswer(question.id, [])}
          >
            Skip
          </button>
        )}
      </div>
    </div>
  );
};
