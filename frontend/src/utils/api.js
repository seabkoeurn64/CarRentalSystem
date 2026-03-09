import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:8080/api',
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add a request interceptor to include the JWT token
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Add a response interceptor to handle errors (like 401 Unauthorized)
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response && error.response.status === 401) {
            // Clear token and redirect to login if necessary
            localStorage.removeItem('token');
            localStorage.removeItem('username');
            window.location.href = '/login'; // Or handle via React Router if preferred
        }
        return Promise.reject(error);
    }
);

export const bookingService = {
    getAll: () => api.get('/bookings'),
    getByUser: (userId) => api.get(`/bookings/user/${userId}`),
    create: (data) => api.post('/bookings', data),
    updateStatus: (id, status) => api.patch(`/bookings/${id}/status`, status),
};

export const carService = {
    getAll: () => api.get('/cars'),
    getById: (id) => api.get(`/cars/${id}`),
    create: (data) => api.post('/cars', data),
    update: (id, data) => api.put(`/cars/${id}`, data),
    delete: (id) => api.delete(`/cars/${id}`),
};

export const staffService = {
    getAll: () => api.get('/staff'),
    create: (data) => api.post('/staff', data),
    update: (id, data) => api.put(`/staff/${id}`, data),
    delete: (id) => api.delete(`/staff/${id}`),
};

export const auditService = {
    getAll: () => api.get('/audit'),
    create: (data) => api.post('/audit', data),
};

export const userService = {
    getAll: () => api.get('/users'),
    updateRole: (id, role) => api.put(`/users/${id}/role`, role),
    delete: (id) => api.delete(`/users/${id}`),
};

export const paymentService = {
    getAll: () => api.get('/payments'),
};

export const uiService = {
    getAll: () => api.get('/ui-versions'),
    create: (data) => api.post('/ui-versions', data),
    activate: (id) => api.put(`/ui-versions/${id}/activate`),
};

export const authService = {
    login: (username, password) => api.post('/auth/login', { username, password }),
    register: (userData) => api.post('/auth/register', userData),
};

export default api;
