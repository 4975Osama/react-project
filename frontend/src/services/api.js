import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// User API calls
export const userService = {
    getAllUsers: () => api.get('/users'),
    getUserById: (id) => api.get(`/users/${id}`),
    createUser: (user) => api.post('/users', user),
    updateUser: (id, user) => api.put(`/users/${id}`, user),
    deleteUser: (id) => api.delete(`/users/${id}`),
};

// Employee API calls
export const employeeService = {
    getAllEmployees: () => api.get('/employees'),
    getEmployeeById: (id) => api.get(`/employees/${id}`),
    createEmployee: (employee) => api.post('/employees', employee),
    updateEmployee: (id, employee) => api.put(`/employees/${id}`, employee),
    deleteEmployee: (id) => api.delete(`/employees/${id}`),
    getByDepartment: (department) => api.get(`/employees/department/${department}`),
    searchEmployees: (keyword) => api.get(`/employees/search?keyword=${keyword}`),
    getAllDepartments: () => api.get('/employees/departments'),
    getActiveEmployees: () => api.get('/employees/active'),
};

export default api;