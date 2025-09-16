import axios from 'axios';

// Create an instance of axios
const apiClient = axios.create({
  baseURL: 'http://localhost:8081/api/v1', // Your Spring Boot backend URL
  headers: {
    'Content-Type': 'application/json',
  },
});

export default apiClient;

