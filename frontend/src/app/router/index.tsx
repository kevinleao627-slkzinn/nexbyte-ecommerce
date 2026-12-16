import { createBrowserRouter } from 'react-router'
import MainLayout from '../../components/layout/MainLayout'
import HomePage from '../../features/home/pages/HomePage.tsx'
import ProductListPage from '../../features/products/pages/ProductListPage'

export const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/produtos', element: <ProductListPage /> },
      { path: '/carrinho', element: <h1>Carrinho</h1> },
    ],
  },
])