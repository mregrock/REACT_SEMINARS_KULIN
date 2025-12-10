import axios from 'axios';

const axiosInstance = axios.create();

axiosInstance.interceptors.request.use((config) => {
  config.baseURL = 'https://jsonplaceholder.typicode.com';
  config.headers.Authorization = 'Bearer demo-token';
  return config;
});

export default axiosInstance;