import { useState } from 'react';
import { createExpense } from '../../services/financialService';   // ✅ named import

export default function AddExpenseForm({ onExpenseAdded }) {
  const [form, setForm] = useState({
    name: '',
    amount: '',
    category: 'Food',
    date: new Date().toISOString().split('T')[0],
  });

  const submit = async (e) => {
    e.preventDefault();
    try {
      const expense = await createExpense(form);  // ✅ direct call
      onExpenseAdded?.(expense);
      setForm({
        name: '',
        amount: '',
        category: 'Food',
        date: new Date().toISOString().split('T')[0],
      });
    } catch (err) {
      console.error('❌ Error creating expense:', err);
      alert('Failed to add expense. Please try again.');
    }
  };

  return (
    <form
      onSubmit={submit}
      className="space-y-3 bg-white p-4 rounded shadow"
    >
      <input
        placeholder="Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        className="input w-full"
        required
      />

      <input
        type="number"
        placeholder="Amount"
        value={form.amount}
        onChange={(e) => setForm({ ...form, amount: e.target.value })}
        className="input w-full"
        required
      />

      <select
        value={form.category}
        onChange={(e) => setForm({ ...form, category: e.target.value })}
        className="input w-full"
      >
        {['Food', 'Travel', 'Shopping', 'Bills', 'Entertainment', 'Health'].map(
          (cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          )
        )}
      </select>

      <input
        type="date"
        value={form.date}
        onChange={(e) => setForm({ ...form, date: e.target.value })}
        className="input w-full"
      />

      <button type="submit" className="btn btn-primary">
        Add Expense
      </button>
    </form>
  );
}