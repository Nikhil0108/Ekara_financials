// src/components/layout/Sidebar.jsx
import { Link } from 'react-router-dom';

const menuItems = [
  { name: 'Dashboard', path: '/dashboard', icon: 'Layout' },
  { name: 'Goals', path: '/goals', icon: 'Flag' },
  { name: 'Bills', path: '/bills', icon: 'CreditCard' },
  { name: 'Marketplace', path: '/marketplace', icon: 'Store' },
  { name: 'Profile', path: '/profile', icon: 'User' },
];

export default function Sidebar() {
  return (
    <aside className="w-64 bg-gray-50 min-h-screen border-r p-4">
      <nav>
        <ul className="space-y-2">
          {menuItems.map((item) => (
            <li key={item.path}>
              <Link
                to={item.path}
                className="flex items-center gap-3 p-3 rounded hover:bg-gray-200 transition"
              >
                <i data-lucide={item.icon}></i>
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}