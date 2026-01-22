import React, { useState } from 'react';
import { ArrowLeft, Search, ShoppingBag, Plus, Minus, Star, ChevronDown, ChevronUp } from 'lucide-react';

export default function RestaurantMenuPage({ onBack, onViewCart }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('Recommended');
  const [cart, setCart] = useState({});
  const [expandedCategories, setExpandedCategories] = useState(new Set(['Recommended']));

  // Sample menu data - will come from API
  const restaurant = {
    name: "Pizza Paradise",
    image: "🍕"
  };

  const menuCategories = [
    {
      name: 'Recommended',
      items: [
        { id: 1, name: 'Margherita Pizza', description: 'Classic cheese pizza with tomato sauce and basil', price: 299, rating: 4.5, reviews: 120, image: '🍕', isVeg: true, isBestseller: true },
        { id: 2, name: 'Pepperoni Pizza', description: 'Loaded with pepperoni and extra cheese', price: 399, rating: 4.7, reviews: 95, image: '🍕', isVeg: false, isBestseller: true },
      ]
    },
    {
      name: 'Pizzas',
      items: [
        { id: 3, name: 'Veggie Supreme', description: 'Mushrooms, onions, peppers, olives', price: 349, rating: 4.4, reviews: 78, image: '🍕', isVeg: true },
        { id: 4, name: 'BBQ Chicken Pizza', description: 'Grilled chicken with BBQ sauce', price: 429, rating: 4.6, reviews: 112, image: '🍕', isVeg: false },
        { id: 5, name: 'Hawaiian Pizza', description: 'Ham and pineapple combination', price: 379, rating: 4.2, reviews: 64, image: '🍕', isVeg: false },
      ]
    },
    {
      name: 'Sides',
      items: [
        { id: 6, name: 'Garlic Bread', description: 'Crispy bread with garlic butter', price: 99, rating: 4.3, reviews: 89, image: '🥖', isVeg: true },
        { id: 7, name: 'Chicken Wings', description: '6 pieces with spicy sauce', price: 199, rating: 4.5, reviews: 45, image: '🍗', isVeg: false },
        { id: 8, name: 'French Fries', description: 'Crispy golden fries', price: 89, rating: 4.1, reviews: 56, image: '🍟', isVeg: true },
      ]
    },
    {
      name: 'Beverages',
      items: [
        { id: 9, name: 'Coca Cola', description: '500ml bottle', price: 40, rating: 4.0, reviews: 234, image: '🥤', isVeg: true },
        { id: 10, name: 'Fresh Lime Soda', description: 'Refreshing lime drink', price: 60, rating: 4.4, reviews: 67, image: '🍋', isVeg: true },
      ]
    },
    {
      name: 'Desserts',
      items: [
        { id: 11, name: 'Chocolate Brownie', description: 'Warm brownie with ice cream', price: 149, rating: 4.8, reviews: 156, image: '🍫', isVeg: true },
        { id: 12, name: 'Vanilla Ice Cream', description: 'Creamy vanilla scoop', price: 79, rating: 4.3, reviews: 78, image: '🍦', isVeg: true },
      ]
    }
  ];

  const addToCart = (item) => {
    setCart(prev => ({
      ...prev,
      [item.id]: (prev[item.id] || 0) + 1
    }));
  };

  const removeFromCart = (item) => {
    setCart(prev => {
      const newCart = { ...prev };
      if (newCart[item.id] > 1) {
        newCart[item.id]--;
      } else {
        delete newCart[item.id];
      }
      return newCart;
    });
  };

  const toggleCategory = (categoryName) => {
    const newExpanded = new Set(expandedCategories);
    if (newExpanded.has(categoryName)) {
      newExpanded.delete(categoryName);
    } else {
      newExpanded.add(categoryName);
    }
    setExpandedCategories(newExpanded);
  };

  const getTotalItems = () => {
    return Object.values(cart).reduce((sum, count) => sum + count, 0);
  };

  const getTotalPrice = () => {
    let total = 0;
    menuCategories.forEach(category => {
      category.items.forEach(item => {
        if (cart[item.id]) {
          total += item.price * cart[item.id];
        }
      });
    });
    return total;
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-32">
      {/* Header */}
      <div className="bg-white sticky top-0 z-50 shadow-sm">
        <div className="px-6 py-4">
          <div className="flex items-center gap-4 mb-4">
            <button
              onClick={() => onBack && onBack()}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-6 h-6 text-gray-800" />
            </button>
            <div className="flex items-center gap-3">
              <div className="text-4xl">{restaurant.image}</div>
              <div>
                <h1 className="font-bold text-gray-900 text-lg">{restaurant.name}</h1>
                <p className="text-sm text-gray-600">Menu</p>
              </div>
            </div>
          </div>

          {/* Search */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for dishes..."
              className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-orange-500 transition-colors"
            />
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex gap-2 overflow-x-auto px-6 pb-3 scrollbar-hide">
          {menuCategories.map((category) => (
            <button
              key={category.name}
              onClick={() => setActiveCategory(category.name)}
              className={`flex-shrink-0 px-4 py-2 rounded-lg font-medium transition-all ${
                activeCategory === category.name
                  ? 'bg-orange-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>

      {/* Menu Items */}
      <div className="px-6 py-6">
        {menuCategories.map((category) => (
          <div key={category.name} className="mb-6">
            {/* Category Header */}
            <button
              onClick={() => toggleCategory(category.name)}
              className="flex items-center justify-between w-full mb-4"
            >
              <h2 className="text-xl font-bold text-gray-900">
                {category.name} ({category.items.length})
              </h2>
              {expandedCategories.has(category.name) ? (
                <ChevronUp className="w-5 h-5 text-gray-600" />
              ) : (
                <ChevronDown className="w-5 h-5 text-gray-600" />
              )}
            </button>

            {/* Items */}
            {expandedCategories.has(category.name) && (
              <div className="space-y-4">
                {category.items.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="flex gap-4">
                      {/* Item Info */}
                      <div className="flex-1">
                        <div className="flex items-start gap-2 mb-1">
                          {item.isVeg ? (
                            <div className="w-5 h-5 border-2 border-green-600 rounded flex items-center justify-center flex-shrink-0 mt-1">
                              <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                            </div>
                          ) : (
                            <div className="w-5 h-5 border-2 border-red-600 rounded flex items-center justify-center flex-shrink-0 mt-1">
                              <div className="w-2 h-2 bg-red-600 rounded-full"></div>
                            </div>
                          )}
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className="font-semibold text-gray-900">{item.name}</h3>
                              {item.isBestseller && (
                                <span className="bg-orange-100 text-orange-700 text-xs px-2 py-0.5 rounded font-semibold">
                                  ⭐ Bestseller
                                </span>
                              )}
                            </div>
                            <p className="text-sm text-gray-600 mb-2">{item.description}</p>
                            <div className="flex items-center gap-3">
                              <span className="font-bold text-gray-900">₹{item.price}</span>
                              <div className="flex items-center gap-1 text-xs text-gray-600">
                                <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                                <span>{item.rating}</span>
                                <span>({item.reviews})</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Item Image & Add Button */}
                      <div className="flex-shrink-0 relative">
                        <div className="w-28 h-28 bg-gradient-to-br from-orange-100 to-red-100 rounded-xl flex items-center justify-center text-5xl">
                          {item.image}
                        </div>
                        {cart[item.id] ? (
                          <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 flex items-center gap-2 bg-white border-2 border-orange-500 rounded-lg shadow-lg">
                            <button
                              onClick={() => removeFromCart(item)}
                              className="p-2 text-orange-600 hover:bg-orange-50 rounded-l-lg transition-colors"
                            >
                              <Minus className="w-4 h-4" />
                            </button>
                            <span className="font-bold text-orange-600 min-w-[24px] text-center">
                              {cart[item.id]}
                            </span>
                            <button
                              onClick={() => addToCart(item)}
                              className="p-2 text-orange-600 hover:bg-orange-50 rounded-r-lg transition-colors"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => addToCart(item)}
                            className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-white border-2 border-orange-500 text-orange-600 px-6 py-2 rounded-lg font-semibold hover:bg-orange-50 transition-colors shadow-lg"
                          >
                            ADD
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Cart Summary - Fixed Bottom */}
      {getTotalItems() > 0 && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-4 shadow-lg">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-sm text-gray-600">{getTotalItems()} items added</p>
              <p className="text-lg font-bold text-gray-900">₹{getTotalPrice()}</p>
            </div>
            <button
              onClick={() => onViewCart && onViewCart()}
              className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-8 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all flex items-center gap-2"
            >
              <ShoppingBag className="w-5 h-5" />
              View Cart
            </button>
          </div>
        </div>
      )}
    </div>
  );
}