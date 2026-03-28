import { Link } from 'react-router-dom';

const PostCard = ({ post }) => {
  return (
    <article className="py-6 border-b border-gray-100 last:border-0">
      <div className="flex items-center gap-2 text-xs text-gray-400 mb-2">
        <span className="font-medium text-gray-600">{post.author?.username}</span>
        <span>·</span>
        <time>{new Date(post.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</time>
        {post.status === 'draft' && (
          <>
            <span>·</span>
            <span className="text-amber-600 font-medium">Draft</span>
          </>
        )}
      </div>

      <Link to={`/post/${post._id}`} className="group block mb-1.5">
        <h3 className="text-[17px] font-semibold text-gray-900 group-hover:text-gray-600 transition leading-snug">
          {post.title}
        </h3>
      </Link>

      <p className="text-sm text-gray-400 leading-relaxed line-clamp-2 mb-3">
        {post.excerpt}
      </p>

      {post.tags?.length > 0 && (
        <div className="flex gap-1.5">
          {post.tags.slice(0, 3).map((tag, i) => (
            <span key={i} className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded">
              {tag}
            </span>
          ))}
        </div>
      )}
    </article>
  );
};

export default PostCard;
