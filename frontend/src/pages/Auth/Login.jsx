// // // // src/pages/Auth/Login.jsx
// // // import { useState } from 'react';
// // // import { login } from '../../services/authService';
// // // import { useAuthStore } from '../../store/useAuthStore';
// // // import { useNavigate } from 'react-router-dom';

// // // export default function Login() {
// // //   const [email, setEmail] = useState('');
// // //   const [password, setPassword] = useState('');
// // //   const { login: authLogin } = useAuthStore();
// // //   const navigate = useNavigate();

// // //   const handleSubmit = async (e) => {
// // //     e.preventDefault();
// // //     try {
// // //       const { token, user } = await login(email, password);
// // //       authLogin(token, user);
// // //       navigate('/onboarding');
// // //     } catch (err) {
// // //       alert('Login failed. Check your credentials.');
// // //     }
// // //   };

// // //   return (
// // //     <div className="flex items-center justify-center min-h-screen bg-gray-50">
// // //       <form onSubmit={handleSubmit} className="card p-6 max-w-sm w-full">
// // //         <h1 className="text-2xl font-bold mb-6">Login to Ekara</h1>
// // //         <input
// // //           type="email"
// // //           placeholder="Email"
// // //           value={email}
// // //           onChange={(e) => setEmail(e.target.value)}
// // //           className="input w-full mb-4"
// // //           required
// // //         />
// // //         <input
// // //           type="password"
// // //           placeholder="Password"
// // //           value={password}
// // //           onChange={(e) => setPassword(e.target.value)}
// // //           className="input w-full mb-6"
// // //           required
// // //         />
// // //         <button type="submit" className="btn btn-primary w-full">Login</button>
// // //         <p className="text-center mt-4">
// // //           No account? <a href="/signup" className="text-blue-600">Sign up</a>
// // //         </p>
// // //       </form>
// // //     </div>
// // //   );
// // // }

// // import { useState } from 'react';
// // import { login } from '../../services/authService';
// // import { useAuthStore } from '../../store/useAuthStore';
// // import { useNavigate } from 'react-router-dom';

// // export default function Login() {
// //   const [email, setEmail] = useState('');
// //   const [password, setPassword] = useState('');
// //   const { login: authLogin } = useAuthStore();
// //   const navigate = useNavigate();

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();
// //     try {
// //       const { token, user } = await login(email, password);
// //       authLogin(token, user);
// //       navigate('/onboarding'); // Redirect after login
// //     } catch (err) {
// //       alert('Login failed. Check your credentials.');
// //     }
// //   };

// //   return (
// //     <div className="flex items-center justify-center min-h-screen bg-gray-50">
// //       <form onSubmit={handleSubmit} className="card p-6 max-w-sm w-full">
// //         <h1 className="text-2xl font-bold mb-6">Login to Ekara</h1>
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
// //         <button type="submit" className="btn btn-primary w-full">Login</button>
// //         <p className="text-center mt-4">
// //           No account? <a href="/signup" className="text-blue-600">Sign up</a>
// //         </p>
// //       </form>
// //     </div>
// //   );
// // }



// import { useState } from 'react';
// import { useNavigate, Link } from 'react-router-dom';
// import { useAuthStore } from '../../store/useAuthStore';
// import { login as loginService } from '../../services/authService';

// export default function Login() {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [error, setError] = useState('');
//   const navigate = useNavigate();
//   const { login } = useAuthStore();

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const { token, user } = await loginService(email, password);
//       login(token, user);
//       navigate('/dashboard');
//     } catch (err) {
//       console.error(err);
//       setError('Invalid credentials');
//     }
//   };

//   return (
//     <div className="flex justify-center items-center min-h-screen">
//       <form onSubmit={handleSubmit} className="p-6 border rounded-lg shadow-lg w-80 bg-white">
//         <h2 className="text-xl font-semibold mb-4 text-center">Login</h2>
//         <input
//           type="email"
//           className="w-full mb-3 p-2 border rounded"
//           placeholder="Email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//         />
//         <input
//           type="password"
//           className="w-full mb-3 p-2 border rounded"
//           placeholder="Password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//         />
//         {error && <p className="text-red-500 text-sm">{error}</p>}
//         <button className="w-full bg-blue-500 text-white py-2 rounded mt-2">Login</button>
//         <p className="text-center mt-3 text-sm">
//           No account? <Link to="/signup" className="text-blue-600">Sign up</Link>
//         </p>
//       </form>
//     </div>
//   );
// }

import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthStore } from '../../store/useAuthStore';
import { login as loginService } from '../../services/authService';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login } = useAuthStore();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { token, user } = await loginService(email, password);
      login(token, user);
      navigate('/dashboard');
    } catch (err) {
      console.error('Login failed:', err);
      setError('Invalid credentials');
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen">
      <form
        onSubmit={handleSubmit}
        className="p-6 border rounded-lg shadow-lg w-80 bg-white"
      >
        <h2 className="text-xl font-semibold mb-4 text-center">Login</h2>
        <input
          type="email"
          className="w-full mb-3 p-2 border rounded"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          className="w-full mb-3 p-2 border rounded"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {error && <p className="text-red-500 text-sm">{error}</p>}
        <button className="w-full bg-blue-500 text-white py-2 rounded mt-2">
          Login
        </button>
        <p className="text-center mt-3 text-sm">
          No account?{' '}
          <Link to="/signup" className="text-blue-600">
            Sign up
          </Link>
        </p>
      </form>
    </div>
  );
}