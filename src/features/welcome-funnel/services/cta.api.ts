import { http } from '../../../shared/services/http';
import type { Cta } from '../types';
import typia from 'typia';

export async function fetchCtaType(): Promise<Cta> {
  const { data } = await http.get('/cta-type');
  return typia.assert<Cta>(data);
}
