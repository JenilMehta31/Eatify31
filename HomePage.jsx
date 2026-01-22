import React, { useState } from "react";
import {
  Search,
  MapPin,
  Star,
  Clock,
  Flame,
  Heart,
  ChevronRight,
  Filter,
  ShoppingBag,
  TrendingUp,
  Navigation,
} from "lucide-react";

export default function HomePage({
  onSearchClick,
  onAllRestaurantsClick,
  onCategoryClick,
  onOffersClick,
  onTopRatedClick,
  onNearbyClick,
  onFavoritesClick,
}) {
  const [likedRestaurants, setLikedRestaurants] = useState(new Set());

  const categories = [
    { id: "pizza", name: "Pizza", icon: "🍕" },
    { id: "burger", name: "Burgers", icon: "🍔" },
    { id: "chinese", name: "Chinese", icon: "🥡" },
    { id: "indian", name: "Indian", icon: "🍛" },
    { id: "dessert", name: "Desserts", icon: "🍰" },
  ];

  const restaurants = [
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
      isVeg: false,
      isFastDelivery: true,
    },
    {
      id: 2,
      name: "Burger King",
      cuisine: "American, Burgers",
      rating: 4.3,
      ratingCount: "890",
      deliveryTime: "20-25",
      distance: "1.8",
      price: "₹150",
      discount: "30% OFF",
      image: "🍔",
      isVeg: false,
      isFastDelivery: true,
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
      isVeg: true,
      isFastDelivery: false,
    },
  ];

  const toggleLike = (id) => {
    const newLiked = new Set(likedRestaurants);
    newLiked.has(id) ? newLiked.delete(id) : newLiked.add(id);
    setLikedRestaurants(newLiked);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white sticky top-0 z-50 shadow-lg">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5" />
              <div>
                <p className="text-sm font-semibold">Deliver to</p>
                <p className="text-xs opacity-90">Ahmedabad, Gujarat</p>
              </div>
            </div>

            <button className="relative p-2 hover:bg-white/20 rounded-lg">
              <ShoppingBag className="w-6 h-6" />
              <span className="absolute -top-1 -right-1 bg-white text-orange-500 text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                0
              </span>
            </button>
          </div>

          <div className="relative" onClick={onSearchClick}>
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search for restaurants or dishes..."
              className="w-full pl-12 pr-12 py-3 rounded-xl text-gray-900 cursor-pointer"
              readOnly
            />
            <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-orange-500 text-white p-2 rounded-lg">
              <Filter className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      <div className="px-6 py-6 pb-24">
        {/* Quick Access Buttons */}
        <div className="mb-6 grid grid-cols-2 gap-3">
          <button
            onClick={onNearbyClick}
            className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white p-4 rounded-xl flex items-center gap-3 hover:scale-[1.02] transition-transform shadow-md"
          >
            <Navigation className="w-6 h-6" />
            <div className="text-left">
              <p className="font-bold">Nearby</p>
              <p className="text-xs opacity-90">Closest to you</p>
            </div>
          </button>

          <button
            onClick={onFavoritesClick}
            className="bg-gradient-to-r from-pink-500 to-red-500 text-white p-4 rounded-xl flex items-center gap-3 hover:scale-[1.02] transition-transform shadow-md"
          >
            <Heart className="w-6 h-6" />
            <div className="text-left">
              <p className="font-bold">Favorites</p>
              <p className="text-xs opacity-90">Your saved list</p>
            </div>
          </button>
        </div>

        <div className="mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            What's on your mind?
          </h2>

          <div className="flex gap-3 overflow-x-auto pb-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => onCategoryClick(category.id)}
                className="flex-shrink-0 flex flex-col items-center gap-2 p-3 rounded-xl bg-white hover:bg-orange-50 transition-colors"
              >
                <div className="text-3xl">{category.icon}</div>
                <span className="text-sm font-medium whitespace-nowrap">
                  {category.name}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div
          onClick={onOffersClick}
          className="mb-6 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl p-6 text-white cursor-pointer hover:scale-[1.02] transition-transform"
        >
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-2xl font-bold mb-2">🎉 Super Saver Deals</h3>
              <p className="text-sm opacity-90 mb-3">
                Up to 60% OFF on your first order
              </p>
              <button className="bg-white text-purple-600 px-6 py-2 rounded-lg font-semibold">
                Explore Now
              </button>
            </div>
            <div className="text-6xl">🎁</div>
          </div>
        </div>

        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900">
            Restaurants near you ({restaurants.length})
          </h2>
          <button
            onClick={onAllRestaurantsClick}
            className="text-orange-600 font-medium text-sm flex items-center gap-1"
          >
            See all
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {restaurants.map((restaurant) => (
            <div
              key={restaurant.id}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
            >
              <div className="relative h-48 bg-gradient-to-br from-orange-100 to-red-100 flex items-center justify-center">
                <div className="text-8xl group-hover:scale-110 transition-transform">
                  {restaurant.image}
                </div>

                {restaurant.discount && (
                  <div className="absolute top-3 left-3 bg-blue-600 text-white px-3 py-1 rounded-lg text-sm font-bold">
                    {restaurant.discount}
                  </div>
                )}

                {restaurant.isFastDelivery && (
                  <div className="absolute top-3 right-3 bg-green-500 text-white p-2 rounded-full">
                    <Flame className="w-4 h-4" />
                  </div>
                )}

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleLike(restaurant.id);
                  }}
                  className="absolute bottom-3 right-3 bg-white p-2 rounded-full shadow-lg hover:scale-110 transition-transform"
                >
                  <Heart
                    className={`w-5 h-5 ${
                      likedRestaurants.has(restaurant.id)
                        ? "fill-red-500 text-red-500"
                        : "text-gray-400"
                    }`}
                  />
                </button>
              </div>

              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-900 text-lg mb-1">
                      {restaurant.name}
                    </h3>
                    <p className="text-gray-500 text-sm mb-2">
                      {restaurant.cuisine}
                    </p>
                  </div>

                  {restaurant.isVeg && (
                    <div className="flex-shrink-0 w-5 h-5 border-2 border-green-600 rounded flex items-center justify-center">
                      <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-1 bg-green-600 text-white px-2 py-1 rounded">
                    <Star className="w-3 h-3 fill-current" />
                    <span className="font-semibold">{restaurant.rating}</span>
                  </div>
                  <span className="text-gray-500">({restaurant.ratingCount})</span>
                  <span className="text-gray-400">•</span>
                  <span className="text-gray-700 font-medium">
                    {restaurant.price} for two
                  </span>
                </div>

                <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
                  <div className="flex items-center gap-1 text-gray-600 text-sm">
                    <Clock className="w-4 h-4" />
                    <span>{restaurant.deliveryTime} mins</span>
                  </div>
                  <div className="flex items-center gap-1 text-gray-600 text-sm">
                    <MapPin className="w-4 h-4" />
                    <span>{restaurant.distance} km</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div
          onClick={onTopRatedClick}
          className="mt-6 bg-gradient-to-r from-orange-400 to-red-500 rounded-2xl p-5 text-white cursor-pointer hover:scale-[1.02] transition-transform flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <TrendingUp className="w-8 h-8" />
            <div>
              <h3 className="text-lg font-bold">Top Rated & Trending</h3>
              <p className="text-sm opacity-90">Discover the best restaurants</p>
            </div>
          </div>
          <ChevronRight className="w-6 h-6" />
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-3 shadow-lg">
        <div className="flex items-center justify-around max-w-lg mx-auto">
          <button className="flex flex-col items-center gap-1 text-orange-600">
            <div className="p-2 bg-orange-50 rounded-lg">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
              </svg>
            </div>
            <span className="text-xs font-medium">Home</span>
          </button>

          <button
            onClick={onSearchClick}
            className="flex flex-col items-center gap-1 text-gray-400 hover:text-gray-600"
          >
            <Search className="w-6 h-6" />
            <span className="text-xs font-medium">Search</span>
          </button>

          <button
            onClick={onFavoritesClick}
            className="flex flex-col items-center gap-1 text-gray-400 hover:text-gray-600"
          >
            <Heart className="w-6 h-6" />
            <span className="text-xs font-medium">Favorites</span>
          </button>

          <button className="flex flex-col items-center gap-1 text-gray-400 hover:text-gray-600">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
                clipRule="evenodd"
              />
            </svg>
            <span className="text-xs font-medium">Profile</span>
          </button>
        </div>
      </div>
    </div>
  );
}