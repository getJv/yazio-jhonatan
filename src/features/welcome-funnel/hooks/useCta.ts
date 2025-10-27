import { useCallback, useEffect, useState } from 'react';
import { fetchCtaType } from '../services/cta.api';
import type { CtaType } from '../types';

export function useCta(options?: { auto?: boolean }) {
  const auto = options?.auto ?? false;
  const [ctaType, setCtaType] = useState<CtaType | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<unknown>(null);

  const fetchCta = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const { type } = await fetchCtaType();
      setCtaType(type || null);
    } catch (err) {
      setError(err);
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (auto) void fetchCta();
  }, [auto, fetchCta]);

  return { ctaType, setCtaType, loading, error, fetchCta } as const;
}
