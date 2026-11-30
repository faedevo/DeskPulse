import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import NavbarLayout from './components/NavbarLayout'
import Home from './pages/Home'
import Demo from './pages/Demo'
import NotFoundPage from './pages/NotFoundPage'
import Workspacelayout from './components/WorkspaceLayout'
import DashboardView from './components/DashboardView'


import { createBrowserRouter, RouterProvider } from 'react-router-dom'

const router = createBrowserRouter([
  {
    path: "/",
    element: <NavbarLayout />,
    children: [
      {
        index: true,
        element: <Home />
      },
      {
        path: "/demo",
        element: <Demo/>
      },
      {
        path: "*",
        element: <NotFoundPage />
      }
    ]
  },
  {
    element: <Workspacelayout />,
    children: [
      {
        path: "/launch",
        element: <DashboardView />
      }
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)