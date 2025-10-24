// // import { useAuthStore } from '../store/useAuthStore';
// // import { useEffect } from 'react';
// // import { useNavigate, Outlet } from 'react-router-dom';

// // export default function ProtectedRoute() {
// //   const { token } = useAuthStore();
// //   const navigate = useNavigate();

// //   useEffect(() => {
// //     if (!token) navigate('/login');
// //   }, [token, navigate]);

// //   if (!token) return <div style={{ textAlign: 'center', marginTop: '50px' }}>Redirecting...</div>;

// //   return <Outlet />;
// // }

// import { useAuthStore } from '../store/useAuthStore';
// import { Outlet, Navigate } from 'react-router-dom';

// export default function ProtectedRoute() {
//   const { token } = useAuthStore();

//   if (!token) {
//     return <Navigate to="/login" replace />;
//   }

//   return <Outlet />;
// }
import { Navigate, Outlet } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';

export default function ProtectedRoute() {
  const { token } = useAuthStore();

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}