import React, { useState, useRef, useEffect } from 'react';
import { ArrowLeft, ShieldCheck } from 'lucide-react';

export default function OTPVerificationPage({ onBack, onVerified, phoneNumber = '+91 98765 43210' }) {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [resendTimer, setResendTimer] = useState(30);
  const [canResend, setCanResend] = useState(false);
  const inputRefs = useRef([]);

  // Timer for resend OTP
  useEffect(() => {
    if (resendTimer > 0) {
      const timer = setTimeout(() => {
        setResendTimer(resendTimer - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else {
      setCanResend(true);
    }
  }, [resendTimer]);

  // Focus first input on mount
  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  const handleChange = (index, value) => {
    // Only allow numbers
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    setError('');

    // Auto-focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }

    // Auto-submit when all fields filled
    if (index === 5 && value) {
      const fullOtp = [...newOtp.slice(0, 5), value].join('');
      if (fullOtp.length === 6) {
        handleVerify(fullOtp);
      }
    }
  };

  const handleKeyDown = (index, e) => {
    // Handle backspace
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').slice(0, 6);
    
    if (!/^\d+$/.test(pastedData)) return;

    const newOtp = pastedData.split('');
    setOtp([...newOtp, ...Array(6 - newOtp.length).fill('')]);
    
    // Focus last filled input or next empty
    const nextIndex = Math.min(pastedData.length, 5);
    inputRefs.current[nextIndex]?.focus();

    // Auto-verify if 6 digits pasted
    if (pastedData.length === 6) {
      handleVerify(pastedData);
    }
  };

  const handleVerify = (otpString = otp.join('')) => {
    if (otpString.length !== 6) {
      setError('Please enter complete OTP');
      return;
    }

    setLoading(true);
    setError('');

    // Simulate API call
    setTimeout(() => {
      console.log('Verifying OTP:', otpString);
      
      // Simulate success/failure
      if (otpString === '123456') {
        setLoading(false);
        if (onVerified) onVerified();
      } else {
        setLoading(false);
        setError('Invalid OTP. Please try again.');
        setOtp(['', '', '', '', '', '']);
        inputRefs.current[0]?.focus();
      }
    }, 1500);
  };

  const handleResend = () => {
    if (!canResend) return;
    
    console.log('Resending OTP to:', phoneNumber);
    setResendTimer(30);
    setCanResend(false);
    setOtp(['', '', '', '', '', '']);
    setError('');
    inputRefs.current[0]?.focus();
    
    // Show success message
    setTimeout(() => {
      alert('OTP sent successfully!');
    }, 500);
  };

  const isOtpComplete = otp.every(digit => digit !== '');

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50 flex flex-col">
      {/* Header */}
      <div className="p-6">
        <button 
          onClick={() => onBack && onBack()}
          className="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center px-6 py-8">
        <div className="max-w-md w-full">
          {/* Icon */}
          <div className="text-center mb-8">
            <div className="inline-block bg-gradient-to-br from-orange-500 to-red-500 rounded-full p-6 mb-4">
              <ShieldCheck className="w-16 h-16 text-white" strokeWidth={2} />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Verify Your Phone</h1>
            <p className="text-gray-600 mb-1">
              We've sent a 6-digit code to
            </p>
            <p className="text-gray-900 font-semibold text-lg">
              {phoneNumber}
            </p>
          </div>

          {/* OTP Input Fields */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-3 text-center">
              Enter OTP Code
            </label>
            <div className="flex gap-3 justify-center" onPaste={handlePaste}>
              {otp.map((digit, index) => (
                <input
                  key={index}
                  ref={(el) => (inputRefs.current[index] = el)}
                  type="text"
                  inputMode="numeric"
                  maxLength="1"
                  value={digit}
                  onChange={(e) => handleChange(index, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(index, e)}
                  className={`w-14 h-14 text-center text-2xl font-bold border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all ${
                    error ? 'border-red-300 bg-red-50' : 'border-gray-300 bg-white'
                  } ${digit ? 'border-orange-500' : ''}`}
                />
              ))}
            </div>

            {/* Error Message */}
            {error && (
              <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-red-600 text-sm text-center">{error}</p>
              </div>
            )}

            {/* Success Hint (for demo) */}
            <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-blue-600 text-xs text-center">
                💡 Demo: Use <span className="font-bold">123456</span> to verify
              </p>
            </div>
          </div>

          {/* Resend OTP */}
          <div className="text-center mb-6">
            {canResend ? (
              <button
                onClick={handleResend}
                className="text-orange-600 font-semibold hover:text-orange-700 transition-colors"
              >
                Resend OTP
              </button>
            ) : (
              <p className="text-gray-600">
                Resend OTP in{' '}
                <span className="font-semibold text-orange-600">{resendTimer}s</span>
              </p>
            )}
          </div>

          {/* Verify Button */}
          <button
            onClick={() => handleVerify()}
            disabled={!isOtpComplete || loading}
            className={`w-full py-4 rounded-xl font-semibold text-lg shadow-lg transition-all duration-200 flex items-center justify-center gap-2 ${
              isOtpComplete && !loading
                ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white hover:shadow-xl transform hover:scale-105'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            {loading ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Verifying...
              </>
            ) : (
              <>
                <ShieldCheck className="w-5 h-5" />
                Verify OTP
              </>
            )}
          </button>

          {/* Change Number */}
          <div className="text-center mt-6">
            <button
              onClick={() => onBack && onBack()}
              className="text-gray-600 text-sm hover:text-gray-900 transition-colors"
            >
              Wrong number? Change it
            </button>
          </div>

          {/* Security Note */}
          <div className="mt-8 p-4 bg-gray-50 rounded-xl">
            <p className="text-xs text-gray-600 text-center leading-relaxed">
              🔒 We'll never share your phone number. This is to ensure the security of your account.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}