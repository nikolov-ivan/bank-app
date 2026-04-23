import { Link } from 'react-router';
import { Shield, TrendingUp, CreditCard, Headphones } from 'lucide-react';

export default function HomePage() {
  return (
    <div data-testid="home-page">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-700 to-blue-900 text-white py-20" data-testid="hero-section">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-5xl mb-6" data-testid="hero-title">
              Banking Made Simple
            </h1>
            <p className="text-xl mb-8 text-blue-100" data-testid="hero-description">
              Experience modern banking with DemoBank. Manage your finances with ease, security, and confidence.
            </p>
            <div className="flex gap-4">
              <Link
                to="/auth/register"
                className="px-8 py-3 bg-white text-blue-700 rounded-lg hover:bg-blue-50 transition"
                data-testid="hero-register-btn"
              >
                Open Account
              </Link>
              <Link
                to="/auth/login"
                className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-500 transition border border-blue-400"
                data-testid="hero-login-btn"
              >
                Login
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16" data-testid="features-section">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl text-center mb-12" data-testid="features-title">
            Why Choose DemoBank?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6" data-testid="feature-security">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="text-blue-700" size={32} />
              </div>
              <h3 className="text-xl mb-2">Secure Banking</h3>
              <p className="text-gray-600">
                Bank-grade security with multi-factor authentication and encryption.
              </p>
            </div>
            <div className="text-center p-6" data-testid="feature-savings">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="text-blue-700" size={32} />
              </div>
              <h3 className="text-xl mb-2">High Interest Rates</h3>
              <p className="text-gray-600">
                Competitive interest rates on savings accounts and deposits.
              </p>
            </div>
            <div className="text-center p-6" data-testid="feature-cards">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CreditCard className="text-blue-700" size={32} />
              </div>
              <h3 className="text-xl mb-2">Premium Cards</h3>
              <p className="text-gray-600">
                Debit and credit cards with rewards and cashback programs.
              </p>
            </div>
            <div className="text-center p-6" data-testid="feature-support">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Headphones className="text-blue-700" size={32} />
              </div>
              <h3 className="text-xl mb-2">24/7 Support</h3>
              <p className="text-gray-600">
                Round-the-clock customer service for all your banking needs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-50 py-16" data-testid="cta-section">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl mb-4" data-testid="cta-title">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-gray-600 mb-8" data-testid="cta-description">
            Join thousands of satisfied customers banking with DemoBank.
          </p>
          <Link
            to="/auth/register"
            className="inline-block px-8 py-3 bg-blue-700 text-white rounded-lg hover:bg-blue-600 transition"
            data-testid="cta-register-btn"
          >
            Open Your Account Today
          </Link>
        </div>
      </section>
    </div>
  );
}
