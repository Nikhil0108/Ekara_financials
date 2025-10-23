// src/pages/Goals.jsx
import DashboardLayout from '../components/layout/DashboardLayout';
import { useState } from 'react';
import AddExpenseForm from '../components/forms/AddExpenseForm';

export default function Goals() {
  const [goals, setGoals] = useState([
    { id: 1, name: 'Buy a Car', target: 800000, current: 200000, deadline: '2026-12-31' },
  ]);

  return (
    <DashboardLayout>
      <div className="max-w-3xl mx-auto">
        <h1 className="text-2xl font-bold mb-6">Your Financial Goals</h1>
        <AddExpenseForm onExpenseAdded={() => {}} />
        <div className="space-y-4 mt-6">
          {goals.map((g) => {
            const progress = (g.current / g.target) * 100;
            return (
              <div key={g.id} className="card">
                <h3>{g.name}</h3>
                <p>₹{g.current.toLocaleString()} / ₹{g.target.toLocaleString()}</p>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${progress}%` }}></div>
                </div>
                <p className="text-sm text-gray-500">Due: {g.deadline}</p>
              </div>
            );
          })}
        </div>
      </div>
    </DashboardLayout>
  );
}