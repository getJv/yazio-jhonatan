import { usePosts } from '../../hooks/usePosts';

export const ListForm = () => {
  const { posts, loading, error, refetch } = usePosts();

  return (
    <fieldset disabled={loading}>
      <legend>List Form</legend>
      {error != null && (
        <div role="alert" className="text-red-600">
          Fail to load posts.
          <button type="button" onClick={refetch} className="ml-2 underline">
            Try again
          </button>
        </div>
      )}
      {!error && posts.length === 0 && <div className="text-gray-500">No data.</div>}
      {posts.map((post) => (
        <div key={post.id}>{post.title}</div>
      ))}
    </fieldset>
  );
};
