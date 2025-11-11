// // // src/services/authService.js
// // import apiClient from './apiClient';

// // export const login = async (email, password) => {
// //   const res = await apiClient.post('/auth/login', { email, password });
// //   const { token, user } = res.data;
// //   localStorage.setItem('token', token);
// //   localStorage.setItem('user', JSON.stringify(user));
// //   return { token, user };
// // };

// // export const signup = async (email, password, name) => {
// //   const res = await apiClient.post('/auth/signup', { email, password });
// //   // In MVP, after signup, user goes to onboarding
// //   return res.data;
// // };

// // export const logout = () => {
// //   localStorage.removeItem('token');
// //   localStorage.removeItem('user');
// // };





// import apiClient from './apiClient';

// export const login = async (email, password) => {
//   try {
//     const res = await apiClient.post('/auth/login', { email, password });
//     const { token, user } = res.data;
//     localStorage.setItem('token', token);
//     localStorage.setItem('user', JSON.stringify(user));
//     return { token, user };
//   } catch (err) {
//     console.error('Login request failed:', err);
//     throw err;
//   }
// };

// export const signup = async (email, password, name) => {
//   try {
//     const res = await apiClient.post('/auth/signup', { email, password, name });
//     return res.data;
//   } catch (err) {
//     console.error('Signup request failed:', err);
//     throw err;
//   }
// };

// export const logout = () => {
//   localStorage.removeItem('token');
//   localStorage.removeItem('user');
// };



// frontend/src/services/authService.js
import apiClient from './apiClient';

export const login = async (email, password) => {
  const res = await apiClient.post('/auth/login', { email, password });
  return res.data.user;
};

export const signup = async (email, password, name) => {
  const res = await apiClient.post('/auth/signup', { email, password, name });
  return res.data.user;
};

export const logout = async () => {
  await apiClient.post('/auth/logout');
};
