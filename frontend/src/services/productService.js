// // export const getProducts = async () => {
// //   const res = await apiClient.get('/products');
// //   return res.data;
// // };

// // export const captureLead = async (productName, appliedDiscount = false) => {
// //   await apiClient.post('/products/lead', {
// //     productName,
// //     locationDiscountApplied: appliedDiscount,
// //   });
// // };
// import apiClient from './apiClient';

// /** Fetch all products */
// export const getProducts = async () => {
//   const res = await apiClient.get('/products');
//   return res.data;
// };

// /** Capture a user’s product interest (lead) */
// export const captureLead = async (productName, appliedDiscount = false) => {
//   return apiClient.post('/products/lead', {
//     productName,
//     locationDiscountApplied: appliedDiscount,
//   });
// };

// frontend/src/services/productService.js
import apiClient from './apiClient';

/** Fetch all products (requires logged‑in user) */
export const getProducts = async () => {
  const res = await apiClient.get('/products');
  return res.data;
};

/** Capture a user’s product interest (lead) */
export const captureLead = async (productName, appliedDiscount = false) => {
  return apiClient.post('/products/lead', {
    productName,
    locationDiscountApplied: appliedDiscount,
  });
};