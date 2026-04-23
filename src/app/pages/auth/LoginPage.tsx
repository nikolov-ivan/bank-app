import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { Eye, EyeOff, AlertCircle } from 'lucide-react';
import { useBank } from '../../context/BankContext';
import { toast } from 'sonner';

export default function LoginPage() {
  const navigate = useNavigate();
  const { login, loginAttempts } = useBank();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    if (!formData.password) newErrors.password = 'Password is required';
    return newErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    if (loginAttempts >= 3) {
      toast.error('Account locked due to multiple failed login attempts. Please contact support.');
      return;
    }

    setLoading(true);
    const success = await login(formData.email, formData.password);
    setLoading(false);

    if (success) {
      toast.success('Login successful!');
      navigate('/auth/two-factor');
    } else {
      toast.error('Invalid email or password');
      setErrors({ email: 'Invalid credentials', password: 'Invalid credentials' });
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-8" data-testid="login-page">
      <h1 className="text-2xl mb-2 text-center" data-testid="login-title">
        Welcome Back
      </h1>
      <p className="text-gray-600 text-center mb-6">Sign in to your account</p>

      {loginAttempts >= 3 && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded flex items-start gap-3" data-testid="account-locked-warning">
          <AlertCircle className="text-red-600 flex-shrink-0 mt-0.5" size={20} />
          <div>
            <p className="font-medium text-red-800">Account Locked</p>
            <p className="text-sm text-red-700">Too many failed login attempts. Please contact support.</p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} data-testid="login-form">
        <div className="mb-4">
          <label htmlFor="email" className="block mb-2 font-medium">
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={`w-full px-4 py-2 border rounded ${errors.email ? 'border-red-500' : 'border-gray-300'}`}
            data-testid="login-email-input"
            autoComplete="email"
          />
          {errors.email && <p className="text-red-500 text-sm mt-1" data-testid="login-email-error">{errors.email}</p>}
        </div>

        <div className="mb-4">
          <label htmlFor="password" className="block mb-2 font-medium">
            Password
          </label>
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className={`w-full px-4 py-2 border rounded pr-10 ${errors.password ? 'border-red-500' : 'border-gray-300'}`}
              data-testid="login-password-input"
              autoComplete="current-password"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500"
              data-testid="toggle-password-visibility"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
          {errors.password && <p className="text-red-500 text-sm mt-1" data-testid="login-password-error">{errors.password}</p>}
        </div>

        <div className="flex items-center justify-between mb-6">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              name="rememberMe"
              checked={formData.rememberMe}
              onChange={handleChange}
              className="w-4 h-4"
              data-testid="remember-me-checkbox"
            />
            <span className="text-sm">Remember me</span>
          </label>
          <Link
            to="/auth/forgot-password"
            className="text-sm text-blue-700 hover:underline"
            data-testid="forgot-password-link"
          >
            Forgot password?
          </Link>
        </div>

        <button
          type="submit"
          disabled={loading || loginAttempts >= 3}
          className="w-full py-3 bg-blue-700 text-white rounded hover:bg-blue-600 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
          data-testid="login-submit-btn"
        >
          {loading ? 'Signing in...' : 'Sign In'}
        </button>
      </form>

      <div className="mt-6 text-center">
        <p className="text-sm text-gray-600">
          Don't have an account?{' '}
          <Link to="/auth/register" className="text-blue-700 hover:underline" data-testid="register-link">
            Sign up
          </Link>
        </p>
      </div>

      <div className="mt-6 p-4 bg-blue-50 rounded text-sm">
        <p className="font-medium mb-1">Demo Credentials:</p>
        <p>Email: john.doe@demobank.test</p>
        <p>Password: Password123!</p>
      </div>
    </div>
  );
}
