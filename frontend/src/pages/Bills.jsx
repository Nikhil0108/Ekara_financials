// // src/pages/Bills.jsx
// import DashboardLayout from '../components/layout/DashboardLayout';

// export default function Bills() {
//   const bills = [
//     { id: 1, name: 'Electricity', amount: 4500, dueDate: '2025-10-15', status: 'pending' },
//     { id: 2, name: 'Netflix', amount: 750, dueDate: '2025-10-20', status: 'paid' },
//   ];

//   return (
//     <DashboardLayout>
//       <div className="max-w-2xl mx-auto">
//         <h1 className="text-2xl font-bold mb-6">Recurring Bills</h1>
//         <table className="table-auto w-full">
//           <thead>
//             <tr className="text-left border-b">
//               <th>Name</th>
//               <th>Amount</th>
//               <th>Due Date</th>
//               <th>Status</th>
//             </tr>
//           </thead>
//           <tbody>
//             {bills.map(b => (
//               <tr key={b.id} className="border-b">
//                 <td className="py-2">{b.name}</td>
//                 <td>₹{b.amount}</td>
//                 <td>{b.dueDate}</td>
//                 <td>
//                   <span className={`px-2 py-1 rounded text-xs ${b.status === 'paid' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
//                     {b.status}
//                   </span>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </DashboardLayout>
//   );
// }





import { useState } from 'react';
import DashboardLayout from '../components/layout/DashboardLayout';

export default function Bills() {
  // Initial demo data
  const [bills, setBills] = useState([
    { id: 1, name: 'Electricity', amount: 4500, dueDate: '2025-10-15', status: 'pending' },
    { id: 2, name: 'Netflix', amount: 750, dueDate: '2025-10-20', status: 'paid' },
  ]);

  // States for controlling UI
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({});
  const [isAdding, setIsAdding] = useState(false);

  // --- CRUD HANDLERS --- //

  // Handle input changes
  const handleChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  // Start editing existing bill
  const handleEdit = (bill) => {
    setEditingId(bill.id);
    setFormData(bill);
    setIsAdding(false);
  };

  // Start adding new bill
  const handleAddNew = () => {
    setIsAdding(true);
    setEditingId(null);
    setFormData({
      name: '',
      amount: '',
      dueDate: '',
      status: 'pending',
    });
  };

  // Cancel editing/adding
  const handleCancel = () => {
    setEditingId(null);
    setIsAdding(false);
    setFormData({});
  };

  // Save new or edited bill
  const handleSave = () => {
    if (isAdding) {
      const newBill = { ...formData, id: Date.now() };
      setBills([...bills, newBill]);
      setIsAdding(false);
    } else {
      setBills(bills.map((b) => (b.id === editingId ? { ...b, ...formData } : b)));
      setEditingId(null);
    }
    setFormData({});
  };

  // Delete a bill
  const handleDelete = (id) => {
    if (confirm('Are you sure you want to delete this bill?')) {
      setBills(bills.filter((b) => b.id !== id));
      if (editingId === id) handleCancel();
    }
  };

  // --- RENDER --- //

  // Utility for displaying colored status labels
  const renderStatusBadge = (status) => (
    <span
      className={`px-2 py-1 rounded text-xs ${
        status === 'paid'
          ? 'bg-green-100 text-green-800'
          : 'bg-red-100 text-red-800'
      }`}
    >
      {status}
    </span>
  );

  return (
    <DashboardLayout>
      <div className="max-w-3xl mx-auto">
        {/* Header Row */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">Recurring Bills</h1>
          {!isAdding && (
            <button
              onClick={handleAddNew}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm"
            >
              + Add Bill
            </button>
          )}
        </div>

        {/* Table */}
        <table className="table-auto w-full border-collapse">
          <thead>
            <tr className="text-left border-b bg-gray-50">
              <th className="py-2">Name</th>
              <th>Amount</th>
              <th>Due Date</th>
              <th>Status</th>
              <th className="text-right pr-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {/* Add Mode */}
            {isAdding && (
              <tr className="border-b bg-yellow-50">
                <td className="py-2">
                  <input
                    className="border rounded px-2 py-1 w-full"
                    placeholder="Bill name"
                    value={formData.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                  />
                </td>
                <td>
                  <input
                    type="number"
                    className="border rounded px-2 py-1 w-24"
                    placeholder="Amount"
                    value={formData.amount}
                    onChange={(e) => handleChange('amount', Number(e.target.value))}
                  />
                </td>
                <td>
                  <input
                    type="date"
                    className="border rounded px-2 py-1"
                    value={formData.dueDate}
                    onChange={(e) => handleChange('dueDate', e.target.value)}
                  />
                </td>
                <td>
                  <select
                    className="border rounded px-2 py-1"
                    value={formData.status}
                    onChange={(e) => handleChange('status', e.target.value)}
                  >
                    <option value="pending">Pending</option>
                    <option value="paid">Paid</option>
                  </select>
                </td>
                <td className="text-right space-x-2 pr-4">
                  <button
                    onClick={handleSave}
                    className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded text-sm"
                  >
                    Save
                  </button>
                  <button
                    onClick={handleCancel}
                    className="bg-gray-300 hover:bg-gray-400 text-black px-3 py-1 rounded text-sm"
                  >
                    Cancel
                  </button>
                </td>
              </tr>
            )}

            {/* Bills Rows */}
            {bills.map((b) => (
              <tr key={b.id} className="border-b">
                {editingId === b.id ? (
                  <>
                    <td className="py-2">
                      <input
                        className="border rounded px-2 py-1 w-full"
                        value={formData.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                      />
                    </td>
                    <td>
                      <input
                        type="number"
                        className="border rounded px-2 py-1 w-24"
                        value={formData.amount}
                        onChange={(e) =>
                          handleChange('amount', Number(e.target.value))
                        }
                      />
                    </td>
                    <td>
                      <input
                        type="date"
                        className="border rounded px-2 py-1"
                        value={formData.dueDate}
                        onChange={(e) =>
                          handleChange('dueDate', e.target.value)
                        }
                      />
                    </td>
                    <td>
                      <select
                        className="border rounded px-2 py-1"
                        value={formData.status}
                        onChange={(e) =>
                          handleChange('status', e.target.value)
                        }
                      >
                        <option value="pending">Pending</option>
                        <option value="paid">Paid</option>
                      </select>
                    </td>
                    <td className="text-right space-x-2 pr-4">
                      <button
                        onClick={handleSave}
                        className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded text-sm"
                      >
                        Save
                      </button>
                      <button
                        onClick={handleCancel}
                        className="bg-gray-300 hover:bg-gray-400 text-black px-3 py-1 rounded text-sm"
                      >
                        Cancel
                      </button>
                    </td>
                  </>
                ) : (
                  <>
                    <td className="py-2">{b.name}</td>
                    <td>₹{b.amount}</td>
                    <td>{b.dueDate}</td>
                    <td>{renderStatusBadge(b.status)}</td>
                    <td className="text-right space-x-3 pr-4">
                      <button
                        onClick={() => handleEdit(b)}
                        className="text-blue-600 hover:underline text-sm"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(b.id)}
                        className="text-red-600 hover:underline text-sm"
                      >
                        Delete
                      </button>
                    </td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>

        {/* Message if no bills */}
        {bills.length === 0 && !isAdding && (
          <p className="text-sm text-gray-500 mt-4 text-center">
            No bills found. Click <strong>+ Add Bill</strong> to create one.
          </p>
        )}
      </div>
    </DashboardLayout>
  );
}