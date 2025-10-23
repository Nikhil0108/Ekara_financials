// src/pages/Onboarding.jsx
import { useState } from 'react';
import Button from '../components/ui/Button';
import OnboardingStep1 from '../components/forms/OnboardingStep1';
import DashboardLayout from '../components/layout/DashboardLayout';
import { useNavigate } from 'react-router-dom';

const steps = ['Basic Info', 'Expenses', 'Family', 'Risk'];

export default function Onboarding() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState({});
  const navigate = useNavigate();

  const next = () => setStep(s => s + 1);
  const prev = () => setStep(s => s - 1);

  const submit = async () => {
    try {
      await fetch('/api/users/onboarding', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${localStorage.getItem('token')}` },
        body: JSON.stringify(data),
      });
      navigate('/dashboard');
    } catch (err) {
      alert('Error saving data.');
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-2xl mx-auto p-6">
        <h1 className="text-2xl font-bold mb-6">Let's Set Up Your Profile</h1>
        <div className="mb-6">
          <div className="flex">
            {steps.map((s, i) => (
              <div key={i} className={`px-4 py-2 ${i === step ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}>
                {s}
              </div>
            ))}
          </div>
        </div>

        {step === 0 && <OnboardingStep1 data={data} onDataChange={(e) => setData({ ...data, [e.target.name]: e.target.value })} />}
        {step === 1 && <div>Monthly Expenses Step - Similar Implementation</div>}
        {step === 2 && <div>Family Info Step</div>}
        {step === 3 && <div>Risk Profile Step</div>}

        <div className="flex justify-between mt-8">
          {step > 0 && <Button variant="outline" onClick={prev}>← Back</Button>}
          {step < 3 ? <Button onClick={next}>Next →</Button> : <Button onClick={submit}>Complete</Button>}
        </div>
      </div>
    </DashboardLayout>
  );
}