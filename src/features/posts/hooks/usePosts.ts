import { useCallback, useEffect, useState } from 'react';
import type { Post } from '../types/Post';
import { fetchPosts } from '../services/posts.api';

export function usePosts(options?: { auto?: boolean }) {
  const auto = options?.auto ?? true;
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<unknown>(null);

  const refetch = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchPosts();
      setPosts(data);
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

  return { posts, loading, error, refetch };
}
