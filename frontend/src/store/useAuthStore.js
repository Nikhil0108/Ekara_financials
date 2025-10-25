// // // src/store/useAuthStore.js
// // import { create } from 'zustand';

// // export const useAuthStore = create((set) => ({
// //   user: JSON.parse(localStorage.getItem('user')) || null,
// //   token: localStorage.getItem('token') || null,
// //   login: (token, user) =>
// //     set(() => {
// //       localStorage.setItem('token', token);
// //       localStorage.setItem('user', JSON.stringify(user));
// //       return { token, user };
// //     }),
// //   logout: () => {
// //     localStorage.removeItem('token');
// //     localStorage.removeItem('user');
// //     set({ token: null, user: null });
// //   },
// // }));

// import { create } from 'zustand';

// export const useAuthStore = create((set) => ({
//   user: JSON.parse(localStorage.getItem('user')) || null,
//   token: localStorage.getItem('token') || null,

//   login: (token, user) =>
//     set(() => {
//       localStorage.setItem('token', token);
//       localStorage.setItem('user', JSON.stringify(user));
//       return { token, user };
//     }),

//   logout: () => {
//     localStorage.removeItem('token');
//     localStorage.removeItem('user');
//     set({ token: null, user: null });
//   },
// }));




// frontend/src/store/useAuthStore.js
import { create } from 'zustand';

export const useAuthStore = create((set) => ({
  user: null,

  setUser: (user) => set({ user }),
  logout: () => set({ user: null }),
}));