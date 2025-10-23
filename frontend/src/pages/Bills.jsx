// src/pages/Bills.jsx
import DashboardLayout from '../components/layout/DashboardLayout';

export default function Bills() {
  const bills = [
    { id: 1, name: 'Electricity', amount: 4500, dueDate: '2025-10-15', status: 'pending' },
    { id: 2, name: 'Netflix', amount: 750, dueDate: '2025-10-20', status: 'paid' },
  ];

  return (
    <DashboardLayout>
      <div className="max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold mb-6">Recurring Bills</h1>
        <table className="table-auto w-full">
          <thead>
            <tr className="text-left border-b">
              <th>Name</th>
              <th>Amount</th>
              <th>Due Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {bills.map(b => (
              <tr key={b.id} className="border-b">
                <td className="py-2">{b.name}</td>
                <td>₹{b.amount}</td>
                <td>{b.dueDate}</td>
                <td>
                  <span className={`px-2 py-1 rounded text-xs ${b.status === 'paid' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                    {b.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
}