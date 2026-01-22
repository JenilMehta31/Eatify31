import React from "react";
import { Star, ChevronLeft } from "lucide-react";

export default function CategoriesPage({ onBack, category }) {
  const categoryData = {
    pizza: { name: "Pizza", icon: "🍕", color: "from-orange-400 to-red-500" },
    burger: { name: "Burgers", icon: "🍔", color: "from-yellow-400 to-orange-500" },
    chinese: { name: "Chinese", icon: "🥡", color: "from-red-400 to-pink-500" },
    indian: { name: "Indian", icon: "🍛", color: "from-orange-500 to-red-600" },
    dessert: { name: "Desserts", icon: "🍰", color: "from-pink-400 to-purple-500" },
  };

  const currentCategory = categoryData[category] || categoryData.pizza;

  const restaurants = [
    {
      id: 1,
      name: `${currentCategory.name} Paradise`,
      rating: 4.5,
      deliveryTime: "25-30",
      price: "₹200",
      discount: "50% OFF",
    },
    {
      id: 2,
      name: `${currentCategory.name} Hub`,
      rating: 4.3,
      deliveryTime: "20-25",
      price: "₹150",
      discount: "30% OFF",
    },
    {
      id: 3,
      name: `Cheesy ${currentCategory.name}`,
      rating: 4.6,
      deliveryTime: "30-35",
      price: "₹300",
      discount: "20% OFF",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className={`bg-gradient-to-r ${currentCategory.color} text-white`}>
        <div className="px-6 py-6">
          <div className="flex items-center gap-3 mb-4">
            <button onClick={onBack} className="p-2 hover:bg-white/20 rounded-lg">
              <ChevronLeft className="w-6 h-6" />
            </button>

            <div className="text-6xl">{currentCategory.icon}</div>

            <div>
              <h1 className="text-2xl font-bold">{currentCategory.name}</h1>
              <p className="text-sm opacity-90">{restaurants.length} restaurants</p>
            </div>
          </div>
        </div>
      </div>

      <div className="px-6 py-6 space-y-4">
        {restaurants.map((restaurant) => (
          <div
            key={restaurant.id}
            className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all"
          >
            <div className="flex gap-4 p-4">
              <div className="relative w-24 h-24 bg-gradient-to-br from-orange-100 to-red-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <div className="text-5xl">{currentCategory.icon}</div>
              </div>

              <div className="flex-1">
                <h3 className="font-bold text-gray-900 text-lg mb-2">
                  {restaurant.name}
                </h3>

                <div className="flex items-center gap-3 text-sm">
                  <div className="flex items-center gap-1 bg-green-600 text-white px-2 py-1 rounded">
                    <Star className="w-3 h-3 fill-current" />
                    <span className="font-semibold">{restaurant.rating}</span>
                  </div>

                  <span className="text-gray-700">{restaurant.deliveryTime} mins</span>
                  <span className="text-gray-700 font-semibold">{restaurant.price}</span>
                </div>

                {restaurant.discount && (
                  <div className="mt-2 inline-block bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-bold">
                    {restaurant.discount}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
