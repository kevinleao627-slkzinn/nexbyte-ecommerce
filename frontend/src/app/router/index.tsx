import { createBrowserRouter } from 'react-router'
import MainLayout from '../../components/layout/MainLayout'
import HomePage from '../../features/home/pages/HomePage.tsx'
import ProductListPage from '../../features/products/pages/ProductListPage'
import ProductDetailsPage from '../../features/products/pages/ProductDetailsPage'
import CartPage from '../../features/cart/pages/CartPage'
import CategoryPage from '../../features/categories/pages/CategoryPage'
import OfferPage from '../../features/offers/pages/OfferPage'
import AuthLayout from '../../components/layout/AuthLayout'
import LoginPage from '../../features/auth/pages/LoginPage.tsx'

export const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/produtos', element: <ProductListPage /> },
      { path: '/produtos/:slug', element: <ProductDetailsPage /> },
      { path: '/carrinho', element: <CartPage /> },
      { path: '/categorias/:slug', element: <CategoryPage /> },
      { path: '/ofertas', element: <OfferPage /> },
    ],
  },
  {
    element: <AuthLayout />,
    children: [
      { path: '/login', element: <LoginPage /> },
      { path: '/cadastro', element: <h1>Cadastro</h1> },
      { path: '/recuperar-senha', element: <h1>Recuperar senha</h1> },
    ],
  },
])