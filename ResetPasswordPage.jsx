import React, { useState } from 'react';
import { Lock, Eye, EyeOff, CheckCircle2, XCircle, ShieldCheck } from 'lucide-react';

export default function ResetPasswordPage({ onBack, onPasswordReset }) {
  const [formData, setFormData] = useState({
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  // Password strength indicators
  const [passwordStrength, setPasswordStrength] = useState({
    hasMinLength: false,
    hasUpperCase: false,
    hasLowerCase: false,
    hasNumber: false,
    hasSpecialChar: false
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Check password strength in real-time
    if (name === 'password') {
      setPasswordStrength({
        hasMinLength: value.length >= 8,
        hasUpperCase: /[A-Z]/.test(value),
        hasLowerCase: /[a-z]/.test(value),
        hasNumber: /\d/.test(value),
        hasSpecialChar: /[!@#$%^&*(),.?":{}|<>]/.test(value)
      });
    }

    // Clear errors when typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    } else if (!passwordStrength.hasUpperCase || !passwordStrength.hasLowerCase || !passwordStrength.hasNumber) {
      newErrors.password = 'Password must contain uppercase, lowercase, and number';
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    return newErrors;
  };

  const handleSubmit = () => {
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      console.log('Password reset successful');
      setLoading(false);
      
      if (onPasswordReset) {
        onPasswordReset();
      }
    }, 2000);
  };

  const getStrengthColor = () => {
    const checkedCount = Object.values(passwordStrength).filter(Boolean).length;
    if (checkedCount <= 2) return 'bg-red-500';
    if (checkedCount <= 3) return 'bg-yellow-500';
    if (checkedCount <= 4) return 'bg-blue-500';
    return 'bg-green-500';
  };

  const getStrengthText = () => {
    const checkedCount = Object.values(passwordStrength).filter(Boolean).length;
    if (checkedCount <= 2) return 'Weak';
    if (checkedCount <= 3) return 'Fair';
    if (checkedCount <= 4) return 'Good';
    return 'Strong';
  };

  const allRequirementsMet = Object.values(passwordStrength).every(Boolean);

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50 flex flex-col">
      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center px-6 py-8">
        <div className="max-w-md w-full">
          {/* Icon & Title */}
          <div className="text-center mb-8">
            <div className="inline-block bg-gradient-to-br from-orange-500 to-red-500 rounded-full p-6 mb-4">
              <ShieldCheck className="w-16 h-16 text-white" strokeWidth={2} />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Create New Password</h1>
            <p className="text-gray-600">
              Your new password must be different from previously used passwords
            </p>
          </div>

          {/* Form */}
          <div className="space-y-5">
            {/* New Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                New Password
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter new password"
                  className={`w-full pl-12 pr-12 py-3.5 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all ${
                    errors.password ? 'border-red-300' : 'border-gray-200'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              {errors.password && (
                <p className="text-red-500 text-sm mt-1">{errors.password}</p>
              )}

              {/* Password Strength Indicator */}
              {formData.password && (
                <div className="mt-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600">Password strength:</span>
                    <span className={`text-sm font-semibold ${
                      getStrengthText() === 'Weak' ? 'text-red-600' :
                      getStrengthText() === 'Fair' ? 'text-yellow-600' :
                      getStrengthText() === 'Good' ? 'text-blue-600' :
                      'text-green-600'
                    }`}>
                      {getStrengthText()}
                    </span>
                  </div>
                  <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                      className={`h-full transition-all duration-300 ${getStrengthColor()}`}
                      style={{ width: `${(Object.values(passwordStrength).filter(Boolean).length / 5) * 100}%` }}
                    ></div>
                  </div>
                </div>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Confirm Password
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Re-enter new password"
                  className={`w-full pl-12 pr-12 py-3.5 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all ${
                    errors.confirmPassword ? 'border-red-300' : 'border-gray-200'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              {errors.confirmPassword && (
                <p className="text-red-500 text-sm mt-1">{errors.confirmPassword}</p>
              )}

              {/* Password Match Indicator */}
              {formData.confirmPassword && formData.password && (
                <div className="mt-2 flex items-center gap-2">
                  {formData.password === formData.confirmPassword ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-green-500" />
                      <span className="text-sm text-green-600">Passwords match</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-4 h-4 text-red-500" />
                      <span className="text-sm text-red-600">Passwords don't match</span>
                    </>
                  )}
                </div>
              )}
            </div>

            {/* Password Requirements */}
            <div className="p-4 bg-gray-50 rounded-xl space-y-2">
              <p className="text-sm font-medium text-gray-700 mb-3">
                Password must contain:
              </p>
              <div className="space-y-2">
                <RequirementItem 
                  met={passwordStrength.hasMinLength} 
                  text="At least 8 characters"
                />
                <RequirementItem 
                  met={passwordStrength.hasUpperCase} 
                  text="One uppercase letter (A-Z)"
                />
                <RequirementItem 
                  met={passwordStrength.hasLowerCase} 
                  text="One lowercase letter (a-z)"
                />
                <RequirementItem 
                  met={passwordStrength.hasNumber} 
                  text="One number (0-9)"
                />
                <RequirementItem 
                  met={passwordStrength.hasSpecialChar} 
                  text="One special character (!@#$%^&*)"
                />
              </div>
            </div>

            {/* Reset Button */}
            <button
              onClick={handleSubmit}
              disabled={loading || !allRequirementsMet}
              className={`w-full py-4 rounded-xl font-semibold text-lg shadow-lg transition-all duration-200 flex items-center justify-center gap-2 ${
                allRequirementsMet && !loading
                  ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white hover:shadow-xl transform hover:scale-105'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Resetting Password...
                </>
              ) : (
                <>
                  <ShieldCheck className="w-5 h-5" />
                  Reset Password
                </>
              )}
            </button>
          </div>

          {/* Security Note */}
          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-xl">
            <div className="flex gap-3">
              <div className="text-2xl">🔒</div>
              <div>
                <p className="text-sm text-blue-900 font-medium mb-1">
                  Keep your password secure
                </p>
                <p className="text-xs text-blue-700 leading-relaxed">
                  Don't share your password with anyone. Eatify will never ask you for your password via email or phone.
                </p>
              </div>
            </div>
          </div>

          {/* Back to Login */}
          <div className="text-center mt-6">
            <button
              onClick={() => onBack && onBack()}
              className="text-gray-600 text-sm hover:text-gray-900 transition-colors"
            >
              ← Back to Login
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Helper component for requirements
function RequirementItem({ met, text }) {
  return (
    <div className="flex items-center gap-2">
      {met ? (
        <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0" />
      ) : (
        <div className="w-4 h-4 border-2 border-gray-300 rounded-full flex-shrink-0"></div>
      )}
      <span className={`text-sm ${met ? 'text-gray-900' : 'text-gray-500'}`}>
        {text}
      </span>
    </div>
  );
}