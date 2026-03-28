import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import API from '../utils/api';

const PostView = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [commentError, setCommentError] = useState('');

  useEffect(() => {
    const fetchPost = async () => {
      try {
        let response;
        if (user) {
          try { response = await API.get(`/posts/${id}`); }
          catch { response = await API.get(`/posts/public/${id}`); }
        } else {
          response = await API.get(`/posts/public/${id}`);
        }
        setPost(response.data.data);
        const commentsRes = await API.get(`/comments/${id}`);
        setComments(commentsRes.data.data);
      } catch {
        setError('Post not found');
      } finally {
        setLoading(false);
      }
    };
    fetchPost();
  }, [id, user]);

  const handleAddComment = async (e) => {
    e.preventDefault();
    setCommentError('');
    try {
      const { data } = await API.post(`/comments/${id}`, { content: newComment });
      setComments([data.data, ...comments]);
      setNewComment('');
    } catch (err) {
      setCommentError(err.response?.data?.message || 'Failed to post comment');
    }
  };

  const handleDeleteComment = async (commentId) => {
    try {
      await API.delete(`/comments/${commentId}`);
      setComments(comments.filter((c) => c._id !== commentId));
    } catch {
      setCommentError('Failed to delete comment');
    }
  };

  if (loading) return <p className="text-sm text-gray-400 py-20 text-center">Loading...</p>;

  if (error) {
    return (
      <div className="max-w-2xl mx-auto px-5 py-20 text-center">
        <p className="text-gray-400 mb-4">{error}</p>
        <Link to="/" className="text-sm text-gray-900 hover:underline">← Back home</Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-5 py-10">
      {/* Article */}
      <article className="mb-12">
        <div className="text-sm text-gray-400 mb-4 flex items-center gap-2">
          <span className="font-medium text-gray-600">{post.author?.username}</span>
          <span>·</span>
          <time>{new Date(post.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</time>
          {post.status === 'draft' && (
            <>
              <span>·</span>
              <span className="text-amber-600 font-medium">Draft</span>
            </>
          )}
        </div>

        <h1 className="text-3xl font-bold text-gray-900 leading-tight mb-4">{post.title}</h1>

        {post.tags?.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-6">
            {post.tags.map((tag, i) => (
              <span key={i} className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded">
                {tag}
              </span>
            ))}
          </div>
        )}

        <div className="text-[15px] text-gray-600 leading-[1.8]">
          {post.content.split('\n').map((p, i) => (
            p.trim() ? <p key={i} className="mb-4">{p}</p> : <br key={i} />
          ))}
        </div>
      </article>

      {/* Comments */}
      <section className="border-t border-gray-200 pt-8">
        <h2 className="text-lg font-semibold text-gray-900 mb-6">
          Comments <span className="text-gray-300 font-normal">({comments.length})</span>
        </h2>

        {user ? (
          <form onSubmit={handleAddComment} className="mb-8">
            {commentError && <p className="text-sm text-red-500 mb-2">{commentError}</p>}
            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Write a comment..."
              rows={3}
              required
              className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:border-gray-400 transition resize-y mb-2"
            />
            <button
              type="submit"
              className="text-sm bg-gray-900 text-white px-3.5 py-1.5 rounded-lg hover:bg-gray-800 transition cursor-pointer"
            >
              Post comment
            </button>
          </form>
        ) : (
          <p className="text-sm text-gray-400 mb-8">
            <Link to="/login" className="text-gray-900 font-medium hover:underline">Sign in</Link> to comment.
          </p>
        )}

        {comments.length === 0 && (
          <p className="text-sm text-gray-300 text-center py-4">No comments yet.</p>
        )}

        <div className="space-y-5">
          {comments.map((comment) => (
            <div key={comment._id}>
              <div className="flex items-center gap-2 text-xs text-gray-400 mb-1">
                <span className="font-medium text-gray-600">{comment.author?.username}</span>
                <span>·</span>
                <time>{new Date(comment.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</time>
                {user && (user._id === comment.author?._id || user.role === 'admin') && (
                  <>
                    <span>·</span>
                    <button
                      onClick={() => handleDeleteComment(comment._id)}
                      className="text-red-400 hover:text-red-500 cursor-pointer"
                    >
                      delete
                    </button>
                  </>
                )}
              </div>
              <p className="text-sm text-gray-600 leading-relaxed">{comment.content}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default PostView;
