import { createBrowserRouter } from 'react-router'
import MainLayout from '../../components/layout/MainLayout'
import HomePage from '../../features/home/pages/HomePage.tsx'

export const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/produtos', element: <h1>Produtos</h1> },
      { path: '/carrinho', element: <h1>Carrinho</h1> },
    ],
  },
])