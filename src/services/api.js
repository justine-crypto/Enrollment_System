import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000/api',
  headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
})

// Attach token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// Handle 401 globally
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token')
      window.location.href = '/login'
    }
    return Promise.reject(err)
  }
)

// ─── AUTH ─────────────────────────────────────────────────────────────────────
export const authService = {
  login:  (data)    => api.post('/auth/login', data),
  logout: ()        => api.post('/auth/logout'),
  me:     ()        => api.get('/auth/me'),
}

// ─── STUDENTS ─────────────────────────────────────────────────────────────────
export const studentService = {
  getAll:  (params) => api.get('/students', { params }),
  getOne:  (id)     => api.get(`/students/${id}`),
  create:  (data)   => api.post('/students', data),
  update:  (id, data)=> api.put(`/students/${id}`, data),
  remove:  (id)     => api.delete(`/students/${id}`),
}

// ─── COURSES ──────────────────────────────────────────────────────────────────
export const courseService = {
  getAll:  (params) => api.get('/courses', { params }),
  getOne:  (id)     => api.get(`/courses/${id}`),
  create:  (data)   => api.post('/courses', data),
  update:  (id, data)=> api.put(`/courses/${id}`, data),
  remove:  (id)     => api.delete(`/courses/${id}`),
}

// ─── ENROLLMENTS ──────────────────────────────────────────────────────────────
export const enrollmentService = {
  getAll:   (params)  => api.get('/enrollments', { params }),
  getOne:   (id)      => api.get(`/enrollments/${id}`),
  create:   (data)    => api.post('/enrollments', data),
  update:   (id, data)=> api.put(`/enrollments/${id}`, data),
  remove:   (id)      => api.delete(`/enrollments/${id}`),
  reports:  ()        => api.get('/enrollments/reports'),
}

export default api
