import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import usePosts from '../hooks/usePosts';
import API from '../utils/api';

const PostEditor = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { createPost, updatePost } = usePosts();
  const isEditing = Boolean(id);

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [tags, setTags] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(isEditing);

  useEffect(() => {
    if (isEditing) {
      const fetchPost = async () => {
        try {
          const { data } = await API.get(`/posts/${id}`);
          const post = data.data;
          setTitle(post.title);
          setContent(post.content);
          setExcerpt(post.excerpt || '');
          setTags(post.tags?.join(', ') || '');
        } catch {
          setError('Failed to load post');
        } finally {
          setFetching(false);
        }
      };
      fetchPost();
    }
  }, [id, isEditing]);

  const handleSubmit = async (submitStatus) => {
    setError('');
    setLoading(true);
    const postData = {
      title, content,
      excerpt: excerpt || undefined,
      tags: tags.split(',').map((t) => t.trim()).filter(Boolean),
      status: submitStatus,
    };
    try {
      if (isEditing) await updatePost(id, postData);
      else await createPost(postData);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || err.response?.data?.errors?.[0]?.msg || 'Failed to save');
    } finally {
      setLoading(false);
    }
  };

  if (fetching) return <p className="text-sm text-gray-400 py-20 text-center">Loading...</p>;

  return (
    <div className="max-w-2xl mx-auto px-5 py-10">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-gray-900">
          {isEditing ? 'Edit post' : 'New post'}
        </h1>
        <button onClick={() => navigate('/dashboard')} className="text-sm text-gray-400 hover:text-gray-600 cursor-pointer">
          Cancel
        </button>
      </div>

      {error && <p className="text-sm text-red-500 mb-4">{error}</p>}

      <div className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Post title"
            className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:border-gray-400 transition"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Excerpt <span className="text-gray-300 font-normal">· optional</span>
          </label>
          <input
            type="text"
            value={excerpt}
            onChange={(e) => setExcerpt(e.target.value)}
            placeholder="Brief summary"
            maxLength={500}
            className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:border-gray-400 transition"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Content</label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={16}
            placeholder="Write here..."
            className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:border-gray-400 transition resize-y leading-relaxed"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Tags <span className="text-gray-300 font-normal">· comma separated</span>
          </label>
          <input
            type="text"
            value={tags}
            onChange={(e) => setTags(e.target.value)}
            placeholder="react, javascript, webdev"
            className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:border-gray-400 transition"
          />
        </div>

        <div className="flex gap-2 pt-3">
          <button
            onClick={() => handleSubmit('draft')}
            disabled={loading}
            className="text-sm border border-gray-200 text-gray-600 px-4 py-2 rounded-lg hover:bg-gray-50 transition cursor-pointer"
          >
            Save draft
          </button>
          <button
            onClick={() => handleSubmit('published')}
            disabled={loading}
            className="text-sm bg-gray-900 text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition disabled:opacity-50 cursor-pointer"
          >
            {loading ? 'Saving...' : 'Publish'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PostEditor;
