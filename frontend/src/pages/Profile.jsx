// // src/pages/Profile.jsx
// import DashboardLayout from '../components/layout/DashboardLayout';
// import { useAuthStore } from '../store/useAuthStore';

// export default function Profile() {
//   const { user } = useAuthStore();

//   return (
//     <DashboardLayout>
//       <div className="max-w-lg mx-auto p-6">
//         <h1 className="text-2xl font-bold mb-6">Your Profile</h1>
//         <div className="card space-y-3">
//           <p><strong>Name:</strong> {user?.basicInfo?.name}</p>
//           <p><strong>Email:</strong> {user?.email}</p>
//           <p><strong>City:</strong> {user?.basicInfo?.city}</p>
//           <p><strong>Monthly Income:</strong> ₹{user?.basicInfo?.monthlyIncome?.toLocaleString()}</p>
//           <p><strong>Age:</strong> {user?.basicInfo?.age}</p>
//         </div>
//       </div>
//     </DashboardLayout>
//   );
// }

// src/pages/Profile.jsx
import { useState, useEffect } from 'react';
import DashboardLayout from '../components/layout/DashboardLayout';
import { useAuthStore } from '../store/useAuthStore';

export default function Profile() {
  const { user, updateUser, logout } = useAuthStore();

  const [profile, setProfile] = useState({
    name: '',
    email: '',
    age: '',
    city: '',
    occupation: '',
    monthlyIncome: '',
    avatar: '', // base64 data or external link
  });

  const [isEditing, setIsEditing] = useState(false);
  const [imgPreview, setImgPreview] = useState('');

  // ---- Load data from store/localStorage ----
  useEffect(() => {
    if (user) {
      const data = {
        name: user.basicInfo?.name || '',
        email: user.email || '',
        city: user.basicInfo?.city || '',
        age: user.basicInfo?.age || '',
        occupation: user.basicInfo?.occupation || '',
        monthlyIncome: user.basicInfo?.monthlyIncome || '',
        avatar: user.basicInfo?.avatar || '',
      };
      setProfile(data);
      setImgPreview(data.avatar);
    }
  }, [user]);

  // ---- Handle input change ----
  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
  };

  // ---- Handle avatar upload ----
  const handleAvatarUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImgPreview(reader.result);
        setProfile((prev) => ({ ...prev, avatar: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  // ---- Save Profile ----
  const handleSave = () => {
    try {
      const updatedUser = {
        ...user,
        email: profile.email,
        basicInfo: {
          ...user.basicInfo,
          name: profile.name,
          city: profile.city,
          age: Number(profile.age) || 0,
          occupation: profile.occupation,
          monthlyIncome: Number(profile.monthlyIncome) || 0,
          avatar: profile.avatar,
        },
      };

      updateUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
      setIsEditing(false);
      alert('✅ Profile updated successfully!');
    } catch (error) {
      console.error('Error updating profile:', error);
      alert('⚠️ Failed to update profile. Try again.');
    }
  };

  // ---- Reset Profile ----
  const handleReset = () => {
    if (
      confirm('Are you sure you want to reset your profile? This cannot be undone.')
    ) {
      const blank = {
        name: '',
        email: '',
        city: '',
        occupation: '',
        age: '',
        monthlyIncome: '',
        avatar: '',
      };
      setProfile(blank);
      setImgPreview('');
      updateUser({
        ...user,
        email: '',
        basicInfo: blank,
      });
      localStorage.removeItem('user');
    }
  };

  // ---- Derived info ----
  const yearlyIncome =
    profile.monthlyIncome && !isNaN(profile.monthlyIncome)
      ? Number(profile.monthlyIncome) * 12
      : 0;
  const savingsAdvice =
    yearlyIncome > 0
      ? `You could aim to save around ₹${Math.floor(
          0.2 * yearlyIncome
        ).toLocaleString()} a year (20% savings goal).`
      : '';

  return (
    <DashboardLayout>
      <div className="max-w-3xl mx-auto p-6">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Your Profile</h1>
          {isEditing ? (
            <div className="space-x-2">
              <button
                onClick={handleSave}
                className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
              >
                Save
              </button>
              <button
                onClick={() => setIsEditing(false)}
                className="bg-gray-300 text-gray-700 px-3 py-1 rounded hover:bg-gray-400"
              >
                Cancel
              </button>
            </div>
          ) : (
            <div className="space-x-2">
              <button
                onClick={() => setIsEditing(true)}
                className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
              >
                Edit
              </button>
              <button
                onClick={handleReset}
                className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
              >
                Reset
              </button>
            </div>
          )}
        </div>

        {/* Profile Card */}
        <div className="bg-white shadow rounded-lg p-6">
          <div className="flex flex-col sm:flex-row items-center gap-6 border-b pb-4 mb-6">
            <div className="relative w-24 h-24 rounded-full overflow-hidden">
              {imgPreview ? (
                <img
                  src={imgPreview}
                  alt="Profile Avatar"
                  className="object-cover w-full h-full"
                />
              ) : (
                <div className="bg-gray-200 flex items-center justify-center w-full h-full text-gray-500 text-3xl">
                  👤
                </div>
              )}

              {isEditing && (
                <label
                  htmlFor="avatarUpload"
                  className="absolute bottom-0 right-0 bg-blue-600 text-white p-1 rounded-full cursor-pointer"
                  title="Upload new avatar"
                >
                  📷
                </label>
              )}

              <input
                type="file"
                id="avatarUpload"
                accept="image/*"
                onChange={handleAvatarUpload}
                className="hidden"
              />
            </div>

            <div className="text-center sm:text-left">
              <h2 className="text-xl font-semibold">
                {profile.name || 'Your Name'}
              </h2>
              <p className="text-gray-600">{profile.email || 'No email'}</p>
            </div>
          </div>

          {/* Editable fields */}
          {isEditing ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <ProfileField
                label="Full Name"
                name="name"
                value={profile.name}
                onChange={handleChange}
              />
              <ProfileField
                label="Email"
                name="email"
                value={profile.email}
                onChange={handleChange}
                type="email"
              />
              <ProfileField
                label="City"
                name="city"
                value={profile.city}
                onChange={handleChange}
              />
              <ProfileField
                label="Occupation"
                name="occupation"
                value={profile.occupation}
                onChange={handleChange}
              />
              <ProfileField
                label="Age"
                name="age"
                value={profile.age}
                onChange={handleChange}
                type="number"
              />
              <ProfileField
                label="Monthly Income (₹)"
                name="monthlyIncome"
                value={profile.monthlyIncome}
                onChange={handleChange}
                type="number"
              />
            </div>
          ) : (
            <div className="text-gray-700 space-y-2">
              <ProfileRow label="City" value={profile.city} />
              <ProfileRow label="Occupation" value={profile.occupation} />
              <ProfileRow label="Age" value={profile.age} />
              <ProfileRow
                label="Monthly Income"
                value={
                  profile.monthlyIncome
                    ? `₹${Number(profile.monthlyIncome).toLocaleString()}`
                    : '—'
                }
              />
            </div>
          )}
        </div>

        {/* Income Summary */}
        {yearlyIncome > 0 && (
          <div className="mt-6 bg-blue-50 border border-blue-200 p-4 rounded">
            <p className="text-blue-800 font-medium">
              Estimated Annual Income: ₹{yearlyIncome.toLocaleString()}
            </p>
            <p className="text-blue-700 mt-1">{savingsAdvice}</p>
          </div>
        )}

        {/* Logout */}
        <div className="text-right mt-6">
          <button
            onClick={logout}
            className="text-red-600 hover:underline text-sm"
          >
            Logout
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
}

// ---- Reusable Input Field ----
function ProfileField({ label, name, value, onChange, type = 'text' }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-600 mb-1">
        {label}
      </label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        className="w-full border border-gray-300 rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>
  );
}

// ---- Display Row ----
function ProfileRow({ label, value }) {
  return (
    <p>
      <span className="font-semibold">{label}: </span>
      {value || <span className="text-gray-400">Not provided</span>}
    </p>
  );
}