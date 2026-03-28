import { createContext, useState, useCallback } from 'react';
import API from '../utils/api';

export const PostContext = createContext();

export const PostProvider = ({ children }) => {
  const [posts, setPosts] = useState([]);
  const [pagination, setPagination] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchDashboardPosts = useCallback(async (params = {}) => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await API.get('/posts/dashboard', { params });
      setPosts(data.data);
      setPagination(data.pagination);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch posts');
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchPublicPosts = useCallback(async (params = {}) => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await API.get('/posts/public', { params });
      setPosts(data.data);
      setPagination(data.pagination);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch posts');
    } finally {
      setLoading(false);
    }
  }, []);

  const createPost = async (postData) => {
    const { data } = await API.post('/posts', postData);
    setPosts((prev) => [data.data, ...prev]);
    return data;
  };

  const updatePost = async (id, postData) => {
    const { data } = await API.put(`/posts/${id}`, postData);
    setPosts((prev) => prev.map((p) => (p._id === id ? data.data : p)));
    return data;
  };

  const deletePost = async (id) => {
    await API.delete(`/posts/${id}`);
    setPosts((prev) => prev.filter((p) => p._id !== id));
  };

  return (
    <PostContext.Provider
      value={{
        posts, pagination, loading, error,
        fetchDashboardPosts, fetchPublicPosts,
        createPost, updatePost, deletePost,
      }}
    >
      {children}
    </PostContext.Provider>
  );
};
