import React, { useState } from "react";
import { Star, ChevronLeft, TrendingUp } from "lucide-react";

export default function TopRatedPage({ onBack }) {
  const [activeTab, setActiveTab] = useState("trending");

  const restaurants = [
    {
      id: 1,
      name: "Sushi Central",
      cuisine: "Japanese, Sushi",
      rating: 4.8,
      ratingCount: "750",
      deliveryTime: "35-40",
      price: "₹500",
      image: "🍣",
      orders: "2.5K",
    },
    {
      id: 2,
      name: "Sweet Treats",
      cuisine: "Desserts, Bakery",
      rating: 4.7,
      ratingCount: "980",
      deliveryTime: "15-20",
      price: "₹100",
      image: "🍰",
      orders: "3.2K",
    },
    {
      id: 3,
      name: "Desi Dhaba",
      cuisine: "North Indian",
      rating: 4.6,
      ratingCount: "2.3K",
      deliveryTime: "30-35",
      price: "₹300",
      image: "🍛",
      orders: "1.8K",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white">
        <div className="px-6 py-6">
          <div className="flex items-center gap-3 mb-4">
            <button onClick={onBack} className="p-2 hover:bg-white/20 rounded-lg">
              <ChevronLeft className="w-6 h-6" />
            </button>
            <h1 className="text-2xl font-bold">Top Restaurants</h1>
          </div>

          <div className="flex gap-4">
            {["trending", "topRated"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-2 px-2 font-semibold ${
                  activeTab === tab ? "border-b-2 border-white" : "opacity-70"
                }`}
              >
                {tab === "trending" ? "🔥 Trending" : "⭐ Top Rated"}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="px-6 py-6 space-y-4">
        {restaurants.map((restaurant, index) => (
          <div
            key={restaurant.id}
            className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all"
          >
            <div className="flex gap-4 p-4">
              <div className="flex flex-col items-center justify-center">
                <div className="text-3xl font-bold text-orange-500">
                  #{index + 1}
                </div>
                {activeTab === "trending" && (
                  <TrendingUp className="w-5 h-5 text-green-500 mt-1" />
                )}
              </div>

              <div className="relative w-24 h-24 bg-gradient-to-br from-orange-100 to-red-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <div className="text-5xl">{restaurant.image}</div>
              </div>

              <div className="flex-1">
                <h3 className="font-bold text-gray-900 text-lg mb-1">
                  {restaurant.name}
                </h3>
                <p className="text-gray-500 text-sm mb-2">{restaurant.cuisine}</p>

                <div className="flex items-center gap-3 text-sm">
                  <div className="flex items-center gap-1 bg-green-600 text-white px-2 py-1 rounded">
                    <Star className="w-3 h-3 fill-current" />
                    <span className="font-semibold">{restaurant.rating}</span>
                  </div>

                  <span className="text-gray-500">({restaurant.ratingCount})</span>

                  {activeTab === "trending" && (
                    <>
                      <span className="text-gray-400">•</span>
                      <span className="text-gray-700">
                        {restaurant.orders} orders
                      </span>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
