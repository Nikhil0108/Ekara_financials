// src/components/forms/AddExpenseForm.jsx
import { useState } from 'react';
import api from '../../services/financialService';

export default function AddExpenseForm({ onExpenseAdded }) {
  const [form, setForm] = useState({ name: '', amount: '', category: 'Food', date: new Date().toISOString().split('T')[0] });

  const submit = async (e) => {
    e.preventDefault();
    const expense = await api.createExpense(form);
    onExpenseAdded(expense);
    setForm({ name: '', amount: '', category: 'Food', date: new Date().toISOString().split('T')[0] });
  };

  return (
    <form onSubmit={submit} className="space-y-3 bg-white p-4 rounded shadow">
      <input
        placeholder="Name"
        value={form.name}
        onChange={e => setForm({ ...form, name: e.target.value })}
        className="input w-full"
        required
      />
      <input
        type="number"
        placeholder="Amount"
        value={form.amount}
        onChange={e => setForm({ ...form, amount: e.target.value })}
        className="input w-full"
        required
      />
      <select
        value={form.category}
        onChange={e => setForm({ ...form, category: e.target.value })}
        className="input w-full"
      >
        {['Food', 'Travel', 'Shopping', 'Bills', 'Entertainment', 'Health'].map(cat => (
          <option key={cat} value={cat}>{cat}</option>
        ))}
      </select>
      <input type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} className="input w-full" />
      <button type="submit" className="btn btn-primary">Add Expense</button>
    </form>
  );
}