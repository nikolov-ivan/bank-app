import { createBrowserRouter, Navigate } from 'react-router';
import RootLayout from './layouts/RootLayout';
import PublicLayout from './layouts/PublicLayout';
import AuthLayout from './layouts/AuthLayout';
import DashboardLayout from './layouts/DashboardLayout';

// Public pages
import HomePage from './pages/public/HomePage';
import AboutPage from './pages/public/AboutPage';
import ProductsPage from './pages/public/ProductsPage';
import ContactPage from './pages/public/ContactPage';
import FAQPage from './pages/public/FAQPage';
import BranchLocatorPage from './pages/public/BranchLocatorPage';

// Auth pages
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage';
import ResetPasswordPage from './pages/auth/ResetPasswordPage';
import TwoFactorPage from './pages/auth/TwoFactorPage';

// Banking pages
import DashboardPage from './pages/banking/DashboardPage';
import AccountsPage from './pages/banking/AccountsPage';
import TransactionsPage from './pages/banking/TransactionsPage';
import TransferPage from './pages/banking/TransferPage';
import ScheduledPaymentsPage from './pages/banking/ScheduledPaymentsPage';
import BeneficiariesPage from './pages/banking/BeneficiariesPage';
import CardsPage from './pages/banking/CardsPage';
import StatementsPage from './pages/banking/StatementsPage';
import ProfilePage from './pages/banking/ProfilePage';
import SettingsPage from './pages/banking/SettingsPage';
import NotificationsPage from './pages/banking/NotificationsPage';
import SupportPage from './pages/banking/SupportPage';
import QAPlaygroundPage from './pages/banking/QAPlaygroundPage';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: RootLayout,
    children: [
      {
        path: '',
        Component: PublicLayout,
        children: [
          { index: true, Component: HomePage },
          { path: 'about', Component: AboutPage },
          { path: 'products', Component: ProductsPage },
          { path: 'contact', Component: ContactPage },
          { path: 'faq', Component: FAQPage },
          { path: 'branches', Component: BranchLocatorPage },
        ],
      },
      {
        path: 'auth',
        Component: AuthLayout,
        children: [
          { path: 'login', Component: LoginPage },
          { path: 'register', Component: RegisterPage },
          { path: 'forgot-password', Component: ForgotPasswordPage },
          { path: 'reset-password', Component: ResetPasswordPage },
          { path: 'two-factor', Component: TwoFactorPage },
        ],
      },
      {
        path: 'banking',
        Component: DashboardLayout,
        children: [
          { index: true, Component: DashboardPage },
          { path: 'accounts', Component: AccountsPage },
          { path: 'transactions', Component: TransactionsPage },
          { path: 'transfer', Component: TransferPage },
          { path: 'scheduled-payments', Component: ScheduledPaymentsPage },
          { path: 'beneficiaries', Component: BeneficiariesPage },
          { path: 'cards', Component: CardsPage },
          { path: 'statements', Component: StatementsPage },
          { path: 'profile', Component: ProfilePage },
          { path: 'settings', Component: SettingsPage },
          { path: 'notifications', Component: NotificationsPage },
          { path: 'support', Component: SupportPage },
          { path: 'qa-playground', Component: QAPlaygroundPage },
        ],
      },
    ],
  },
]);
