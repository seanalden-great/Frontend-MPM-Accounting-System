// // src/lib/api.ts
// import axios from "axios";

// const api = axios.create({
//   // baseURL: import.meta.env.VITE_API_URL || "https://backend-berlianmandiriperkasa.vercel.app/api/api/web",
//   baseURL: import.meta.env.VITE_API_URL || "https://backend-mpm-accounting-system.vercel.app/api",
//   headers: {
//     Accept: "application/json",
//     "Content-Type": "application/json",
//   },
// });

// api.interceptors.request.use((config) => {
//   const token = localStorage.getItem("token");
//   if (token) {
//     config.headers.Authorization = `Bearer ${token}`;
//   }
//   return config;
// });

// // Helper untuk membaca pesan error validasi bawaan Laravel (422) maupun error umum
// export function extractApiError(error: unknown, fallback: string): string {
//   const err = error as {
//     response?: {
//       data?: {
//         message?: string;
//         error?: string;
//         errors?: Record<string, string[]>;
//       };
//     };
//   };

//   const validationErrors = err?.response?.data?.errors;
//   if (validationErrors) {
//     const firstKey = Object.keys(validationErrors)[0];
//     if (firstKey && validationErrors[firstKey]?.[0]) {
//       return validationErrors[firstKey][0];
//     }
//   }

//   return err?.response?.data?.message || err?.response?.data?.error || fallback;
// }

// export default api;

// src/lib/api.ts
import axios from "axios";
import { getStoredToken } from "./idleSession";

const api = axios.create({
  baseURL:
    import.meta.env.VITE_API_URL ||
    "https://backend-mpm-accounting-system.vercel.app/api",
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token = getStoredToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  // Biarkan browser menyetel boundary multipart/form-data secara otomatis saat upload file
  if (config.data instanceof FormData) {
    delete config.headers["Content-Type"];
  }

  return config;
});

// Helper untuk membaca pesan error dari Backend Go ({ error, message }) maupun Laravel (422 errors)
export function extractApiError(error: unknown, fallback: string): string {
  const err = error as {
    response?: {
      data?: {
        message?: string;
        error?: string;
        errors?: Record<string, string[]>;
      };
    };
  };

  const validationErrors = err?.response?.data?.errors;
  if (validationErrors) {
    const firstKey = Object.keys(validationErrors)[0];
    if (firstKey && validationErrors[firstKey]?.[0]) {
      return validationErrors[firstKey][0];
    }
  }

  return err?.response?.data?.message || err?.response?.data?.error || fallback;
}

export default api;