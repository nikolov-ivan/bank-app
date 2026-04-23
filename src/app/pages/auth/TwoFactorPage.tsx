import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { toast } from 'sonner';

export default function TwoFactorPage() {
  const navigate = useNavigate();
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').slice(0, 6);
    if (!/^\d+$/.test(pastedData)) return;

    const newOtp = [...otp];
    for (let i = 0; i < pastedData.length; i++) {
      newOtp[i] = pastedData[i];
    }
    setOtp(newOtp);
    inputRefs.current[Math.min(pastedData.length, 5)]?.focus();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const otpValue = otp.join('');
    if (otpValue.length !== 6) {
      toast.error('Please enter the complete 6-digit code');
      return;
    }

    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setLoading(false);

    if (otpValue === '123456') {
      toast.success('Verification successful!');
      navigate('/banking');
    } else {
      toast.error('Invalid verification code');
      setOtp(['', '', '', '', '', '']);
      inputRefs.current[0]?.focus();
    }
  };

  const handleResend = async () => {
    toast.success('A new verification code has been sent to your device');
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-8" data-testid="two-factor-page">
      <h1 className="text-2xl mb-2 text-center" data-testid="two-factor-title">
        Two-Factor Authentication
      </h1>
      <p className="text-gray-600 text-center mb-6">
        Enter the 6-digit code sent to your registered device
      </p>

      <form onSubmit={handleSubmit} data-testid="two-factor-form">
        <div className="flex gap-2 justify-center mb-6" data-testid="otp-inputs">
          {otp.map((digit, index) => (
            <input
              key={index}
              ref={el => inputRefs.current[index] = el}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              onPaste={handlePaste}
              className="w-12 h-14 text-center text-2xl border-2 border-gray-300 rounded focus:border-blue-700 focus:outline-none"
              data-testid={`otp-input-${index}`}
            />
          ))}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 bg-blue-700 text-white rounded hover:bg-blue-600 transition disabled:bg-gray-400 mb-4"
          data-testid="two-factor-submit-btn"
        >
          {loading ? 'Verifying...' : 'Verify'}
        </button>

        <div className="text-center">
          <button
            type="button"
            onClick={handleResend}
            className="text-sm text-blue-700 hover:underline"
            data-testid="resend-code-btn"
          >
            Didn't receive the code? Resend
          </button>
        </div>
      </form>

      <div className="mt-6 p-4 bg-blue-50 rounded text-sm text-center">
        <p className="font-medium mb-1">Demo Code:</p>
        <p className="text-2xl font-mono">123456</p>
      </div>
    </div>
  );
}
