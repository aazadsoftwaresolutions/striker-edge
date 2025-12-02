import axios from 'axios';

const baseURL =
  process.env.EXPO_PUBLIC_API_URL ||
  'https://api.example.com'; // Replace with real API when ready

export const apiClient = axios.create({
  baseURL,
  timeout: 10000,
});

apiClient.interceptors.request.use(
  async (config) => {
    // Attach auth token here when you have real auth
    // const token = await getToken();
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`;
    // }
    return config;
  },
  (error) => Promise.reject(error),
);

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    // Handle global errors, refresh token, etc.
    return Promise.reject(error);
  },
);


