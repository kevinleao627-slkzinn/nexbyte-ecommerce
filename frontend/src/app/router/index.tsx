import { createBrowserRouter } from 'react-router'
import MainLayout from '../../components/layout/MainLayout'
import HomePage from '../../features/home/pages/HomePage.tsx'
import ProductListPage from '../../features/products/pages/ProductListPage'
import ProductDetailsPage from '../../features/products/pages/ProductDetailsPage'

export const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/produtos', element: <ProductListPage /> },
      { path: '/produtos/:slug', element: <ProductDetailsPage /> },
      { path: '/carrinho', element: <h1>Carrinho</h1> },
    ],
  },
])