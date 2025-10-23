// src/components/layout/Header.jsx
import { Link } from 'react-router-dom';
import { useAuthStore } from '../../store/useAuthStore';

export default function Header() {
  const { user, logout } = useAuthStore();

  return (
    <header className="bg-white shadow-sm border-b">
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/dashboard" className="text-xl font-bold text-blue-600">Ekara</Link>
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-600">Hi, {user?.basicInfo?.name || 'User'}</span>
          <button onClick={logout} className="text-sm text-red-600 hover:text-red-800">Logout</button>
        </div>
      </div>
    </header>
  );
}