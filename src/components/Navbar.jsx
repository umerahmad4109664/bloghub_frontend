import { Link, useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="border-b border-gray-200 bg-white">
      <div className="max-w-5xl mx-auto px-5 h-14 flex justify-between items-center">
        <Link to="/" className="text-lg font-semibold tracking-tight text-gray-900">
          BlogHub
        </Link>

        <div className="flex items-center gap-5 text-sm">
          <Link to="/" className="text-gray-500 hover:text-gray-900 transition">
            Home
          </Link>
          {user ? (
            <>
              <Link to="/dashboard" className="text-gray-500 hover:text-gray-900 transition">
                Dashboard
              </Link>
              <span className="text-gray-400 text-xs">
                {user.username}
              </span>
              <button
                onClick={handleLogout}
                className="text-gray-400 hover:text-gray-900 transition cursor-pointer"
              >
                Log out
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-gray-500 hover:text-gray-900 transition">
                Log in
              </Link>
              <Link
                to="/register"
                className="bg-gray-900 text-white px-3.5 py-1.5 rounded-md text-sm hover:bg-gray-800 transition"
              >
                Sign up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
