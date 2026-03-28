import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import usePosts from '../hooks/usePosts';
import useAuth from '../hooks/useAuth';
import useDebounce from '../hooks/useDebounce';
import Pagination from '../components/Pagination';

const Dashboard = () => {
  const { user } = useAuth();
  const { posts, pagination, loading, error, fetchDashboardPosts, deletePost } = usePosts();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage] = useState(1);
  const [deleteError, setDeleteError] = useState('');
  const debouncedSearch = useDebounce(search);

  useEffect(() => {
    fetchDashboardPosts({ page, search: debouncedSearch, status: statusFilter || undefined });
  }, [page, debouncedSearch, statusFilter, fetchDashboardPosts]);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this post?')) return;
    setDeleteError('');
    try {
      await deletePost(id);
    } catch (err) {
      setDeleteError(err.response?.data?.message || 'Failed to delete');
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-5 py-10">
      <div className="flex justify-between items-start mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Posts</h1>
          <p className="text-sm text-gray-400 mt-0.5">
            {user?.username} · <span className="capitalize">{user?.role}</span>
          </p>
        </div>
        <div className="flex gap-2">
          {user?.role === 'admin' && (
            <Link to="/admin/users" className="text-sm text-gray-500 border border-gray-200 px-3 py-1.5 rounded-lg hover:bg-gray-50 transition">
              Users
            </Link>
          )}
          <Link to="/post/new" className="text-sm bg-gray-900 text-white px-3.5 py-1.5 rounded-lg hover:bg-gray-800 transition">
            New post
          </Link>
        </div>
      </div>

      {/* Filters */}
      <div className="flex gap-2 mb-6">
        <input
          type="text"
          placeholder="Search..."
          value={search}
          onChange={(e) => { setSearch(e.target.value); setPage(1); }}
          className="flex-1 px-3.5 py-2 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:border-gray-400 transition placeholder:text-gray-300"
        />
        <select
          value={statusFilter}
          onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}
          className="px-3 py-2 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:border-gray-400 cursor-pointer text-gray-600"
        >
          <option value="">All</option>
          <option value="published">Published</option>
          <option value="draft">Drafts</option>
        </select>
      </div>

      {(error || deleteError) && (
        <p className="text-sm text-red-500 mb-4">{error || deleteError}</p>
      )}

      {loading ? (
        <p className="text-sm text-gray-400 py-12 text-center">Loading...</p>
      ) : posts.length === 0 ? (
        <p className="text-sm text-gray-400 py-12 text-center">No posts yet. Write your first one.</p>
      ) : (
        <>
          <div className="bg-white border border-gray-200 rounded-lg divide-y divide-gray-100">
            {posts.map((post) => (
              <div key={post._id} className="flex items-center justify-between px-4 py-3 hover:bg-gray-50/50 transition">
                <div className="min-w-0 flex-1 mr-4">
                  <div className="flex items-center gap-2 mb-0.5">
                    <Link to={`/post/${post._id}`} className="text-sm font-medium text-gray-900 hover:underline truncate">
                      {post.title}
                    </Link>
                    <span className={`shrink-0 text-[11px] font-medium px-1.5 py-0.5 rounded ${
                      post.status === 'published' ? 'bg-green-50 text-green-600' : 'bg-amber-50 text-amber-600'
                    }`}>
                      {post.status}
                    </span>
                  </div>
                  <div className="text-xs text-gray-400">
                    {user?.role === 'admin' && <span>{post.author?.username} · </span>}
                    {new Date(post.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  </div>
                </div>
                <div className="flex gap-1 shrink-0">
                  <Link
                    to={`/post/edit/${post._id}`}
                    className="text-xs text-gray-500 px-2.5 py-1 rounded hover:bg-gray-100 transition"
                  >
                    Edit
                  </Link>
                  <button
                    onClick={() => handleDelete(post._id)}
                    className="text-xs text-red-500 px-2.5 py-1 rounded hover:bg-red-50 transition cursor-pointer"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
          <Pagination pagination={pagination} onPageChange={(p) => setPage(p)} />
        </>
      )}
    </div>
  );
};

export default Dashboard;
