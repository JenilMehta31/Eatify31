import React, { useState } from 'react';
import { ArrowLeft, Star, Clock, MapPin, Heart, Share2, Info, Phone, Navigation, ChevronRight } from 'lucide-react';

export default function RestaurantDetailsPage({ onBack, onViewMenu }) {
  const [isFavorite, setIsFavorite] = useState(false);

  // Sample restaurant data - will come from API/props
  const restaurant = {
    id: 1,
    name: "Pizza Paradise",
    image: "🍕",
    cuisine: "Italian, Pizza, Fast Food",
    rating: 4.5,
    ratingCount: "1.2K",
    deliveryTime: "25-30",
    distance: "2.5",
    price: "₹200",
    discount: "50% OFF up to ₹100",
    address: "Shop 12, Main Market, Abohar, Punjab - 152116",
    phone: "+91 98765 43210",
    openTime: "10:00 AM",
    closeTime: "11:00 PM",
    isOpen: true,
    isVeg: false,
    features: ["Free Delivery", "Accepts Cards", "Table Booking"],
    offers: [
      { id: 1, title: "50% OFF", description: "Up to ₹100 on orders above ₹199" },
      { id: 2, title: "Free Delivery", description: "On orders above ₹149" }
    ]
  };

  const reviews = [
    {
      id: 1,
      user: "Rajesh Kumar",
      rating: 5,
      date: "2 days ago",
      comment: "Amazing pizza! The cheese burst is absolutely delicious. Fast delivery too!",
      helpful: 12
    },
    {
      id: 2,
      user: "Priya Sharma",
      rating: 4,
      date: "1 week ago",
      comment: "Good quality food. Packaging was excellent. Slightly delayed but worth the wait.",
      helpful: 8
    },
    {
      id: 3,
      user: "Amit Patel",
      rating: 5,
      date: "2 weeks ago",
      comment: "Best pizza in town! Great taste and reasonable prices.",
      helpful: 15
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header with Image */}
      <div className="relative h-64 bg-gradient-to-br from-orange-400 to-red-500">
        {/* Back Button */}
        <button
          onClick={() => onBack && onBack()}
          className="absolute top-6 left-6 z-10 bg-white p-2 rounded-full shadow-lg hover:bg-gray-100 transition-colors"
        >
          <ArrowLeft className="w-6 h-6 text-gray-800" />
        </button>

        {/* Action Buttons */}
        <div className="absolute top-6 right-6 z-10 flex gap-2">
          <button className="bg-white p-2 rounded-full shadow-lg hover:bg-gray-100 transition-colors">
            <Share2 className="w-6 h-6 text-gray-800" />
          </button>
          <button
            onClick={() => setIsFavorite(!isFavorite)}
            className="bg-white p-2 rounded-full shadow-lg hover:bg-gray-100 transition-colors"
          >
            <Heart
              className={`w-6 h-6 ${
                isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-800'
              }`}
            />
          </button>
        </div>

        {/* Restaurant Image */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-9xl">{restaurant.image}</div>
        </div>

        {/* Discount Badge */}
        {restaurant.discount && (
          <div className="absolute bottom-4 left-6 bg-blue-600 text-white px-4 py-2 rounded-lg font-bold shadow-lg">
            {restaurant.discount}
          </div>
        )}
      </div>

      {/* Restaurant Info */}
      <div className="bg-white px-6 py-5 shadow-sm">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-gray-900 mb-1">{restaurant.name}</h1>
            <p className="text-gray-600 mb-2">{restaurant.cuisine}</p>
            <p className="text-sm text-gray-500">{restaurant.address}</p>
          </div>
          {!restaurant.isVeg && (
            <div className="flex-shrink-0 w-6 h-6 border-2 border-red-600 rounded flex items-center justify-center">
              <div className="w-3 h-3 bg-red-600 rounded-full"></div>
            </div>
          )}
        </div>

        {/* Rating & Details */}
        <div className="flex items-center gap-4 flex-wrap">
          <div className="flex items-center gap-2 bg-green-600 text-white px-3 py-1 rounded">
            <Star className="w-4 h-4 fill-current" />
            <span className="font-semibold">{restaurant.rating}</span>
            <span className="text-sm">({restaurant.ratingCount})</span>
          </div>
          <div className="flex items-center gap-1 text-gray-700">
            <Clock className="w-4 h-4" />
            <span className="text-sm">{restaurant.deliveryTime} mins</span>
          </div>
          <div className="flex items-center gap-1 text-gray-700">
            <MapPin className="w-4 h-4" />
            <span className="text-sm">{restaurant.distance} km</span>
          </div>
          <div className="text-sm font-medium text-gray-700">
            {restaurant.price} for two
          </div>
        </div>

        {/* Operating Hours */}
        <div className="mt-4 flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${restaurant.isOpen ? 'bg-green-500' : 'bg-red-500'}`}></div>
          <span className={`text-sm font-medium ${restaurant.isOpen ? 'text-green-600' : 'text-red-600'}`}>
            {restaurant.isOpen ? 'Open Now' : 'Closed'}
          </span>
          <span className="text-sm text-gray-500">
            • {restaurant.openTime} - {restaurant.closeTime}
          </span>
        </div>
      </div>

      {/* Features */}
      <div className="bg-white mt-2 px-6 py-4">
        <div className="flex gap-3 overflow-x-auto pb-2">
          {restaurant.features.map((feature, index) => (
            <div
              key={index}
              className="flex-shrink-0 px-4 py-2 bg-orange-50 text-orange-700 rounded-lg text-sm font-medium"
            >
              {feature}
            </div>
          ))}
        </div>
      </div>

      {/* Offers */}
      <div className="bg-white mt-2 px-6 py-5">
        <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
          🎁 Offers for you
        </h2>
        <div className="space-y-3">
          {restaurant.offers.map((offer) => (
            <div
              key={offer.id}
              className="border-2 border-dashed border-orange-300 rounded-xl p-4 bg-orange-50"
            >
              <h3 className="font-bold text-orange-600 mb-1">{offer.title}</h3>
              <p className="text-sm text-gray-600">{offer.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white mt-2 px-6 py-5">
        <div className="grid grid-cols-2 gap-3">
          <button className="flex items-center justify-center gap-2 border-2 border-gray-300 rounded-xl py-3 hover:bg-gray-50 transition-colors">
            <Phone className="w-5 h-5 text-gray-700" />
            <span className="font-medium text-gray-700">Call</span>
          </button>
          <button className="flex items-center justify-center gap-2 border-2 border-gray-300 rounded-xl py-3 hover:bg-gray-50 transition-colors">
            <Navigation className="w-5 h-5 text-gray-700" />
            <span className="font-medium text-gray-700">Directions</span>
          </button>
        </div>
      </div>

      {/* Reviews */}
      <div className="bg-white mt-2 px-6 py-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-gray-900">
            Reviews ({restaurant.ratingCount})
          </h2>
          <button className="text-orange-600 font-medium text-sm flex items-center gap-1">
            See all
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-4">
          {reviews.map((review) => (
            <div key={review.id} className="border-b border-gray-100 pb-4 last:border-0">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h3 className="font-semibold text-gray-900">{review.user}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="flex items-center gap-1 bg-green-600 text-white px-2 py-0.5 rounded text-xs">
                      <Star className="w-3 h-3 fill-current" />
                      <span>{review.rating}</span>
                    </div>
                    <span className="text-xs text-gray-500">{review.date}</span>
                  </div>
                </div>
              </div>
              <p className="text-gray-700 text-sm mb-2">{review.comment}</p>
              <button className="text-xs text-gray-500 hover:text-gray-700">
                👍 Helpful ({review.helpful})
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-4 shadow-lg">
        <button
          onClick={() => onViewMenu && onViewMenu()}
          className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all flex items-center justify-center gap-2"
        >
          View Full Menu
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}