import React, { useState } from "react";
import { Star, ChevronLeft, SlidersHorizontal } from "lucide-react";

export default function AllRestaurantsPage({ onBack }) {
  const [sortBy, setSortBy] = useState("relevance");
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    veg: false,
    fastDelivery: false,
    rating4Plus: false,
  });

  const restaurants = [
    {
      id: 1,
      name: "Pizza Paradise",
      cuisine: "Italian, Pizza",
      rating: 4.5,
      ratingCount: "1.2K",
      deliveryTime: "25-30",
      price: "₹200",
      discount: "50% OFF",
      image: "🍕",
      isVeg: false,
    },
    {
      id: 2,
      name: "Burger King",
      cuisine: "American, Burgers",
      rating: 4.3,
      ratingCount: "890",
      deliveryTime: "20-25",
      price: "₹150",
      discount: "30% OFF",
      image: "🍔",
      isVeg: false,
    },
    {
      id: 3,
      name: "Desi Dhaba",
      cuisine: "North Indian, Punjabi",
      rating: 4.6,
      ratingCount: "2.3K",
      deliveryTime: "30-35",
      price: "₹300",
      discount: "20% OFF",
      image: "🍛",
      isVeg: true,
    },
    {
      id: 4,
      name: "Chinese Wok",
      cuisine: "Chinese, Asian",
      rating: 4.4,
      ratingCount: "1.5K",
      deliveryTime: "25-30",
      price: "₹250",
      discount: "40% OFF",
      image: "🥡",
      isVeg: false,
    },
    {
      id: 5,
      name: "Sweet Treats",
      cuisine: "Desserts, Bakery",
      rating: 4.7,
      ratingCount: "980",
      deliveryTime: "15-20",
      price: "₹100",
      discount: "",
      image: "🍰",
      isVeg: true,
    },
    {
      id: 6,
      name: "Sushi Central",
      cuisine: "Japanese, Sushi",
      rating: 4.8,
      ratingCount: "750",
      deliveryTime: "35-40",
      price: "₹500",
      discount: "15% OFF",
      image: "🍣",
      isVeg: false,
    },
  ];

  const sortOptions = [
    { value: "relevance", label: "Relevance" },
    { value: "rating", label: "Rating" },
    { value: "deliveryTime", label: "Delivery Time" },
    { value: "costLowToHigh", label: "Cost: Low to High" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-6">
      <div className="bg-white sticky top-0 z-50 shadow-sm">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-lg">
                <ChevronLeft className="w-6 h-6 text-gray-700" />
              </button>
              <h1 className="text-xl font-bold text-gray-900">
                All Restaurants
              </h1>
            </div>

            <button
              onClick={() => setShowFilters(!showFilters)}
              className="p-2 hover:bg-gray-100 rounded-lg"
            >
              <SlidersHorizontal className="w-6 h-6 text-gray-700" />
            </button>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-2">
            {sortOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => setSortBy(option.value)}
                className={`px-4 py-2 rounded-full whitespace-nowrap font-medium ${
                  sortBy === option.value
                    ? "bg-orange-500 text-white"
                    : "bg-gray-100 text-gray-700"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>

          {showFilters && (
            <div className="mt-4 p-4 bg-gray-50 rounded-xl">
              <h3 className="font-bold text-gray-900 mb-3">Filters</h3>

              <div className="space-y-2">
                {[
                  { key: "veg", label: "Pure Veg" },
                  { key: "fastDelivery", label: "Fast Delivery" },
                  { key: "rating4Plus", label: "Rating 4.0+" },
                ].map((filter) => (
                  <label key={filter.key} className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={filters[filter.key]}
                      onChange={(e) =>
                        setFilters({ ...filters, [filter.key]: e.target.checked })
                      }
                      className="w-4 h-4 text-orange-600"
                    />
                    <span className="text-gray-700">{filter.label}</span>
                  </label>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="px-6 py-4 space-y-4">
        {restaurants.map((restaurant) => (
          <div
            key={restaurant.id}
            className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all"
          >
            <div className="flex gap-4 p-4">
              <div className="relative w-24 h-24 bg-gradient-to-br from-orange-100 to-red-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <div className="text-5xl">{restaurant.image}</div>
                {restaurant.discount && (
                  <div className="absolute top-1 left-1 bg-blue-600 text-white px-2 py-0.5 rounded text-xs font-bold">
                    {restaurant.discount}
                  </div>
                )}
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

                <div className="flex items-center gap-3 text-sm">
                  <div className="flex items-center gap-1 bg-green-600 text-white px-2 py-1 rounded">
                    <Star className="w-3 h-3 fill-current" />
                    <span className="font-semibold">{restaurant.rating}</span>
                  </div>
                  <span className="text-gray-500">({restaurant.ratingCount})</span>
                  <span className="text-gray-400">•</span>
                  <span className="text-gray-700">
                    {restaurant.deliveryTime} mins
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
