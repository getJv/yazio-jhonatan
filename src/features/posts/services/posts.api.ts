import { http } from '../../../shared/services/http';
import type { Post } from '../types/Post';
import typia from 'typia';

export async function fetchPosts() {
  const { data } = await http.get('/posts');
  // Runtime validation to ensure API shape matches our TypeScript types
  return typia.assert<Post[]>(data);
}
