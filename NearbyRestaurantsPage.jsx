import React, { useState } from "react";
import { Star, ChevronLeft, MapPin, Navigation, SlidersHorizontal } from "lucide-react";

export default function NearbyRestaurantsPage({ onBack }) {
  const [sortBy, setSortBy] = useState("distance");
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    withinKm: "5",
    openNow: false,
    rating4Plus: false,
  });

  const restaurants = [
    {
      id: 1,
      name: "Coffee House",
      cuisine: "Cafe, Beverages",
      rating: 4.4,
      ratingCount: "650",
      deliveryTime: "10-15",
      distance: "0.5",
      price: "₹150",
      image: "☕",
      isOpen: true,
      isVeg: false,
    },
    {
      id: 2,
      name: "Quick Bites",
      cuisine: "Fast Food, Snacks",
      rating: 4.2,
      ratingCount: "420",
      deliveryTime: "15-20",
      distance: "0.8",
      price: "₹100",
      image: "🌯",
      isOpen: true,
      isVeg: false,
    },
    {
      id: 3,
      name: "Burger King",
      cuisine: "American, Burgers",
      rating: 4.3,
      ratingCount: "890",
      deliveryTime: "20-25",
      distance: "1.8",
      price: "₹150",
      image: "🍔",
      isOpen: true,
      isVeg: false,
    },
    {
      id: 4,
      name: "Pizza Paradise",
      cuisine: "Italian, Pizza",
      rating: 4.5,
      ratingCount: "1.2K",
      deliveryTime: "25-30",
      distance: "2.5",
      price: "₹200",
      image: "🍕",
      isOpen: true,
      isVeg: false,
    },
    {
      id: 5,
      name: "Desi Dhaba",
      cuisine: "North Indian, Punjabi",
      rating: 4.6,
      ratingCount: "2.3K",
      deliveryTime: "30-35",
      distance: "3.2",
      price: "₹300",
      image: "🍛",
      isOpen: true,
      isVeg: true,
    },
    {
      id: 6,
      name: "Chinese Wok",
      cuisine: "Chinese, Asian",
      rating: 4.4,
      ratingCount: "1.5K",
      deliveryTime: "25-30",
      distance: "4.2",
      price: "₹250",
      image: "🥡",
      isOpen: false,
      isVeg: false,
    },
  ];

  const sortOptions = [
    { value: "distance", label: "Distance" },
    { value: "rating", label: "Rating" },
    { value: "deliveryTime", label: "Delivery Time" },
  ];

  const filteredRestaurants = restaurants.filter(r => {
    if (filters.openNow && !r.isOpen) return false;
    if (filters.rating4Plus && r.rating < 4.0) return false;
    if (parseFloat(r.distance) > parseFloat(filters.withinKm)) return false;
    return true;
  });

  return (
    <div className="min-h-screen bg-gray-50 pb-6">
      <div className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white sticky top-0 z-50 shadow-lg">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <button onClick={onBack} className="p-2 hover:bg-white/20 rounded-lg">
                <ChevronLeft className="w-6 h-6" />
              </button>
              <div>
                <h1 className="text-xl font-bold">Nearby Restaurants</h1>
                <div className="flex items-center gap-1 text-sm opacity-90">
                  <MapPin className="w-4 h-4" />
                  <span>Ahmedabad, Gujarat</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => setShowFilters(!showFilters)}
              className="p-2 hover:bg-white/20 rounded-lg"
            >
              <SlidersHorizontal className="w-6 h-6" />
            </button>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-2">
            {sortOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => setSortBy(option.value)}
                className={`px-4 py-2 rounded-full whitespace-nowrap font-medium ${
                  sortBy === option.value
                    ? "bg-white text-blue-600"
                    : "bg-white/20 text-white"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>

          {showFilters && (
            <div className="mt-4 p-4 bg-white/10 backdrop-blur rounded-xl">
              <h3 className="font-bold mb-3">Filters</h3>

              <div className="space-y-3">
                <div>
                  <label className="block text-sm mb-2">Within (km)</label>
                  <select
                    value={filters.withinKm}
                    onChange={(e) => setFilters({ ...filters, withinKm: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg text-gray-900"
                  >
                    <option value="1">1 km</option>
                    <option value="2">2 km</option>
                    <option value="5">5 km</option>
                    <option value="10">10 km</option>
                  </select>
                </div>

                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={filters.openNow}
                    onChange={(e) => setFilters({ ...filters, openNow: e.target.checked })}
                    className="w-4 h-4"
                  />
                  <span>Open Now</span>
                </label>

                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={filters.rating4Plus}
                    onChange={(e) => setFilters({ ...filters, rating4Plus: e.target.checked })}
                    className="w-4 h-4"
                  />
                  <span>Rating 4.0+</span>
                </label>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="px-6 py-4">
        <p className="text-gray-600 mb-4">
          {filteredRestaurants.length} restaurants nearby
        </p>

        <div className="space-y-4">
          {filteredRestaurants.map((restaurant) => (
            <div
              key={restaurant.id}
              className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all"
            >
              <div className="flex gap-4 p-4">
                <div className="relative w-24 h-24 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <div className="text-5xl">{restaurant.image}</div>
                </div>

                <div className="flex-1">
                  <div className="flex items-start justify-between mb-1">
                    <h3 className="font-bold text-gray-900 text-lg">
                      {restaurant.name}
                    </h3>
                    {restaurant.isVeg && (
                      <div className="w-5 h-5 border-2 border-green-600 rounded flex items-center justify-center">
                        <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                      </div>
                    )}
                  </div>

                  <p className="text-gray-500 text-sm mb-2">{restaurant.cuisine}</p>

                  <div className="flex items-center gap-3 text-sm mb-2">
                    <div className="flex items-center gap-1 bg-green-600 text-white px-2 py-1 rounded">
                      <Star className="w-3 h-3 fill-current" />
                      <span className="font-semibold">{restaurant.rating}</span>
                    </div>
                    <span className="text-gray-500">({restaurant.ratingCount})</span>
                  </div>

                  <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-1 text-blue-600 font-semibold">
                      <Navigation className="w-4 h-4" />
                      <span>{restaurant.distance} km</span>
                    </div>
                    <span className="text-gray-400">•</span>
                    <span className="text-gray-700">{restaurant.deliveryTime} mins</span>
                    {!restaurant.isOpen && (
                      <>
                        <span className="text-gray-400">•</span>
                        <span className="text-red-600 font-medium">Closed</span>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}