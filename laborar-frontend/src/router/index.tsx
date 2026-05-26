import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom'
import AppLayout from '@/components/layout/AppLayout'
import ProtectedRoute from './ProtectedRoute'

// Pages
import Landing from '@/pages/Landing'
import Login from '@/pages/auth/Login'
import Register from '@/pages/auth/Register'

// App pages
import Dashboard from '@/pages/Dashboard'
import Empleados from '@/pages/Empleados'
import Asistencia from '@/pages/Asistencia'
import Horarios from '@/pages/Horarios'
import Recursos from '@/pages/Recursos'
import Flujos from '@/pages/Flujos'
import Analytics from '@/pages/Analytics'
import Alertas from '@/pages/Alertas'
import Reportes from '@/pages/Reportes'
import Integraciones from '@/pages/Integraciones'
import Ajustes from '@/pages/Ajustes'
import AdminAreas from '@/pages/Admin/AdminAreas'
import OKRs from '@/pages/OKRs'
import Cursos from '@/pages/Cursos'

const router = createBrowserRouter([
  {
    path: '/',
    index: true,
    element: <Landing />,
  },
  {
    path: '/auth',
    children: [
      { path: 'login', element: <Login /> },
      { path: 'register', element: <Register /> },
    ],
  },
  {
    path: '/app',
    element: <ProtectedRoute />,
    children: [
      {
        element: <AppLayout />,
        children: [
          { index: true, element: <Dashboard /> },
          { path: 'empleados', element: <Empleados /> },
          { path: 'asistencia', element: <Asistencia /> },
          { path: 'horarios', element: <Horarios /> },
          { path: 'recursos', element: <Recursos /> },
          { path: 'flujos', element: <Flujos /> },
          { path: 'okrs', element: <OKRs /> },
          { path: 'cursos', element: <Cursos /> },
          { path: 'analytics', element: <Analytics /> },
          { path: 'alertas', element: <Alertas /> },
          { path: 'reportes', element: <Reportes /> },
          { path: 'integraciones', element: <Integraciones /> },
          { path: 'ajustes', element: <Ajustes /> },
          { path: 'admin/areas', element: <AdminAreas /> },
        ],
      },
    ],
  },
  { path: '*', element: <Navigate to="/" replace /> },
])

export default function Router() {
  return <RouterProvider router={router} />
}

