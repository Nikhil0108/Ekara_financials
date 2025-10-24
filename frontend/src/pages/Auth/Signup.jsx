// // // src/pages/Auth/Signup.jsx
// // import { useState } from 'react';
// // import { signup } from '../../services/authService';
// // import { useNavigate } from 'react-router-dom';

// // export default function Signup() {
// //   const [email, setEmail] = useState('');
// //   const [password, setPassword] = useState('');
// //   const navigate = useNavigate();

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();
// //     try {
// //       await signup(email, password);
// //       alert('Account created! Please log in.');
// //       navigate('/login');
// //     } catch (err) {
// //       alert('Signup failed.');
// //     }
// //   };

// //   return (
// //     <div className="flex items-center justify-center min-h-screen bg-gray-50">
// //       <form onSubmit={handleSubmit} className="card p-6 max-w-sm w-full">
// //         <h1 className="text-2xl font-bold mb-6">Create Account</h1>
// //         <input
// //           type="email"
// //           placeholder="Email"
// //           value={email}
// //           onChange={(e) => setEmail(e.target.value)}
// //           className="input w-full mb-4"
// //           required
// //         />
// //         <input
// //           type="password"
// //           placeholder="Password"
// //           value={password}
// //           onChange={(e) => setPassword(e.target.value)}
// //           className="input w-full mb-6"
// //           required
// //         />
// //         <button type="submit" className="btn btn-primary w-full">Sign Up</button>
// //         <p className="text-center mt-4">
// //           Already have an account? <a href="/login" className="text-blue-600">Login</a>
// //         </p>
// //       </form>
// //     </div>
// //   );
// // }


// import { useState } from 'react';
// import { signup } from '../../services/authService';
// import { useNavigate } from 'react-router-dom';

// export default function Signup() {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       await signup(email, password);
//       alert('Account created! Please log in.');
//       navigate('/login'); // Redirect after signup
//     } catch (err) {
//       alert('Signup failed.');
//     }
//   };

//   return (
//     <div className="flex items-center justify-center min-h-screen bg-gray-50">
//       <form onSubmit={handleSubmit} className="card p-6 max-w-sm w-full">
//         <h1 className="text-2xl font-bold mb-6">Create Account</h1>
//         <input
//           type="email"
//           placeholder="Email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           className="input w-full mb-4"
//           required
//         />
//         <input
//           type="password"
//           placeholder="Password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           className="input w-full mb-6"
//           required
//         />
//         <button type="submit" className="btn btn-primary w-full">Sign Up</button>
//         <p className="text-center mt-4">
//           Already have an account? <a href="/login" className="text-blue-600">Login</a>
//         </p>
//       </form>
//     </div>
//   );
// }


// src/pages/Auth/Signup.jsx
import { useState } from 'react';
import { signup } from '../../services/authService';
import { useNavigate } from 'react-router-dom';

export default function Signup() {
  const [form, setForm] = useState({ email: '', password: '', name: '' });
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await signup(form.email, form.password, form.name);
      alert('✅ Account created! Please log in.');
      navigate('/login');
    } catch (err) {
      console.error('Signup error:', err);
      const msg =
        err.response?.data?.message ||
        err.message ||
        'Signup failed. Please try again.';
      alert(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <form
        onSubmit={handleSubmit}
        className="card p-6 max-w-sm w-full shadow-md bg-white"
      >
        <h1 className="text-2xl font-bold mb-6 text-center">
          Create Account
        </h1>

        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
          className="input w-full mb-3"
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="input w-full mb-3"
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          className="input w-full mb-6"
          required
        />

        <button
          type="submit"
          className="btn btn-primary w-full"
          disabled={loading}
        >
          {loading ? 'Creating Account…' : 'Sign Up'}
        </button>

        <p className="text-center mt-4 text-sm">
          Already have an account?{' '}
          <a href="/login" className="text-blue-600">
            Login
          </a>
        </p>
      </form>
    </div>
  );
}
