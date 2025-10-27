import { http } from '../../../shared/services/http';
import type { Question } from '../types';
import typia from 'typia';

export async function fetchQuestions() {
  const { data } = await http.get<Question>('/questions');
  // Normalize IDs to strings before validating with typia
  const normalized = (Array.isArray(data) ? data : []).map((q: any) => ({
    ...q,
    id: q?.id != null ? String(q.id) : q?.id,
    alternatives: Array.isArray(q?.alternatives)
      ? q.alternatives.map((a: any) => ({
          ...a,
          id: a?.id != null ? String(a.id) : a?.id,
        }))
      : [],
  }));
  return typia.assert<Question[]>(normalized);
}
