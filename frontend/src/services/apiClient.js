// // // // src/services/apiClient.js
// // // import axios from 'axios';

// // // const apiClient = axios.create({
// // //   baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
// // // });

// // // // Add auth token to every request
// // // apiClient.interceptors.request.use(config => {
// // //   const token = localStorage.getItem('token');
// // //   if (token) {
// // //     config.headers.Authorization = `Bearer ${token}`;
// // //   }
// // //   return config;
// // // });

// // // export default apiClient;

// // import axios from 'axios';

// // const apiClient = axios.create({
// //   baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
// //   headers: { 'Content-Type': 'application/json' },
// // });

// // // Add auth token to every request
// // apiClient.interceptors.request.use((config) => {
// //   const token = localStorage.getItem('token');
// //   if (token) {
// //     config.headers.Authorization = `Bearer ${token}`;
// //   }
// //   return config;
// // });

// // export default apiClient;








// // src/services/apiClient.js
// import axios from 'axios';

// // Create the Axios instance
// const apiClient = axios.create({
//   baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
//   headers: {
//     'Content-Type': 'application/json',
//   },
// });

// // ✅ Add auth token to every request
// apiClient.interceptors.request.use(
//   (config) => {
//     const token = localStorage.getItem('token');
//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`;
//     }

//     // Optional: helpful during debugging
//     if (import.meta.env.DEV) {
//       console.log(`[API Request] ${config.method?.toUpperCase()} ${config.baseURL}${config.url}`);
//     }

//     return config;
//   },
//   (error) => {
//     // Handle request errors before sending
//     console.error('[API Request Error]', error);
//     return Promise.reject(error);
//   }
// );

// // ✅ Handle API response errors globally
// apiClient.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     if (import.meta.env.DEV) {
//       console.error('[API Response Error]', error.response || error.message);
//     }

//     // Example: handle common statuses globally
//     if (error.response?.status === 401) {
//       // You might redirect to login or clear token
//       console.warn('Unauthorized — redirecting to login');
//     }

//     return Promise.reject(error);
//   }
// );

// export default apiClient;



// frontend/src/services/apiClient.js
import axios from 'axios';

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  withCredentials: true, // ✅ include cookies
  headers: { 'Content-Type': 'application/json' },
});

export default apiClient;