import { useState } from 'react';
import { Link } from 'react-router';
import { ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email.trim()) {
      setError('Email is required');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Invalid email format');
      return;
    }

    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setLoading(false);
    setSubmitted(true);
    toast.success('Password reset link sent to your email');
  };

  if (submitted) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-8 text-center" data-testid="forgot-password-success">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h1 className="text-2xl mb-2" data-testid="success-title">
          Check Your Email
        </h1>
        <p className="text-gray-600 mb-6">
          We've sent a password reset link to <strong>{email}</strong>
        </p>
        <p className="text-sm text-gray-500 mb-6">
          Didn't receive the email? Check your spam folder or try again.
        </p>
        <Link
          to="/auth/login"
          className="inline-block px-6 py-3 bg-blue-700 text-white rounded hover:bg-blue-600 transition"
          data-testid="back-to-login-btn"
        >
          Back to Login
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-8" data-testid="forgot-password-page">
      <Link
        to="/auth/login"
        className="inline-flex items-center gap-2 text-blue-700 hover:underline mb-6"
        data-testid="back-link"
      >
        <ArrowLeft size={16} />
        Back to Login
      </Link>

      <h1 className="text-2xl mb-2" data-testid="forgot-password-title">
        Forgot Password?
      </h1>
      <p className="text-gray-600 mb-6">
        Enter your email address and we'll send you a link to reset your password.
      </p>

      <form onSubmit={handleSubmit} data-testid="forgot-password-form">
        <div className="mb-6">
          <label htmlFor="email" className="block mb-2 font-medium">
            Email Address
          </label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setError('');
            }}
            className={`w-full px-4 py-2 border rounded ${error ? 'border-red-500' : 'border-gray-300'}`}
            data-testid="forgot-password-email-input"
            placeholder="your.email@example.com"
          />
          {error && <p className="text-red-500 text-sm mt-1" data-testid="forgot-password-email-error">{error}</p>}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 bg-blue-700 text-white rounded hover:bg-blue-600 transition disabled:bg-gray-400"
          data-testid="forgot-password-submit-btn"
        >
          {loading ? 'Sending...' : 'Send Reset Link'}
        </button>
      </form>
    </div>
  );
}
