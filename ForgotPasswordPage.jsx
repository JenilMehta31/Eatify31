import React, { useState } from 'react';
import { ArrowLeft, Mail, Phone, ChevronRight, KeyRound } from 'lucide-react';

export default function ForgotPasswordPage({ onBack, onOTPSent }) {
  const [method, setMethod] = useState('email'); // 'email' or 'phone'
  const [formData, setFormData] = useState({
    email: '',
    phone: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setError('');
  };

  const validateForm = () => {
    if (method === 'email') {
      if (!formData.email) {
        return 'Email is required';
      }
      if (!/\S+@\S+\.\S+/.test(formData.email)) {
        return 'Please enter a valid email address';
      }
    } else {
      if (!formData.phone) {
        return 'Phone number is required';
      }
      if (!/^[0-9]{10}$/.test(formData.phone.replace(/\s/g, ''))) {
        return 'Please enter a valid 10-digit phone number';
      }
    }
    return null;
  };

  const handleSubmit = () => {
    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);
    setError('');

    // Simulate API call
    setTimeout(() => {
      console.log('Sending reset link via:', method);
      console.log('Data:', method === 'email' ? formData.email : formData.phone);
      
      setLoading(false);
      
      // Navigate to reset password or OTP page
      if (onOTPSent) {
        const contactInfo = method === 'email' 
          ? formData.email 
          : `+91 ${formData.phone.slice(0, 5)} ${formData.phone.slice(5)}`;
        onOTPSent(method, contactInfo);
      }
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50 flex flex-col">
      {/* Header */}
      <div className="p-6">
        <button 
          onClick={() => onBack && onBack()}
          className="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Login
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center px-6 py-8">
        <div className="max-w-md w-full">
          {/* Icon & Title */}
          <div className="text-center mb-8">
            <div className="inline-block bg-gradient-to-br from-orange-500 to-red-500 rounded-full p-6 mb-4">
              <KeyRound className="w-16 h-16 text-white" strokeWidth={2} />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Forgot Password?</h1>
            <p className="text-gray-600">
              No worries! We'll help you reset it
            </p>
          </div>

          {/* Method Selection */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Choose recovery method
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setMethod('email')}
                className={`p-4 rounded-xl border-2 transition-all ${
                  method === 'email'
                    ? 'border-orange-500 bg-orange-50'
                    : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
              >
                <Mail className={`w-6 h-6 mx-auto mb-2 ${
                  method === 'email' ? 'text-orange-500' : 'text-gray-400'
                }`} />
                <p className={`text-sm font-medium ${
                  method === 'email' ? 'text-orange-700' : 'text-gray-600'
                }`}>
                  Via Email
                </p>
              </button>

              <button
                onClick={() => setMethod('phone')}
                className={`p-4 rounded-xl border-2 transition-all ${
                  method === 'phone'
                    ? 'border-orange-500 bg-orange-50'
                    : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
              >
                <Phone className={`w-6 h-6 mx-auto mb-2 ${
                  method === 'phone' ? 'text-orange-500' : 'text-gray-400'
                }`} />
                <p className={`text-sm font-medium ${
                  method === 'phone' ? 'text-orange-700' : 'text-gray-600'
                }`}>
                  Via Phone
                </p>
              </button>
            </div>
          </div>

          {/* Input Field */}
          <div className="space-y-5">
            {method === 'email' ? (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your registered email"
                    className={`w-full pl-12 pr-4 py-3.5 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all ${
                      error ? 'border-red-300' : 'border-gray-200'
                    }`}
                  />
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  We'll send you a reset link to this email
                </p>
              </div>
            ) : (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number
                </label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter your 10-digit phone number"
                    maxLength="10"
                    className={`w-full pl-12 pr-4 py-3.5 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all ${
                      error ? 'border-red-300' : 'border-gray-200'
                    }`}
                  />
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  We'll send you an OTP to verify your number
                </p>
              </div>
            )}

            {/* Error Message */}
            {error && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-red-600 text-sm text-center">{error}</p>
              </div>
            )}

            {/* Submit Button */}
            <button
              onClick={handleSubmit}
              disabled={loading}
              className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Sending...
                </>
              ) : (
                <>
                  Send Reset {method === 'email' ? 'Link' : 'OTP'}
                  <ChevronRight className="w-5 h-5" />
                </>
              )}
            </button>
          </div>

          {/* Info Cards */}
          <div className="mt-8 space-y-3">
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl">
              <div className="flex items-start gap-3">
                <div className="text-2xl">💡</div>
                <div>
                  <p className="text-sm font-medium text-blue-900 mb-1">
                    Remember your password?
                  </p>
                  <button
                    onClick={() => onBack && onBack()}
                    className="text-sm text-blue-600 font-semibold hover:text-blue-700"
                  >
                    Go back to login →
                  </button>
                </div>
              </div>
            </div>

            <div className="p-4 bg-gray-50 border border-gray-200 rounded-xl">
              <div className="flex items-start gap-3">
                <div className="text-2xl">🔒</div>
                <div>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    For security reasons, the reset link will expire in 15 minutes. 
                    Make sure to check your spam folder if you don't see the email.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Help Section */}
          <div className="mt-8 text-center">
            <p className="text-sm text-gray-600 mb-2">
              Still having trouble?
            </p>
            <button className="text-orange-600 font-semibold text-sm hover:text-orange-700 transition-colors">
              Contact Support
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}