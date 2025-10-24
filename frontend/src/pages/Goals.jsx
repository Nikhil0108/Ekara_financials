import { useState, useEffect } from 'react';
import DashboardLayout from '../components/layout/DashboardLayout';
import AddExpenseForm from '../components/forms/AddExpenseForm';

export default function Goals() {
  const [goals, setGoals] = useState([]);
  const [sortBy, setSortBy] = useState('deadline'); // sorting criteria
  const [filter, setFilter] = useState('all'); // all | completed | active

  // ---- Load from localStorage ----
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('goals')) || [];
    setGoals(stored);
  }, []);

  // ---- Save to localStorage ----
  const saveGoals = (updated) => {
    setGoals(updated);
    localStorage.setItem('goals', JSON.stringify(updated));
  };

  // ---- Add new goal ----
  const [newGoal, setNewGoal] = useState({
    name: '',
    target: '',
    deadline: '',
  });

  const addGoal = (e) => {
    e.preventDefault();
    if (!newGoal.name || !newGoal.target) return;

    const goal = {
      id: Date.now(),
      name: newGoal.name,
      target: Number(newGoal.target),
      current: 0,
      deadline: newGoal.deadline || 'N/A',
    };

    const updated = [...goals, goal];
    saveGoals(updated);
    setNewGoal({ name: '', target: '', deadline: '' });
  };

  // ---- Edit goal inline ----
  const editGoal = (id, updates) => {
    const updatedGoals = goals.map((g) =>
      g.id === id ? { ...g, ...updates } : g
    );
    saveGoals(updatedGoals);
  };

  // ---- Delete goal ----
  const deleteGoal = (id) => {
    if (confirm('Are you sure you want to delete this goal?')) {
      const updatedGoals = goals.filter((g) => g.id !== id);
      saveGoals(updatedGoals);
    }
  };

  // ---- Add contribution ----
  const contributeToGoal = (id, amount) => {
    const amt = Number(amount);
    if (!amt || amt <= 0) return alert('Enter a valid amount.');

    const updated = goals.map((g) =>
      g.id === id
        ? { ...g, current: Math.min(g.current + amt, g.target) }
        : g
    );
    saveGoals(updated);
  };

  // ---- Helper to compute months left ----
  const monthsLeft = (deadline) => {
    if (!deadline || deadline === 'N/A') return '—';
    const now = new Date();
    const then = new Date(deadline);
    if (then < now) return 'Past due';
    const diffMonths =
      (then.getFullYear() - now.getFullYear()) * 12 +
      (then.getMonth() - now.getMonth());
    return `${diffMonths} mo`;
  };

  // ---- Sorting & Filtering ----
  const sortedGoals = [...goals]
    .filter((g) => {
      if (filter === 'completed') return g.current >= g.target;
      if (filter === 'active') return g.current < g.target;
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'deadline') return new Date(a.deadline) - new Date(b.deadline);
      if (sortBy === 'progress')
        return b.current / b.target - a.current / a.target;
      return b.id - a.id;
    });

  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Your Financial Goals</h1>

        {/* ---- Add New Goal ---- */}
        <form
          onSubmit={addGoal}
          className="bg-white shadow p-5 rounded mb-8 grid grid-cols-1 md:grid-cols-4 gap-4"
        >
          <input
            placeholder="Goal Name"
            value={newGoal.name}
            onChange={(e) => setNewGoal({ ...newGoal, name: e.target.value })}
            required
            className="border p-2 rounded"
          />
          <input
            type="number"
            placeholder="Target Amount"
            value={newGoal.target}
            onChange={(e) => setNewGoal({ ...newGoal, target: e.target.value })}
            required
            className="border p-2 rounded"
          />
          <input
            type="date"
            value={newGoal.deadline}
            onChange={(e) =>
              setNewGoal({ ...newGoal, deadline: e.target.value })
            }
            className="border p-2 rounded"
          />
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Add Goal
          </button>
        </form>

        {/* ---- Sorting & Filtering Controls ---- */}
        <div className="flex flex-wrap justify-between mb-6 space-y-2 md:space-y-0">
          <div className="flex gap-2">
            <label>Sort by:</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="border p-2 rounded"
            >
              <option value="deadline">Deadline</option>
              <option value="progress">Progress</option>
              <option value="newest">Newest</option>
            </select>
          </div>
          <div className="flex gap-2">
            <label>Filter:</label>
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="border p-2 rounded"
            >
              <option value="all">All</option>
              <option value="active">Active</option>
              <option value="completed">Completed</option>
            </select>
          </div>
        </div>

        {/* ---- Optional Expense Integration ---- */}
        <AddExpenseForm
          onExpenseAdded={(expense) =>
            console.log('Added expense, can tie to goal here:', expense)
          }
        />

        {/* ---- Goals List ---- */}
        <div className="space-y-6 mt-8">
          {sortedGoals.length === 0 ? (
            <p className="text-gray-500">No goals yet. Add one above!</p>
          ) : (
            sortedGoals.map((g) => (
              <GoalCard
                key={g.id}
                goal={g}
                onEdit={editGoal}
                onDelete={deleteGoal}
                onContribute={contributeToGoal}
                monthsLeft={monthsLeft}
              />
            ))
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}

// ✅ Component for Each Goal Card
function GoalCard({ goal, onEdit, onDelete, onContribute, monthsLeft }) {
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    name: goal.name,
    target: goal.target,
    deadline: goal.deadline,
  });
  const [contribution, setContribution] = useState('');

  const progress = Math.min((goal.current / goal.target) * 100, 100);
  const remaining = goal.target - goal.current;
  const monthlySave =
    goal.deadline && goal.deadline !== 'N/A'
      ? Math.max(
          Math.ceil(
            remaining /
              ((new Date(goal.deadline) - new Date()) /
                (1000 * 60 * 60 * 24 * 30))
          ),
          0
        )
      : null;

  const handleSaveEdit = () => {
    onEdit(goal.id, {
      name: form.name,
      target: Number(form.target),
      deadline: form.deadline,
    });
    setEditing(false);
  };

  return (
    <div className="bg-white rounded shadow p-5 hover:shadow-md transition">
      <div className="flex justify-between items-start mb-2">
        {editing ? (
          <div className="flex flex-col gap-2 w-full mr-3">
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="border p-1 rounded w-full"
            />
            <input
              type="number"
              value={form.target}
              onChange={(e) => setForm({ ...form, target: e.target.value })}
              className="border p-1 rounded w-full"
            />
            <input
              type="date"
              value={form.deadline}
              onChange={(e) => setForm({ ...form, deadline: e.target.value })}
              className="border p-1 rounded w-full"
            />
          </div>
        ) : (
          <div>
            <h3 className="text-xl font-semibold">{goal.name}</h3>
            <p className="text-gray-700">
              ₹{goal.current.toLocaleString()} / ₹{goal.target.toLocaleString()} ({progress.toFixed(1)}%)
            </p>
          </div>
        )}

        <div className="flex gap-2">
          {editing ? (
            <>
              <button
                onClick={handleSaveEdit}
                className="text-green-600 font-medium"
              >
                ✅ Save
              </button>
              <button
                onClick={() => setEditing(false)}
                className="text-gray-500"
              >
                ✖ Cancel
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => setEditing(true)}
                className="text-blue-600 hover:underline"
              >
                Edit
              </button>
              <button
                onClick={() => onDelete(goal.id)}
                className="text-red-600 hover:underline"
              >
                Delete
              </button>
            </>
          )}
        </div>
      </div>

      {/* Progress bar (fixed line) */}
      <div className="w-full bg-gray-200 h-2 rounded-full mb-2">
        <div
          className="bg-green-600 h-2 rounded-full transition-all"
          style={{ width: `${progress}%` }}
        ></div>
      </div>

      <p className="text-sm text-gray-500 mb-2">
        Due: {goal.deadline} ({monthsLeft(goal.deadline)})
      </p>

      {monthlySave && (
        <p className="text-sm text-gray-600 mb-3">
          Save about ₹{monthlySave.toLocaleString()} per month to reach your goal.
        </p>
      )}

      {/* Contribute */}
      <div className="flex gap-2 items-center mt-2">
        <input
          type="number"
          placeholder="Add Contribution"
          value={contribution}
          onChange={(e) => setContribution(e.target.value)}
          className="border p-2 rounded w-40"
        />
        <button
          onClick={() => {
            onContribute(goal.id, contribution);
            setContribution('');
          }}
          className="bg-green-600 text-white px-3 py-2 rounded hover:bg-green-700"
        >
          + Add
        </button>

              </div>
    </div>
  );
}