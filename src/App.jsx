import { Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './hooks/useAuth.jsx'
import LoginPage      from './pages/auth/LoginPage.jsx'
import DashboardLayout from './components/layout/DashboardLayout.jsx'
import DashboardHome  from './pages/dashboard/DashboardHome.jsx'
import StudentsPage   from './pages/students/StudentsPage.jsx'
import CoursesPage    from './pages/courses/CoursesPage.jsx'
import EnrollmentPage from './pages/enrollment/EnrollmentPage.jsx'
import ReportsPage    from './pages/reports/ReportsPage.jsx'
import SettingsPage   from './pages/settings/SettingsPage.jsx'

function ProtectedRoute({ children }) {
  const { isAuth } = useAuth()
  return isAuth ? children : <Navigate to="/login" replace />
}

function PublicRoute({ children }) {
  const { isAuth } = useAuth()
  return isAuth ? <Navigate to="/dashboard" replace /> : children
}

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />

        <Route path="/login" element={
          <PublicRoute><LoginPage /></PublicRoute>
        } />

        <Route path="/" element={
          <ProtectedRoute><DashboardLayout /></ProtectedRoute>
        }>
          <Route path="dashboard"  element={<DashboardHome />} />
          <Route path="students"   element={<StudentsPage />} />
          <Route path="courses"    element={<CoursesPage />} />
          <Route path="enrollment" element={<EnrollmentPage />} />
          <Route path="reports"    element={<ReportsPage />} />
          <Route path="settings"   element={<SettingsPage />} />
        </Route>

        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </AuthProvider>
  )
}
