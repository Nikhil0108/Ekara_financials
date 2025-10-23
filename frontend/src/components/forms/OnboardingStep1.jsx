// src/components/forms/OnboardingStep1.jsx
export default function OnboardingStep1({ data, onDataChange }) {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Basic Information</h2>
      <input
        name="name"
        placeholder="Full Name"
        value={data.name || ''}
        onChange={onDataChange}
        className="input w-full"
      />
      <input
        name="age"
        type="number"
        placeholder="Age"
        value={data.age || ''}
        onChange={onDataChange}
        className="input w-full"
      />
      <input
        name="occupation"
        placeholder="Occupation"
        value={data.occupation || ''}
        onChange={onDataChange}
        className="input w-full"
      />
      <input
        name="city"
        placeholder="City"
        value={data.city || ''}
        onChange={onDataChange}
        className="input w-full"
      />
      <input
        name="monthlyIncome"
        type="number"
        placeholder="Monthly Income (₹)"
        value={data.monthlyIncome || ''}
        onChange={onDataChange}
        className="input w-full"
      />
      <input
        name="phone"
        placeholder="Phone"
        value={data.phone || ''}
        onChange={onDataChange}
        className="input w-full"
      />
    </div>
  );
}