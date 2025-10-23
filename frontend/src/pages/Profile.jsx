// src/pages/Profile.jsx
import DashboardLayout from '../components/layout/DashboardLayout';
import { useAuthStore } from '../store/useAuthStore';

export default function Profile() {
  const { user } = useAuthStore();

  return (
    <DashboardLayout>
      <div className="max-w-lg mx-auto p-6">
        <h1 className="text-2xl font-bold mb-6">Your Profile</h1>
        <div className="card space-y-3">
          <p><strong>Name:</strong> {user?.basicInfo?.name}</p>
          <p><strong>Email:</strong> {user?.email}</p>
          <p><strong>City:</strong> {user?.basicInfo?.city}</p>
          <p><strong>Monthly Income:</strong> ₹{user?.basicInfo?.monthlyIncome?.toLocaleString()}</p>
          <p><strong>Age:</strong> {user?.basicInfo?.age}</p>
        </div>
      </div>
    </DashboardLayout>
  );
}