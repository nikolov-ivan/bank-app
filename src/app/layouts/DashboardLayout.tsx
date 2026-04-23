import { Outlet, Link, useLocation, useNavigate } from 'react-router';
import { useBank } from '../context/BankContext';
import {
  LayoutDashboard,
  CreditCard,
  ArrowLeftRight,
  Calendar,
  Users,
  Wallet,
  FileText,
  User,
  Settings,
  Bell,
  MessageSquare,
  LogOut,
  Menu,
  X,
  FlaskConical,
} from 'lucide-react';
import { useState, useEffect } from 'react';

export default function DashboardLayout() {
  const { isAuthenticated, user, logout, notifications } = useBank();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showSessionWarning, setShowSessionWarning] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/auth/login');
    }
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSessionWarning(true);
    }, 300000);
    return () => clearTimeout(timer);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  const navItems = [
    { path: '/banking', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/banking/accounts', label: 'Accounts', icon: Wallet },
    { path: '/banking/transactions', label: 'Transactions', icon: ArrowLeftRight },
    { path: '/banking/transfer', label: 'Transfer', icon: ArrowLeftRight },
    { path: '/banking/scheduled-payments', label: 'Scheduled Payments', icon: Calendar },
    { path: '/banking/beneficiaries', label: 'Beneficiaries', icon: Users },
    { path: '/banking/cards', label: 'Cards', icon: CreditCard },
    { path: '/banking/statements', label: 'Statements', icon: FileText },
    { path: '/banking/profile', label: 'Profile', icon: User },
    { path: '/banking/settings', label: 'Settings', icon: Settings },
    { path: '/banking/notifications', label: 'Notifications', icon: Bell, badge: unreadCount },
    { path: '/banking/support', label: 'Support', icon: MessageSquare },
    { path: '/banking/qa-playground', label: 'QA Playground', icon: FlaskConical },
  ];

  if (!isAuthenticated) return null;

  return (
    <div className="min-h-screen bg-gray-50" data-testid="dashboard-layout">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40" data-testid="dashboard-header">
        <div className="px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 hover:bg-gray-100 rounded"
              data-testid="sidebar-toggle"
            >
              {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
            <Link to="/banking" className="flex items-center gap-2" data-testid="dashboard-logo">
              <div className="w-8 h-8 bg-blue-700 text-white rounded-full flex items-center justify-center font-bold">
                DB
              </div>
              <span className="text-xl font-bold text-blue-700 hidden sm:inline">DemoBank</span>
            </Link>
          </div>
          <div className="flex items-center gap-4">
            <Link
              to="/banking/notifications"
              className="relative p-2 hover:bg-gray-100 rounded"
              data-testid="notifications-icon"
            >
              <Bell size={20} />
              {unreadCount > 0 && (
                <span className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center" data-testid="notification-badge">
                  {unreadCount}
                </span>
              )}
            </Link>
            <div className="flex items-center gap-2">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-medium" data-testid="user-name">{user?.firstName} {user?.lastName}</p>
                <p className="text-xs text-gray-500" data-testid="user-email">{user?.email}</p>
              </div>
              <button
                onClick={handleLogout}
                className="p-2 hover:bg-gray-100 rounded text-red-600"
                data-testid="logout-btn"
              >
                <LogOut size={20} />
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside
          className={`${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          } lg:translate-x-0 fixed lg:static inset-y-0 left-0 z-30 w-64 bg-white border-r border-gray-200 transition-transform duration-200 overflow-y-auto`}
          data-testid="sidebar"
        >
          <nav className="p-4 space-y-1 mt-16 lg:mt-0" data-testid="sidebar-nav">
            {navItems.map(item => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                    isActive
                      ? 'bg-blue-50 text-blue-700'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                  data-testid={`sidebar-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                  onClick={() => setSidebarOpen(false)}
                >
                  <item.icon size={20} />
                  <span>{item.label}</span>
                  {item.badge && item.badge > 0 && (
                    <span className="ml-auto bg-red-500 text-white text-xs rounded-full px-2 py-0.5">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6" data-testid="main-content">
          <Outlet />
        </main>
      </div>

      {/* Session Warning Modal */}
      {showSessionWarning && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" data-testid="session-warning-modal">
          <div className="bg-white rounded-lg p-6 max-w-md mx-4">
            <h3 className="text-lg font-semibold mb-2">Session Timeout Warning</h3>
            <p className="text-gray-600 mb-4">Your session will expire in 5 minutes due to inactivity.</p>
            <div className="flex gap-3 justify-end">
              <button
                onClick={handleLogout}
                className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded"
                data-testid="session-logout-btn"
              >
                Logout
              </button>
              <button
                onClick={() => setShowSessionWarning(false)}
                className="px-4 py-2 bg-blue-700 text-white rounded hover:bg-blue-600"
                data-testid="session-continue-btn"
              >
                Continue Session
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
