import { createBrowserRouter } from 'react-router';
import { LandingPage } from './pages/LandingPage';
import { StorePage } from './pages/Cusotmer/StorePage';
import { CartPage } from './pages/Cusotmer/CartPage';
import { CheckoutPage } from './pages/Cusotmer/CheckoutPage';
import { CheckoutDetailsPage } from './pages/Cusotmer/CheckoutDetailsPage';
import { ConfirmationPage } from './pages/Cusotmer/ConfirmationPage';
import { RetailerPage } from './pages/Retailer/RetailerPage';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: LandingPage,
  },
  {
    path: '/store',
    Component: StorePage,
  },
  {
    path: '/cart',
    Component: CartPage,
  },
  {
    path: '/checkout',
    Component: CheckoutPage,
  },
  {
    path: '/checkout-details',
    Component: CheckoutDetailsPage,
  },
  {
    path: '/confirmation',
    Component: ConfirmationPage,
  },
  {
    path: '/retailer',
    Component: RetailerPage,
  },
]);
