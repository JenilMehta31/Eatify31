import React, { useState } from 'react';
import { ChevronRight, MapPin, Clock, Star, ShoppingBag } from 'lucide-react';

export default function WelcomePage({ onGetStarted, onSkip }) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      icon: MapPin,
      title: "Discover Restaurants Near You",
      description: "Find the best restaurants around you with just a tap. We deliver happiness to your doorstep.",
      color: "from-orange-400 to-red-500",
      image: "🍕"
    },
    {
      icon: Clock,
      title: "Fast & Fresh Delivery",
      description: "Get your favorite food delivered hot and fresh in minutes. Track your order in real-time.",
      color: "from-purple-400 to-pink-500",
      image: "🚴"
    },
    {
      icon: Star,
      title: "Top Rated Quality",
      description: "Order from the highest rated restaurants. Read reviews and ratings from real customers.",
      color: "from-blue-400 to-cyan-500",
      image: "⭐"
    },
    {
      icon: ShoppingBag,
      title: "Multiple Restaurants, One Order",
      description: "Order from multiple restaurants in a single checkout. Save time and delivery fees!",
      color: "from-green-400 to-teal-500",
      image: "🛍️"
    }
  ];

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const handleSkip = () => {
    if (onSkip) onSkip();
    if (onGetStarted) onGetStarted();
  };

  const handleGetStarted = () => {
    if (onGetStarted) onGetStarted();
  };

  const CurrentIcon = slides[currentSlide].icon;
  const isLastSlide = currentSlide === slides.length - 1;

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Skip Button */}
      <div className="absolute top-6 right-6 z-10">
        {!isLastSlide && (
          <button 
            onClick={handleSkip}
            className="text-gray-500 font-medium hover:text-gray-700 transition-colors"
          >
            Skip
          </button>
        )}
      </div>

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="max-w-md w-full text-center">
          {/* Animated Icon Container */}
          <div className={`mb-8 transition-all duration-500 ${currentSlide % 2 === 0 ? 'animate-bounce' : 'animate-pulse'}`}>
            <div className={`inline-block bg-gradient-to-br ${slides[currentSlide].color} rounded-full p-8 shadow-2xl`}>
              <div className="text-8xl">{slides[currentSlide].image}</div>
            </div>
          </div>

          {/* Text Content */}
          <div className="space-y-4 mb-12">
            <h1 className="text-3xl font-bold text-gray-900 leading-tight transition-all duration-300">
              {slides[currentSlide].title}
            </h1>
            <p className="text-gray-600 text-lg leading-relaxed transition-all duration-300">
              {slides[currentSlide].description}
            </p>
          </div>

          {/* Slide Indicators */}
          <div className="flex justify-center gap-2 mb-8">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === currentSlide 
                    ? 'w-8 bg-orange-500' 
                    : 'w-2 bg-gray-300'
                }`}
              />
            ))}
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            {isLastSlide ? (
              <button
                onClick={handleGetStarted}
                className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-4 rounded-2xl font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 flex items-center justify-center gap-2"
              >
                Get Started
                <ChevronRight className="w-5 h-5" />
              </button>
            ) : (
              <button
                onClick={handleNext}
                className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-4 rounded-2xl font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 flex items-center justify-center gap-2"
              >
                Next
                <ChevronRight className="w-5 h-5" />
              </button>
            )}

            {isLastSlide && (
              <button
                onClick={handleSkip}
                className="w-full bg-gray-100 text-gray-700 py-4 rounded-2xl font-semibold text-lg hover:bg-gray-200 transition-all duration-200"
              >
                I already have an account
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Decoration */}
      <div className="h-32 bg-gradient-to-t from-gray-50 to-transparent"></div>
    </div>
  );
}