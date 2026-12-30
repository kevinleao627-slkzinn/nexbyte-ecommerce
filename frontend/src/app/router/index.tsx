import { createBrowserRouter } from 'react-router'
import MainLayout from '../../components/layout/MainLayout'
import HomePage from '../../features/home/pages/HomePage.tsx'
import ProductListPage from '../../features/products/pages/ProductListPage'
import ProductDetailsPage from '../../features/products/pages/ProductDetailsPage'
import CartPage from '../../features/cart/pages/CartPage'
import CategoryPage from '../../features/categories/pages/CategoryPage'

export const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/produtos', element: <ProductListPage /> },
      { path: '/produtos/:slug', element: <ProductDetailsPage /> },
      { path: '/carrinho', element: <CartPage /> },
      { path: '/categorias/:slug', element: <CategoryPage /> },
      { path: '/ofertas', element: <h1>Ofertas</h1> },
      { path: '/login', element: <h1>Login</h1> },
    ],
  },
])