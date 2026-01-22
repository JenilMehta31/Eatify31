import React, { useState } from "react";
import { Star, ChevronLeft, Heart } from "lucide-react";

export default function FavoritesPage({ onBack }) {
  const [favorites, setFavorites] = useState([
    {
      id: 1,
      name: "Pizza Paradise",
      cuisine: "Italian, Pizza",
      rating: 4.5,
      ratingCount: "1.2K",
      deliveryTime: "25-30",
      distance: "2.5",
      price: "₹200",
      discount: "50% OFF",
      image: "🍕",
      lastOrdered: "2 days ago",
    },
    {
      id: 3,
      name: "Desi Dhaba",
      cuisine: "North Indian, Punjabi",
      rating: 4.6,
      ratingCount: "2.3K",
      deliveryTime: "30-35",
      distance: "3.2",
      price: "₹300",
      discount: "20% OFF",
      image: "🍛",
      lastOrdered: "1 week ago",
    },
    {
      id: 5,
      name: "Sweet Treats",
      cuisine: "Desserts, Bakery",
      rating: 4.7,
      ratingCount: "980",
      deliveryTime: "15-20",
      distance: "1.5",
      price: "₹100",
      discount: "",
      image: "🍰",
      lastOrdered: "3 days ago",
    },
    {
      id: 6,
      name: "Sushi Central",
      cuisine: "Japanese, Sushi",
      rating: 4.8,
      ratingCount: "750",
      deliveryTime: "35-40",
      distance: "4.5",
      price: "₹500",
      discount: "15% OFF",
      image: "🍣",
      lastOrdered: "2 weeks ago",
    },
  ]);

  const removeFavorite = (id) => {
    setFavorites(favorites.filter(r => r.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-6">
      <div className="bg-gradient-to-r from-pink-500 to-red-500 text-white sticky top-0 z-50 shadow-lg">
        <div className="px-6 py-6">
          <div className="flex items-center gap-3">
            <button onClick={onBack} className="p-2 hover:bg-white/20 rounded-lg">
              <ChevronLeft className="w-6 h-6" />
            </button>
            <div>
              <h1 className="text-2xl font-bold">My Favorites</h1>
              <p className="text-sm opacity-90">{favorites.length} saved restaurants</p>
            </div>
          </div>
        </div>
      </div>

      <div className="px-6 py-6">
        {favorites.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">💔</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              No favorites yet
            </h3>
            <p className="text-gray-500">
              Start adding restaurants to your favorites!
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {favorites.map((restaurant) => (
              <div
                key={restaurant.id}
                className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all"
              >
                <div className="flex gap-4 p-4">
                  <div className="relative w-24 h-24 bg-gradient-to-br from-pink-100 to-red-100 rounded-xl flex items-center justify-center flex-shrink-0">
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
                      <button
                        onClick={() => removeFavorite(restaurant.id)}
                        className="p-2 hover:bg-gray-100 rounded-lg"
                      >
                        <Heart className="w-5 h-5 fill-red-500 text-red-500" />
                      </button>
                    </div>

                    <p className="text-gray-500 text-sm mb-2">{restaurant.cuisine}</p>

                    <div className="flex items-center gap-3 text-sm mb-2">
                      <div className="flex items-center gap-1 bg-green-600 text-white px-2 py-1 rounded">
                        <Star className="w-3 h-3 fill-current" />
                        <span className="font-semibold">{restaurant.rating}</span>
                      </div>
                      <span className="text-gray-500">({restaurant.ratingCount})</span>
                      <span className="text-gray-400">•</span>
                      <span className="text-gray-700">{restaurant.deliveryTime} mins</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <p className="text-xs text-gray-500">
                        Last ordered: {restaurant.lastOrdered}
                      </p>
                      <button className="bg-orange-500 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-orange-600">
                        Reorder
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}