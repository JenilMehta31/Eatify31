import React, { useState, useEffect } from 'react';
import { Utensils, Sparkles } from 'lucide-react';

export default function SplashScreen() {
  const [fadeOut, setFadeOut] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Simulate loading progress
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 2;
      });
    }, 30);

    // Fade out after 3 seconds
    const timer = setTimeout(() => {
      setFadeOut(true);
    }, 3000);

    return () => {
      clearInterval(progressInterval);
      clearTimeout(timer);
    };
  }, []);

  return (
    <div 
      className={`min-h-screen bg-gradient-to-br from-orange-500 via-red-500 to-pink-500 flex items-center justify-center transition-opacity duration-1000 ${fadeOut ? 'opacity-0' : 'opacity-100'}`}
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-32 h-32 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 w-60 h-60 bg-white/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '0.5s' }}></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 text-center px-6">
        {/* Logo Container with Animation */}
        <div className="mb-8 animate-bounce">
          <div className="relative inline-block">
            {/* Glow Effect */}
            <div className="absolute inset-0 bg-white rounded-full blur-2xl opacity-50"></div>
            
            {/* Logo Circle */}
            <div className="relative bg-white rounded-full p-8 shadow-2xl">
              <Utensils className="w-20 h-20 text-orange-500" strokeWidth={2.5} />
            </div>

            {/* Sparkle Icon */}
            <Sparkles 
              className="absolute -top-2 -right-2 w-8 h-8 text-yellow-300 animate-spin" 
              style={{ animationDuration: '3s' }}
            />
          </div>
        </div>

        {/* App Name */}
        <h1 className="text-6xl font-bold text-white mb-3 tracking-tight">
          Eatify
        </h1>
        
        {/* Tagline */}
        <p className="text-xl text-white/90 mb-12 font-light">
          Food that brings joy
        </p>

        {/* Loading Bar */}
        <div className="w-64 mx-auto">
          <div className="h-1 bg-white/30 rounded-full overflow-hidden">
            <div 
              className="h-full bg-white rounded-full transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <p className="text-white/70 text-sm mt-3">Loading your experience...</p>
        </div>
      </div>

      {/* Bottom Branding */}
      <div className="absolute bottom-8 text-center w-full">
        <p className="text-white/60 text-sm">
          Made with ❤️ for food lovers
        </p>
      </div>
    </div>
  );
}