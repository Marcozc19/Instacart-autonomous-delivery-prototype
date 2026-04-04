import { createBrowserRouter } from 'react-router';
import { LandingPage } from './pages/LandingPage';
import { StorePage } from './pages/Cusotmer/StorePage';
import { CartPage } from './pages/Cusotmer/CartPage';
import { CheckoutPage } from './pages/Cusotmer/CheckoutPage';
import { ConfirmationPage } from './pages/Cusotmer/ConfirmationPage';
import { RetailerPage } from './pages/Retailer/RetailerPage';
import { RobotTrackingPage } from './pages/Cusotmer/RobotTrackingPage';
import { RobotHandoffPage } from './pages/Cusotmer/RobotHandoffPage';
import { DeliveryDetailsPage } from './pages/Cusotmer/DeliveryDetailPage';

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
    path: '/confirmation',
    Component: ConfirmationPage,
  },
  {
    path: '/retailer',
    Component: RetailerPage,
  },
  {
    path: '/robot-tracking',
    Component: RobotTrackingPage,
  },
  {
    path: '/robot-handoff',
    Component: RobotHandoffPage,
  },
  {
    path: '/delivery-detail',
    Component: DeliveryDetailsPage,
  },
], { basename: '/instacart-autonomous-delivery-prototype' });
