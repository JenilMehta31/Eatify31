import React, { useState, useEffect } from 'react';

// ==================== AUTH PAGES ====================
import SplashScreen from './pages/user/auth/SplashScreen';
import WelcomePage from './pages/user/auth/WelcomePage';
import LoginPage from './pages/user/auth/LoginPage';
import SignupPage from './pages/user/auth/SignupPage';
import OTPVerificationPage from './pages/user/auth/OTPVerificationPage';
import ForgotPasswordPage from './pages/user/auth/ForgotPasswordPage';
import ResetPasswordPage from './pages/user/auth/ResetPasswordPage';

// ==================== HOME & DISCOVERY ====================
import HomePage from './pages/user/home/HomePage';

// ==================== RESTAURANT & MENU ====================
import RestaurantDetailsPage from './pages/user/restaurant/RestaurantDetailsPage';
import RestaurantMenuPage from './pages/user/restaurant/RestaurantMenuPage';
import DishDetailsPage from './pages/user/restaurant/DishDetailsPage';
import AddonsCustomizationPage from './pages/user/restaurant/AddonsCustomizationPage';
import ReviewsRatingsPage from './pages/user/restaurant/ReviewsRatingsPage';
import RestaurantInfoPage from './pages/user/restaurant/RestaurantInfoPage';

function App() {
  // ==================== STATE MANAGEMENT ====================
  
  // Current page state
  const [currentPage, setCurrentPage] = useState('splash');
  const [fadeIn, setFadeIn] = useState(false);
  
  // User data
  const [userPhone, setUserPhone] = useState('+91 98765 43210');
  const [otpContext, setOtpContext] = useState('signup'); // 'signup' or 'forgotPassword'
  
  // Restaurant & Menu data
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  const [selectedDish, setSelectedDish] = useState(null);
  
  // Cart state
  const [cart, setCart] = useState([]);

  // ==================== EFFECTS ====================
  
  useEffect(() => {
    // Auto transition from Splash to Welcome after 3 seconds
    if (currentPage === 'splash') {
      const timer = setTimeout(() => {
        setCurrentPage('welcome');
        setFadeIn(false);
        setTimeout(() => setFadeIn(true), 100);
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [currentPage]);

  // ==================== HELPER FUNCTIONS ====================
  
  const handlePageTransition = (nextPage, data = {}) => {
    console.log('🔄 Transitioning to:', nextPage, 'with data:', data);
    
    // Store phone number for OTP
    if (data.phone) {
      console.log('📱 Storing phone number:', data.phone);
      setUserPhone(data.phone);
    }
    
    // Store OTP context (signup vs forgot password)
    if (data.context) {
      console.log('📝 OTP context:', data.context);
      setOtpContext(data.context);
    }

    // Store selected restaurant
    if (data.restaurant) {
      console.log('🏪 Selected restaurant:', data.restaurant);
      setSelectedRestaurant(data.restaurant);
    }

    // Store selected dish
    if (data.dish) {
      console.log('🍕 Selected dish:', data.dish);
      setSelectedDish(data.dish);
    }
    
    // Smooth transition
    setFadeIn(false);
    setTimeout(() => {
      setCurrentPage(nextPage);
      console.log('✅ Current page is now:', nextPage);
      setTimeout(() => setFadeIn(true), 100);
    }, 300);
  };

  const addToCart = (item) => {
    console.log('🛒 Adding to cart:', item);
    setCart(prev => [...prev, item]);
    console.log('📊 Cart items:', cart.length + 1);
    alert('✅ Added to cart!');
  };

  const updateCartItem = (index, updatedItem) => {
    setCart(prev => {
      const newCart = [...prev];
      newCart[index] = updatedItem;
      return newCart;
    });
  };

  const removeFromCart = (index) => {
    setCart(prev => prev.filter((_, i) => i !== index));
  };

  const getTotalItems = () => {
    return cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
  };

  const getTotalPrice = () => {
    return cart.reduce((sum, item) => sum + (item.total || item.price || 0), 0);
  };

  // ==================== RENDER ====================
  
  return (
    <div className="relative">
      
      {/* ==================== AUTH PAGES ==================== */}
      
      {currentPage === 'splash' && <SplashScreen />}
      
      {currentPage === 'welcome' && (
        <div className={`transition-opacity duration-700 ${fadeIn ? 'opacity-100' : 'opacity-0'}`}>
          <WelcomePage 
            onGetStarted={() => handlePageTransition('login')} 
            onSkip={() => handlePageTransition('login')}
          />
        </div>
      )}

      {currentPage === 'login' && (
        <div className={`transition-opacity duration-700 ${fadeIn ? 'opacity-100' : 'opacity-0'}`}>
          <LoginPage 
            onBack={() => handlePageTransition('welcome')}
            onSignupClick={() => handlePageTransition('signup')}
            onForgotPassword={() => handlePageTransition('forgotPassword')}
            onLoginSuccess={() => handlePageTransition('home')}
          />
        </div>
      )}

      {currentPage === 'signup' && (
        <div className={`transition-opacity duration-700 ${fadeIn ? 'opacity-100' : 'opacity-0'}`}>
          <SignupPage 
            onBack={() => handlePageTransition('login')}
            onLoginClick={() => handlePageTransition('login')}
            onSuccess={(phone) => handlePageTransition('otp', { phone, context: 'signup' })}
          />
        </div>
      )}

      {currentPage === 'otp' && (
        <div className={`transition-opacity duration-700 ${fadeIn ? 'opacity-100' : 'opacity-0'}`}>
          <OTPVerificationPage 
            onBack={() => {
              if (otpContext === 'forgotPassword') {
                handlePageTransition('forgotPassword');
              } else {
                handlePageTransition('signup');
              }
            }}
            onVerified={() => {
              console.log('OTP Verified! Context:', otpContext);
              if (otpContext === 'forgotPassword') {
                handlePageTransition('resetPassword');
              } else {
                alert('✅ Account verified successfully! Welcome to Eatify!');
                handlePageTransition('home');
              }
            }}
            phoneNumber={userPhone}
          />
        </div>
      )}

      {currentPage === 'forgotPassword' && (
        <div className={`transition-opacity duration-700 ${fadeIn ? 'opacity-100' : 'opacity-0'}`}>
          <ForgotPasswordPage 
            onBack={() => handlePageTransition('login')}
            onOTPSent={(method, contact) => {
              console.log(`Reset ${method} sent to:`, contact);
              if (method === 'phone') {
                handlePageTransition('otp', { phone: contact, context: 'forgotPassword' });
              } else {
                alert(`✉️ Password reset link sent to ${contact}. Please check your email.`);
                handlePageTransition('login');
              }
            }}
          />
        </div>
      )}

      {currentPage === 'resetPassword' && (
        <div className={`transition-opacity duration-700 ${fadeIn ? 'opacity-100' : 'opacity-0'}`}>
          <ResetPasswordPage 
            onBack={() => handlePageTransition('login')}
            onPasswordReset={() => {
              console.log('Password reset successful!');
              alert('✅ Password reset successfully! You can now login with your new password.');
              handlePageTransition('login');
            }}
          />
        </div>
      )}

      {/* ==================== HOME & DISCOVERY ==================== */}

      {currentPage === 'home' && (
        <div className={`transition-opacity duration-700 ${fadeIn ? 'opacity-100' : 'opacity-0'}`}>
          <HomePage 
            onRestaurantClick={(restaurant) => handlePageTransition('restaurantDetails', { restaurant })}
            onSearchClick={() => handlePageTransition('search')}
            onCategoryClick={(category) => handlePageTransition('restaurantList', { category })}
            onFavoritesClick={() => handlePageTransition('favorites')}
            onProfileClick={() => handlePageTransition('profile')}
          />
        </div>
      )}

      {/* ==================== RESTAURANT PAGES ==================== */}

      {currentPage === 'restaurantDetails' && (
        <div className={`transition-opacity duration-700 ${fadeIn ? 'opacity-100' : 'opacity-0'}`}>
          <RestaurantDetailsPage 
            onBack={() => handlePageTransition('home')}
            onViewMenu={() => handlePageTransition('menu')}
            onViewInfo={() => handlePageTransition('restaurantInfo')}
            onViewReviews={() => handlePageTransition('reviews')}
            restaurant={selectedRestaurant}
          />
        </div>
      )}

      {currentPage === 'menu' && (
        <div className={`transition-opacity duration-700 ${fadeIn ? 'opacity-100' : 'opacity-0'}`}>
          <RestaurantMenuPage 
            onBack={() => handlePageTransition('restaurantDetails')}
            onViewCart={() => console.log('Navigate to cart - not built yet')}
            onDishClick={(dish) => handlePageTransition('dishDetails', { dish })}
            restaurant={selectedRestaurant}
          />
        </div>
      )}

      {currentPage === 'dishDetails' && (
        <div className={`transition-opacity duration-700 ${fadeIn ? 'opacity-100' : 'opacity-0'}`}>
          <DishDetailsPage 
            onBack={() => handlePageTransition('menu')}
            onAddToCart={(item) => {
              addToCart(item);
              handlePageTransition('menu');
            }}
            onCustomize={() => handlePageTransition('addonsCustomization')}
            dish={selectedDish}
          />
        </div>
      )}

      {currentPage === 'addonsCustomization' && (
        <div className={`transition-opacity duration-700 ${fadeIn ? 'opacity-100' : 'opacity-0'}`}>
          <AddonsCustomizationPage 
            onBack={() => handlePageTransition('dishDetails')}
            onConfirm={(customizations) => {
              console.log('✅ Customizations confirmed:', customizations);
              // Update the selected dish with customizations
              if (selectedDish) {
                setSelectedDish(prev => ({
                  ...prev,
                  customizations
                }));
              }
              handlePageTransition('dishDetails');
            }}
            dish={selectedDish}
          />
        </div>
      )}

      {currentPage === 'restaurantInfo' && (
        <div className={`transition-opacity duration-700 ${fadeIn ? 'opacity-100' : 'opacity-0'}`}>
          <RestaurantInfoPage 
            onBack={() => handlePageTransition('restaurantDetails')}
            restaurant={selectedRestaurant}
          />
        </div>
      )}

      {currentPage === 'reviews' && (
        <div className={`transition-opacity duration-700 ${fadeIn ? 'opacity-100' : 'opacity-0'}`}>
          <ReviewsRatingsPage 
            onBack={() => handlePageTransition('restaurantDetails')}
            restaurant={selectedRestaurant}
          />
        </div>
      )}

      {/* ==================== DEBUG INFO (Remove in production) ==================== */}
      {process.env.NODE_ENV === 'development' && (
        <div className="fixed bottom-4 right-4 bg-black/80 text-white p-3 rounded-lg text-xs z-50">
          <p className="font-bold mb-1">Debug Info:</p>
          <p>Page: {currentPage}</p>
          <p>Cart: {getTotalItems()} items</p>
          <p>Total: ₹{getTotalPrice()}</p>
        </div>
      )}
    </div>
  );
}

export default App;