import React from 'react';
import { ArrowLeft, MapPin, Clock, Phone, Mail, Globe, Navigation, Share2, Award, Users, Utensils, ShieldCheck } from 'lucide-react';

export default function RestaurantInfoPage({ onBack, restaurant }) {
  // Sample restaurant data
  const restaurantData = restaurant || {
    name: 'Pizza Paradise',
    image: '🍕',
    address: 'Shop 12, Main Market, Near City Mall',
    area: 'Abohar, Punjab - 152116',
    phone: '+91 98765 43210',
    email: 'info@pizzaparadise.com',
    website: 'www.pizzaparadise.com',
    coordinates: { lat: 30.1445, lng: 74.1987 },
    openingHours: [
      { day: 'Monday', hours: '10:00 AM - 11:00 PM', isOpen: true },
      { day: 'Tuesday', hours: '10:00 AM - 11:00 PM', isOpen: true },
      { day: 'Wednesday', hours: '10:00 AM - 11:00 PM', isOpen: true },
      { day: 'Thursday', hours: '10:00 AM - 11:00 PM', isOpen: true },
      { day: 'Friday', hours: '10:00 AM - 12:00 AM', isOpen: true },
      { day: 'Saturday', hours: '10:00 AM - 12:00 AM', isOpen: true },
      { day: 'Sunday', hours: '10:00 AM - 11:00 PM', isOpen: true }
    ],
    currentlyOpen: true,
    cuisine: ['Italian', 'Pizza', 'Fast Food'],
    features: [
      { icon: '🚗', name: 'Free Delivery', description: 'On orders above ₹149' },
      { icon: '💳', name: 'Accepts Cards', description: 'All major cards accepted' },
      { icon: '📱', name: 'Online Payment', description: 'UPI, Wallets supported' },
      { icon: '🍽️', name: 'Dine-In Available', description: 'Table booking available' },
      { icon: '🥡', name: 'Takeaway', description: 'Quick pickup service' },
      { icon: '♿', name: 'Wheelchair Accessible', description: 'Easy access' }
    ],
    safetyMeasures: [
      'Regular sanitization',
      'Temperature checks',
      'Contactless delivery',
      'Masked staff'
    ],
    certifications: [
      { name: 'FSSAI Licensed', number: 'License No: 12345678901234' },
      { name: 'ISO Certified', number: 'ISO 22000:2018' }
    ],
    established: '2018',
    seatingCapacity: '50 people',
    averageDeliveryTime: '25-30 mins',
    minOrder: '₹99'
  };

  const today = new Date().toLocaleLString('en-US', { weekday: 'long' });
  const todayHours = restaurantData.openingHours.find(h => h.day === today);

  return (
    <div className="min-h-screen bg-gray-50 pb-6">
      {/* Header */}
      <div className="bg-white sticky top-0 z-50 shadow-sm">
        <div className="px-6 py-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => onBack && onBack()}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-6 h-6 text-gray-800" />
            </button>
            <div className="flex-1">
              <h1 className="font-bold text-gray-900 text-lg">Restaurant Info</h1>
              <p className="text-sm text-gray-600">{restaurantData.name}</p>
            </div>
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <Share2 className="w-6 h-6 text-gray-700" />
            </button>
          </div>
        </div>
      </div>

      {/* Restaurant Image */}
      <div className="bg-gradient-to-br from-orange-200 to-red-200 h-48 flex items-center justify-center">
        <div className="text-8xl">{restaurantData.image}</div>
      </div>

      {/* Contact Information */}
      <div className="bg-white px-6 py-5 mb-2">
        <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
          <Phone className="w-5 h-5 text-orange-500" />
          Contact Information
        </h2>
        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-gray-400 mt-1 flex-shrink-0" />
            <div>
              <p className="text-gray-900 font-medium">{restaurantData.address}</p>
              <p className="text-gray-600 text-sm">{restaurantData.area}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Phone className="w-5 h-5 text-gray-400 flex-shrink-0" />
            <a href={`tel:${restaurantData.phone}`} className="text-orange-600 font-medium hover:text-orange-700">
              {restaurantData.phone}
            </a>
          </div>
          <div className="flex items-center gap-3">
            <Mail className="w-5 h-5 text-gray-400 flex-shrink-0" />
            <a href={`mailto:${restaurantData.email}`} className="text-orange-600 font-medium hover:text-orange-700">
              {restaurantData.email}
            </a>
          </div>
          <div className="flex items-center gap-3">
            <Globe className="w-5 h-5 text-gray-400 flex-shrink-0" />
            <a href={`https://${restaurantData.website}`} target="_blank" rel="noopener noreferrer" className="text-orange-600 font-medium hover:text-orange-700">
              {restaurantData.website}
            </a>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-3 mt-5">
          <button className="flex items-center justify-center gap-2 bg-orange-500 text-white py-3 rounded-xl font-medium hover:bg-orange-600 transition-colors">
            <Phone className="w-5 h-5" />
            Call Now
          </button>
          <button className="flex items-center justify-center gap-2 bg-blue-500 text-white py-3 rounded-xl font-medium hover:bg-blue-600 transition-colors">
            <Navigation className="w-5 h-5" />
            Get Directions
          </button>
        </div>
      </div>

      {/* Opening Hours */}
      <div className="bg-white px-6 py-5 mb-2">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
            <Clock className="w-5 h-5 text-orange-500" />
            Opening Hours
          </h2>
          <div className={`px-3 py-1 rounded-full text-sm font-semibold ${
            restaurantData.currentlyOpen
              ? 'bg-green-100 text-green-700'
              : 'bg-red-100 text-red-700'
          }`}>
            {restaurantData.currentlyOpen ? 'Open Now' : 'Closed'}
          </div>
        </div>

        <div className="space-y-3">
          {restaurantData.openingHours.map((schedule) => {
            const isToday = schedule.day === today;
            return (
              <div
                key={schedule.day}
                className={`flex items-center justify-between p-3 rounded-lg ${
                  isToday ? 'bg-orange-50 border-2 border-orange-200' : 'bg-gray-50'
                }`}
              >
                <span className={`font-medium ${isToday ? 'text-orange-700' : 'text-gray-900'}`}>
                  {schedule.day}
                  {isToday && <span className="ml-2 text-xs">(Today)</span>}
                </span>
                <span className={`text-sm ${isToday ? 'text-orange-600 font-semibold' : 'text-gray-600'}`}>
                  {schedule.hours}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Cuisine Types */}
      <div className="bg-white px-6 py-5 mb-2">
        <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
          <Utensils className="w-5 h-5 text-orange-500" />
          Cuisine Types
        </h2>
        <div className="flex flex-wrap gap-2">
          {restaurantData.cuisine.map((type, index) => (
            <span
              key={index}
              className="px-4 py-2 bg-orange-100 text-orange-700 rounded-full font-medium"
            >
              {type}
            </span>
          ))}
        </div>
      </div>

      {/* Features & Amenities */}
      <div className="bg-white px-6 py-5 mb-2">
        <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
          <Award className="w-5 h-5 text-orange-500" />
          Features & Amenities
        </h2>
        <div className="grid grid-cols-2 gap-4">
          {restaurantData.features.map((feature, index) => (
            <div key={index} className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl">
              <div className="text-2xl flex-shrink-0">{feature.icon}</div>
              <div>
                <p className="font-semibold text-gray-900 text-sm mb-0.5">{feature.name}</p>
                <p className="text-xs text-gray-600">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Safety Measures */}
      <div className="bg-white px-6 py-5 mb-2">
        <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-orange-500" />
          Safety Measures
        </h2>
        <div className="grid grid-cols-2 gap-3">
          {restaurantData.safetyMeasures.map((measure, index) => (
            <div key={index} className="flex items-center gap-2 p-3 bg-green-50 rounded-lg">
              <div className="w-2 h-2 bg-green-500 rounded-full flex-shrink-0"></div>
              <span className="text-sm text-gray-900">{measure}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Certifications */}
      <div className="bg-white px-6 py-5 mb-2">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Certifications & Licenses</h2>
        <div className="space-y-3">
          {restaurantData.certifications.map((cert, index) => (
            <div key={index} className="p-4 border-2 border-green-200 bg-green-50 rounded-xl">
              <p className="font-semibold text-gray-900 mb-1 flex items-center gap-2">
                ✓ {cert.name}
              </p>
              <p className="text-sm text-gray-600">{cert.number}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Additional Info */}
      <div className="bg-white px-6 py-5">
        <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
          <Users className="w-5 h-5 text-orange-500" />
          Additional Information
        </h2>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <span className="text-gray-700">Established</span>
            <span className="font-semibold text-gray-900">{restaurantData.established}</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <span className="text-gray-700">Seating Capacity</span>
            <span className="font-semibold text-gray-900">{restaurantData.seatingCapacity}</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <span className="text-gray-700">Avg. Delivery Time</span>
            <span className="font-semibold text-gray-900">{restaurantData.averageDeliveryTime}</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <span className="text-gray-700">Minimum Order</span>
            <span className="font-semibold text-gray-900">{restaurantData.minOrder}</span>
          </div>
        </div>
      </div>
    </div>
  );
}