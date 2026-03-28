import { useEffect, useState } from 'react';
import PostCard from '../components/PostCard';
import Pagination from '../components/Pagination';
import usePosts from '../hooks/usePosts';
import useDebounce from '../hooks/useDebounce';

const Home = () => {
  const { posts, pagination, loading, error, fetchPublicPosts } = usePosts();
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const debouncedSearch = useDebounce(search);

  useEffect(() => {
    fetchPublicPosts({ page, search: debouncedSearch });
  }, [page, debouncedSearch, fetchPublicPosts]);

  return (
    <div className="max-w-2xl mx-auto px-5 py-12">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">BlogHub</h1>
        <p className="text-gray-400 text-[15px]">Stories and ideas from our community.</p>
      </div>

      <div className="mb-8">
        <input
          type="text"
          placeholder="Search..."
          value={search}
          onChange={(e) => { setSearch(e.target.value); setPage(1); }}
          className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:border-gray-400 transition placeholder:text-gray-300"
        />
      </div>

      {error && <p className="text-sm text-red-500 mb-4">{error}</p>}

      {loading ? (
        <p className="text-sm text-gray-400 py-12 text-center">Loading...</p>
      ) : posts.length === 0 ? (
        <p className="text-sm text-gray-400 py-12 text-center">No posts found.</p>
      ) : (
        <div>
          {posts.map((post) => (
            <PostCard key={post._id} post={post} />
          ))}
          <Pagination pagination={pagination} onPageChange={(p) => { setPage(p); window.scrollTo(0, 0); }} />
        </div>
      )}
    </div>
  );
};

export default Home;
