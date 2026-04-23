import { Outlet, Link } from 'react-router';

export default function AuthLayout() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center p-4" data-testid="auth-layout">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2" data-testid="auth-logo-link">
            <div className="w-12 h-12 bg-blue-700 text-white rounded-full flex items-center justify-center font-bold text-2xl">
              DB
            </div>
            <span className="text-3xl font-bold text-blue-700">DemoBank</span>
          </Link>
        </div>
        <Outlet />
      </div>
    </div>
  );
}
