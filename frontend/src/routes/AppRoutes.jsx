


// // // // // // // // import { Routes, Route } from 'react-router-dom';
// // // // // // // // import Dashboard from '../pages/Dashboard';
// // // // // // // // import Onboarding from '../pages/Onboarding';
// // // // // // // // import Login from '../pages/Auth/Login';
// // // // // // // // import Signup from '../pages/Auth/Signup';
// // // // // // // // import Marketplace from '../pages/Marketplace';
// // // // // // // // import ProtectedRoute from './ProtectedRoute';

// // // // // // // // export default function AppRoutes() {
// // // // // // // //   return (
// // // // // // // //     <Routes>
// // // // // // // //       {/* Root route */}
// // // // // // // //       <Route path="/" element={<div style={{ textAlign: 'center', marginTop: '50px' }}>🏠 Welcome Home</div>} />

// // // // // // // //       {/* Public routes */}
// // // // // // // //       <Route path="/login" element={<Login />} />
// // // // // // // //       <Route path="/signup" element={<Signup />} />

// // // // // // // //       {/* Protected routes */}
// // // // // // // //       <Route element={<ProtectedRoute />}>
// // // // // // // //         <Route path="/onboarding" element={<Onboarding />} />
// // // // // // // //         <Route path="/dashboard" element={<Dashboard />} />
// // // // // // // //         <Route path="/marketplace" element={<Marketplace />} />
// // // // // // // //         <Route path="/goals" element={<div>Goals Page</div>} />
// // // // // // // //         <Route path="/bills" element={<div>Bills Page</div>} />
// // // // // // // //         <Route path="/profile" element={<div>Profile Page</div>} />
// // // // // // // //       </Route>

// // // // // // // //       {/* Catch-all */}
// // // // // // // //       <Route path="*" element={<Login />} />
// // // // // // // //     </Routes>
// // // // // // // //   );
// // // // // // // // }



// // // // // // // // // import { Routes, Route } from 'react-router-dom';
// // // // // // // // // import Login from '../pages/Auth/Login';

// // // // // // // // // export default function AppRoutes() {
// // // // // // // // //   return (
// // // // // // // // //     <Routes>
// // // // // // // // //       <Route path="/" element={<div style={{ textAlign: 'center', marginTop: '50px', color: 'green' }}>🏠 Root Route Reached!</div>} />
      
// // // // // // // // //       {/* Real login page */}
// // // // // // // // //       <Route path="/login" element={<Login />} />

// // // // // // // // //       {/* Dummy signup page */}
// // // // // // // // //       <Route path="/signup" element={<div style={{ textAlign: 'center', marginTop: '50px', color: 'purple' }}>✍️ Signup Route Reached!</div>} />

// // // // // // // // //       {/* Dummy protected routes */}
// // // // // // // // //       <Route path="/dashboard" element={<div style={{ textAlign: 'center', marginTop: '50px', color: 'orange' }}>📊 Dashboard Route Reached!</div>} />
// // // // // // // // //       <Route path="/onboarding" element={<div style={{ textAlign: 'center', marginTop: '50px', color: 'teal' }}>🚀 Onboarding Route Reached!</div>} />
// // // // // // // // //       <Route path="/marketplace" element={<div style={{ textAlign: 'center', marginTop: '50px', color: 'red' }}>🛒 Marketplace Route Reached!</div>} />

// // // // // // // // //       {/* Catch-all */}
// // // // // // // // //       <Route path="*" element={<div style={{ textAlign: 'center', marginTop: '50px', color: 'black' }}>❌ Route Not Found!</div>} />
// // // // // // // // //     </Routes>
// // // // // // // // //   );
// // // // // // // // // }



// // // // import { Routes, Route } from 'react-router-dom';
// // // // import Login from '../pages/Auth/Login';
// // // // import Signup from '../pages/Auth/Signup';
// // // // import ProtectedRoute from './ProtectedRoute';

// // // // export default function AppRoutes() {
// // // //   return (
// // // //     <Routes>
// // // //       {/* Root route */}
// // // //       <Route
// // // //         path="/"
// // // //         element={
// // // //           <div style={{ textAlign: 'center', marginTop: '50px', color: 'green' }}>
// // // //             🏠 Welcome Home
// // // //           </div>
// // // //         }
// // // //       />

// // // //       {/* Public routes */}
// // // //       <Route path="/login" element={<Login />} />
// // // //       <Route
// // // //         path="/signup"
// // // //         element={
// // // //           <div style={{ textAlign: 'center', marginTop: '50px', color: 'purple' }}>
// // // //             ✍️ Signup Page
// // // //           </div>
// // // //         }
// // // //       />

// // // //       {/* Protected routes */}
// // // //       <Route element={<ProtectedRoute />}>
// // // //         <Route
// // // //           path="/dashboard"
// // // //           element={
// // // //             <div style={{ textAlign: 'center', marginTop: '50px', color: 'orange' }}>
// // // //               📊 Dashboard Page
// // // //             </div>
// // // //           }
// // // //         />
// // // //         <Route
// // // //           path="/onboarding"
// // // //           element={
// // // //             <div style={{ textAlign: 'center', marginTop: '50px', color: 'teal' }}>
// // // //               🚀 Onboarding Page
// // // //             </div>
// // // //           }
// // // //         />
// // // //         <Route
// // // //           path="/marketplace"
// // // //           element={
// // // //             <div style={{ textAlign: 'center', marginTop: '50px', color: 'red' }}>
// // // //               🛒 Marketplace Page
// // // //             </div>
// // // //           }
// // // //         />
// // // //         <Route
// // // //           path="/goals"
// // // //           element={
// // // //             <div style={{ textAlign: 'center', marginTop: '50px', color: 'pink' }}>
// // // //               🎯 Goals Page
// // // //             </div>
// // // //           }
// // // //         />
// // // //         <Route
// // // //           path="/bills"
// // // //           element={
// // // //             <div style={{ textAlign: 'center', marginTop: '50px', color: 'brown' }}>
// // // //               💸 Bills Page
// // // //             </div>
// // // //           }
// // // //         />
// // // //         <Route
// // // //           path="/profile"
// // // //           element={
// // // //             <div style={{ textAlign: 'center', marginTop: '50px', color: 'gray' }}>
// // // //               👤 Profile Page
// // // //             </div>
// // // //           }
// // // //         />
// // // //       </Route>

// // // //       {/* Catch-all */}
// // // //       <Route
// // // //         path="*"
// // // //         element={
// // // //           <div style={{ textAlign: 'center', marginTop: '50px', color: 'black' }}>
// // // //             ❌ Route Not Found!
// // // //           </div>
// // // //         }
// // // //       />
// // // //     </Routes>
// // // //   );
// // // // }

// // // // // import { Routes, Route } from 'react-router-dom';
// // // // // import Login from '../pages/Auth/Login';
// // // // // import Signup from '../pages/Auth/Signup';
// // // // // import Dashboard from '../pages/Dashboard';
// // // // // import Onboarding from '../pages/Onboarding';
// // // // // import Marketplace from '../pages/Marketplace';
// // // // // import ProtectedRoute from './ProtectedRoute';

// // // // // export default function AppRoutes() {
// // // // //   return (
// // // // //     <Routes>
// // // // //       {/* Root */}
// // // // //       <Route path="/" element={<div style={{ textAlign: 'center', marginTop: '50px', color: 'green' }}>🏠 Welcome Home</div>} />

// // // // //       {/* Public */}
// // // // //       <Route path="/login" element={<Login />} />
// // // // //       <Route path="/signup" element={<Signup />} />

// // // // //       {/* Protected */}
// // // // //       <Route element={<ProtectedRoute />}>
// // // // //         <Route path="/onboarding" element={<Onboarding />} />
// // // // //         <Route path="/dashboard" element={<Dashboard />} />
// // // // //         <Route path="/marketplace" element={<Marketplace />} />
// // // // //         <Route path="/goals" element={<div style={{ textAlign: 'center', marginTop: '50px' }}>🎯 Goals Page</div>} />
// // // // //         <Route path="/bills" element={<div style={{ textAlign: 'center', marginTop: '50px' }}>💸 Bills Page</div>} />
// // // // //         <Route path="/profile" element={<div style={{ textAlign: 'center', marginTop: '50px' }}>👤 Profile Page</div>} />
// // // // //       </Route>

// // // // //       {/* Catch-all */}
// // // // //       <Route path="*" element={<Login />} />
// // // // //     </Routes>
// // // // //   );
// // // // // }

// // // // // export default function AppRoutes() {
// // // // //   console.log('AppRoutes rendered');
// // // // //   return (
// // // // //     <Routes>
// // // // //       <Route path="/" element={<div>🏠 Home Works</div>} />
// // // // //       <Route path="/login" element={<div>🔐 Inline Login Works</div>} />
// // // // //     </Routes>
// // // // //   );
// // // // // }


// // // import { Routes, Route } from 'react-router-dom';
// // // import Login from '../pages/Auth/Login';
// // // import ProtectedRoute from './ProtectedRoute';

// // // export default function AppRoutes() {
// // //   console.log('✅ AppRoutes rendering');

// // //   return (
// // //     <Routes>
// // //       {/* Root */}
// // //       <Route
// // //         path="/"
// // //         element={
// // //           <div style={{ textAlign: 'center', marginTop: '50px', color: 'green' }}>
// // //             🏠 Welcome Home
// // //           </div>
// // //         }
// // //       />

// // //       {/* Public */}
// // //       <Route path="/login" element={<Login />} />
// // //       <Route
// // //         path="/signup"
// // //         element={
// // //           <div style={{ textAlign: 'center', marginTop: '50px', color: 'purple' }}>
// // //             ✍️ Signup Page
// // //           </div>
// // //         }
// // //       />

// // //       {/* Protected */}
// // //       <Route element={<ProtectedRoute />}>
// // //         <Route
// // //           path="/dashboard"
// // //           element={
// // //             <div style={{ textAlign: 'center', marginTop: '50px', color: 'orange' }}>
// // //               📊 Dashboard Page
// // //             </div>
// // //           }
// // //         />
// // //       </Route>

// // //       {/* Catch‑all */}
// // //       <Route
// // //         path="*"
// // //         element={
// // //           <div style={{ textAlign: 'center', marginTop: '50px', color: 'black' }}>
// // //             ❌ Route Not Found!
// // //           </div>
// // //         }
// // //       />
// // //     </Routes>
// // //   );


// // // }



// // import { Routes, Route } from 'react-router-dom';
// // import Login from '../pages/Auth/Login';
// // import Signup from '../pages/Auth/Signup';
// // import Dashboard from '../pages/Dashboard';
// // import Onboarding from '../pages/Onboarding';
// // import Marketplace from '../pages/Marketplace';
// // import Goals from '../pages/Goals';
// // import Bills from '../pages/Bills';
// // import Profile from '../pages/Profile';
// // import YearInReview from '../pages/YearInReview';
// // import ProtectedRoute from './ProtectedRoute';

// // export default function AppRoutes() {
// //   console.log('✅ AppRoutes rendering...');

// //   return (
// //     <Routes>
// //       {/* 🏠 Root */}
// //       <Route
// //         path="/"
// //         element={
// //           <div
// //             style={{ textAlign: 'center', marginTop: '50px', color: 'green' }}
// //           >
// //             🏠 Welcome to <b>Ekara Financials</b> — Your Smart Finance Partner!
// //           </div>
// //         }
// //       />

// //       {/* 🔓 Public Routes */}
// //       <Route path="/login" element={<Login />} />
// //       <Route path="/signup" element={<Signup />} />

// //       {/* 🔐 Protected Routes */}
// //       <Route element={<ProtectedRoute />}>
// //         <Route path="/onboarding" element={<Onboarding />} />
// //         <Route path="/dashboard" element={<Dashboard />} />
// //         <Route path="/marketplace" element={<Marketplace />} />
// //         <Route path="/goals" element={<Goals />} />
// //         <Route path="/bills" element={<Bills />} />
// //         <Route path="/profile" element={<Profile />} />
// //         <Route path="/year-in-review" element={<YearInReview />} />
// //       </Route>

// //       {/* ❌ 404 Catch-All */}
// //       <Route
// //         path="*"
// //         element={
// //           <div
// //             style={{ textAlign: 'center', marginTop: '50px', color: 'red' }}
// //           >
// //             ❌ Page Not Found — please check the URL.
// //           </div>
// //         }
// //       />
// //     </Routes>
// //   );
// // }

// // src/routes/AppRoutes.jsx
// import { Routes, Route } from 'react-router-dom';

// console.log('AppRoutes file loaded ✅');

// let Dashboard, Onboarding, Marketplace, Goals, Bills, Profile, YearInReview;

// try {
//   Dashboard = require('../pages/Dashboard').default;
//   console.log('✅ Dashboard loaded');
//   Onboarding = require('../pages/Onboarding').default;
//   console.log('✅ Onboarding loaded');
//   Marketplace = require('../pages/Marketplace').default;
//   console.log('✅ Marketplace loaded');
//   Goals = require('../pages/Goals').default;
//   console.log('✅ Goals loaded');
//   Bills = require('../pages/Bills').default;
//   console.log('✅ Bills loaded');
//   Profile = require('../pages/Profile').default;
//   console.log('✅ Profile loaded');
//   YearInReview = require('../pages/YearInReview').default;
//   console.log('✅ YearInReview loaded');
// } catch (err) {
//   console.error('❌ Import failed:', err);
// }

// import Login from '../pages/Auth/Login';
// import ProtectedRoute from './ProtectedRoute';

// export default function AppRoutes() {
//   console.log('✅ AppRoutes rendering');

//   return (
//     <Routes>
//       <Route path="/" element={<div>Home Works</div>} />
//       <Route path="/login" element={<Login />} />
//       <Route element={<ProtectedRoute />}>
//         <Route path="/dashboard" element={<Dashboard />} />
//       </Route>
//     </Routes>
//   );
// }

// src/routes/AppRoutes.jsx
import { Routes, Route } from 'react-router-dom';

// core public + utility components
import Login from '../pages/Auth/Login';
import Signup from '../pages/Auth/Signup';
import ProtectedRoute from './ProtectedRoute';

// protected pages
import Dashboard from '../pages/Dashboard';
import Onboarding from '../pages/Onboarding';
import Marketplace from '../pages/Marketplace';
import Goals from '../pages/Goals';
import Bills from '../pages/Bills';
import Profile from '../pages/Profile';
import YearInReview from '../pages/YearInReview';

export default function AppRoutes() {
  console.log('✅ AppRoutes rendering');

  return (
    <Routes>
      {/* 🏠 Root */}
      <Route
        path="/"
        element={
          <div style={{ textAlign: 'center', marginTop: '50px', color: 'green' }}>
            🏠 Welcome to <b>Ekara Financials</b>
          </div>
        }
      />

      {/* 🔓 Public */}
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/* 🔐 Protected */}
      <Route element={<ProtectedRoute />}>
        <Route path="/onboarding" element={<Onboarding />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/marketplace" element={<Marketplace />} />
        <Route path="/goals" element={<Goals />} />
        <Route path="/bills" element={<Bills />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/year-in-review" element={<YearInReview />} />
      </Route>

      {/* ❌ Catch‑all */}
      <Route
        path="*"
        element={
          <div style={{ textAlign: 'center', marginTop: '50px', color: 'red' }}>
            ❌ Page Not Found
          </div>
        }
      />
    </Routes>
  );
}