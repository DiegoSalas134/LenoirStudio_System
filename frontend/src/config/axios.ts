import axios from "axios";

export const client = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 10000,
  withCredentials: true,
  headers: { Accept: "application/json" },
});

// Origin of the API server, used to build links to files such as receipts and photos.
export const API_ORIGIN = new URL(import.meta.env.VITE_API_URL, window.location.origin).origin;