import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { Eye, EyeOff } from 'lucide-react';
import { useBank } from '../../context/BankContext';
import { toast } from 'sonner';

export default function RegisterPage() {
  const navigate = useNavigate();
  const { register } = useBank();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    accountType: '',
    agreeTerms: false,
    agreeMarketing: false,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Invalid email format';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!formData.password) newErrors.password = 'Password is required';
    else if (formData.password.length < 8) newErrors.password = 'Password must be at least 8 characters';
    else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.password)) {
      newErrors.password = 'Password must contain uppercase, lowercase, and number';
    }
    if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
    if (!formData.accountType) newErrors.accountType = 'Please select an account type';
    if (!formData.agreeTerms) newErrors.agreeTerms = 'You must agree to the terms and conditions';
    return newErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      toast.error('Please fix the errors in the form');
      return;
    }

    setLoading(true);
    await register(formData);
    setLoading(false);
    toast.success('Registration successful! Please check your email to verify your account.');
    navigate('/auth/login');
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-8" data-testid="register-page">
      <h1 className="text-2xl mb-2 text-center" data-testid="register-title">
        Create Account
      </h1>
      <p className="text-gray-600 text-center mb-6">Join DemoBank today</p>

      <form onSubmit={handleSubmit} data-testid="register-form">
        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <div>
            <label htmlFor="firstName" className="block mb-2 font-medium">
              First Name *
            </label>
            <input
              type="text"
              id="firstName"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              className={`w-full px-4 py-2 border rounded ${errors.firstName ? 'border-red-500' : 'border-gray-300'}`}
              data-testid="register-firstname-input"
            />
            {errors.firstName && <p className="text-red-500 text-sm mt-1" data-testid="register-firstname-error">{errors.firstName}</p>}
          </div>
          <div>
            <label htmlFor="lastName" className="block mb-2 font-medium">
              Last Name *
            </label>
            <input
              type="text"
              id="lastName"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              className={`w-full px-4 py-2 border rounded ${errors.lastName ? 'border-red-500' : 'border-gray-300'}`}
              data-testid="register-lastname-input"
            />
            {errors.lastName && <p className="text-red-500 text-sm mt-1" data-testid="register-lastname-error">{errors.lastName}</p>}
          </div>
        </div>

        <div className="mb-4">
          <label htmlFor="email" className="block mb-2 font-medium">
            Email *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={`w-full px-4 py-2 border rounded ${errors.email ? 'border-red-500' : 'border-gray-300'}`}
            data-testid="register-email-input"
          />
          {errors.email && <p className="text-red-500 text-sm mt-1" data-testid="register-email-error">{errors.email}</p>}
        </div>

        <div className="mb-4">
          <label htmlFor="phone" className="block mb-2 font-medium">
            Phone Number *
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className={`w-full px-4 py-2 border rounded ${errors.phone ? 'border-red-500' : 'border-gray-300'}`}
            data-testid="register-phone-input"
          />
          {errors.phone && <p className="text-red-500 text-sm mt-1" data-testid="register-phone-error">{errors.phone}</p>}
        </div>

        <div className="mb-4">
          <label htmlFor="accountType" className="block mb-2 font-medium">
            Account Type *
          </label>
          <select
            id="accountType"
            name="accountType"
            value={formData.accountType}
            onChange={handleChange}
            className={`w-full px-4 py-2 border rounded ${errors.accountType ? 'border-red-500' : 'border-gray-300'}`}
            data-testid="register-accounttype-select"
          >
            <option value="">Select account type</option>
            <option value="checking">Checking Account</option>
            <option value="savings">Savings Account</option>
            <option value="both">Both</option>
          </select>
          {errors.accountType && <p className="text-red-500 text-sm mt-1" data-testid="register-accounttype-error">{errors.accountType}</p>}
        </div>

        <div className="mb-4">
          <label htmlFor="password" className="block mb-2 font-medium">
            Password *
          </label>
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className={`w-full px-4 py-2 border rounded pr-10 ${errors.password ? 'border-red-500' : 'border-gray-300'}`}
              data-testid="register-password-input"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500"
              data-testid="toggle-password"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
          {errors.password && <p className="text-red-500 text-sm mt-1" data-testid="register-password-error">{errors.password}</p>}
        </div>

        <div className="mb-6">
          <label htmlFor="confirmPassword" className="block mb-2 font-medium">
            Confirm Password *
          </label>
          <div className="relative">
            <input
              type={showConfirmPassword ? 'text' : 'password'}
              id="confirmPassword"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              className={`w-full px-4 py-2 border rounded pr-10 ${errors.confirmPassword ? 'border-red-500' : 'border-gray-300'}`}
              data-testid="register-confirmpassword-input"
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500"
              data-testid="toggle-confirm-password"
            >
              {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
          {errors.confirmPassword && <p className="text-red-500 text-sm mt-1" data-testid="register-confirmpassword-error">{errors.confirmPassword}</p>}
        </div>

        <div className="mb-4">
          <label className="flex items-start gap-2">
            <input
              type="checkbox"
              name="agreeTerms"
              checked={formData.agreeTerms}
              onChange={handleChange}
              className="mt-1"
              data-testid="register-terms-checkbox"
            />
            <span className="text-sm">
              I agree to the <a href="#" className="text-blue-700 hover:underline">Terms and Conditions</a> *
            </span>
          </label>
          {errors.agreeTerms && <p className="text-red-500 text-sm mt-1" data-testid="register-terms-error">{errors.agreeTerms}</p>}
        </div>

        <div className="mb-6">
          <label className="flex items-start gap-2">
            <input
              type="checkbox"
              name="agreeMarketing"
              checked={formData.agreeMarketing}
              onChange={handleChange}
              className="mt-1"
              data-testid="register-marketing-checkbox"
            />
            <span className="text-sm">
              I want to receive promotional emails and updates
            </span>
          </label>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 bg-blue-700 text-white rounded hover:bg-blue-600 transition disabled:bg-gray-400"
          data-testid="register-submit-btn"
        >
          {loading ? 'Creating Account...' : 'Create Account'}
        </button>
      </form>

      <div className="mt-6 text-center">
        <p className="text-sm text-gray-600">
          Already have an account?{' '}
          <Link to="/auth/login" className="text-blue-700 hover:underline" data-testid="login-link">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
