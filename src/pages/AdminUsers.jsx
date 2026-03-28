import { useState, useEffect } from 'react';
import API from '../utils/api';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const { data } = await API.get('/users');
        setUsers(data.data);
      } catch {
        setError('Failed to load users');
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  const handleRoleChange = async (userId, newRole) => {
    try {
      const { data } = await API.put(`/users/${userId}/role`, { role: newRole });
      setUsers(users.map((u) => (u._id === userId ? { ...u, role: data.data.role } : u)));
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update role');
    }
  };

  const handleDelete = async (userId) => {
    if (!window.confirm('Delete this user?')) return;
    try {
      await API.delete(`/users/${userId}`);
      setUsers(users.filter((u) => u._id !== userId));
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete user');
    }
  };

  if (loading) return <p className="text-sm text-gray-400 py-20 text-center">Loading...</p>;

  return (
    <div className="max-w-3xl mx-auto px-5 py-10">
      <h1 className="text-2xl font-bold text-gray-900 mb-1">Users</h1>
      <p className="text-sm text-gray-400 mb-8">{users.length} registered</p>

      {error && <p className="text-sm text-red-500 mb-4">{error}</p>}

      <div className="bg-white border border-gray-200 rounded-lg divide-y divide-gray-100">
        {users.map((u) => (
          <div key={u._id} className="flex items-center justify-between px-4 py-3">
            <div className="min-w-0 flex-1 mr-4">
              <div className="text-sm font-medium text-gray-900">{u.username}</div>
              <div className="text-xs text-gray-400">{u.email}</div>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <select
                value={u.role}
                onChange={(e) => handleRoleChange(u._id, e.target.value)}
                className="text-xs border border-gray-200 rounded px-2 py-1 bg-white focus:outline-none cursor-pointer text-gray-600"
              >
                <option value="author">Author</option>
                <option value="admin">Admin</option>
              </select>
              <button
                onClick={() => handleDelete(u._id)}
                className="text-xs text-red-500 hover:text-red-600 cursor-pointer"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminUsers;
