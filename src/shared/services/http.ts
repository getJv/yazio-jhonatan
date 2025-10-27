import axios from 'axios';

// Read required env vars from client env (injected by rsbuild)
const env = (import.meta as any).env ?? {};
const { VITE_API_URL, VITE_API_TIMEOUT } = env;

if (!VITE_API_URL) {
  throw new Error('Env VITE_API_URL is not defined. Configure it in your .env file.');
}
if (!VITE_API_TIMEOUT) {
  throw new Error('Env VITE_API_TIMEOUT is not defined. Configure it in your .env file.');
}

const timeout = Number(VITE_API_TIMEOUT);
if (!Number.isFinite(timeout) || timeout <= 0) {
  throw new Error('Env VITE_API_TIMEOUT must be a positive number (milliseconds).');
}

export const http = axios.create({
  baseURL: VITE_API_URL,
  timeout,
});

// Optional: basic response error passthrough with place for centralized logging
http.interceptors.response.use(
  (response) => response,
  (error) => {
    // You may add global error handling/logging here
    return Promise.reject(error);
  },
);
