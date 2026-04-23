import { Outlet, Link, useLocation } from 'react-router';
import { Home, Info, Package, Mail, HelpCircle, MapPin } from 'lucide-react';

export default function PublicLayout() {
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Home', icon: Home },
    { path: '/about', label: 'About', icon: Info },
    { path: '/products', label: 'Products', icon: Package },
    { path: '/contact', label: 'Contact', icon: Mail },
    { path: '/faq', label: 'FAQ', icon: HelpCircle },
    { path: '/branches', label: 'Branches', icon: MapPin },
  ];

  return (
    <div className="min-h-screen flex flex-col" data-testid="public-layout">
      <header className="bg-blue-700 text-white sticky top-0 z-50" data-testid="public-header">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2" data-testid="logo-link">
              <div className="w-10 h-10 bg-white text-blue-700 rounded-full flex items-center justify-center font-bold text-xl">
                DB
              </div>
              <span className="text-2xl font-bold">DemoBank</span>
            </Link>
            <nav className="hidden md:flex gap-6" data-testid="public-nav">
              {navItems.map(item => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`hover:text-blue-200 transition flex items-center gap-1 ${
                    location.pathname === item.path ? 'text-blue-200 border-b-2 border-blue-200' : ''
                  }`}
                  data-testid={`nav-${item.label.toLowerCase()}`}
                >
                  <item.icon size={16} />
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="flex gap-3">
              <Link
                to="/auth/login"
                className="px-4 py-2 bg-white text-blue-700 rounded hover:bg-blue-50 transition"
                data-testid="header-login-btn"
              >
                Login
              </Link>
              <Link
                to="/auth/register"
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-500 transition"
                data-testid="header-register-btn"
              >
                Sign Up
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="bg-gray-800 text-white py-8" data-testid="public-footer">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-bold mb-4">DemoBank</h3>
              <p className="text-gray-400 text-sm">
                Your trusted banking partner for all financial needs.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li><Link to="/about" className="text-gray-400 hover:text-white">About Us</Link></li>
                <li><Link to="/products" className="text-gray-400 hover:text-white">Products</Link></li>
                <li><Link to="/faq" className="text-gray-400 hover:text-white">FAQ</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm">
                <li><Link to="/contact" className="text-gray-400 hover:text-white">Contact Us</Link></li>
                <li><Link to="/branches" className="text-gray-400 hover:text-white">Find a Branch</Link></li>
                <li><a href="#help" className="text-gray-400 hover:text-white">Help Center</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#privacy" className="text-gray-400 hover:text-white">Privacy Policy</a></li>
                <li><a href="#terms" className="text-gray-400 hover:text-white">Terms of Service</a></li>
                <li><a href="#security" className="text-gray-400 hover:text-white">Security</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-700 text-center text-sm text-gray-400">
            <p>&copy; 2026 DemoBank. All rights reserved. This is a demo application for QA testing purposes only.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
