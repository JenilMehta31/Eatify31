import React, { useState } from 'react';
import { ArrowLeft, Star, Plus, Minus, Heart, Share2, ChevronRight } from 'lucide-react';

export default function DishDetailsPage({ onBack, onAddToCart }) {
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);
  const [selectedCustomizations, setSelectedCustomizations] = useState({});

  // Sample dish data - will come from API/props
  const dish = {
    id: 1,
    name: 'Margherita Pizza',
    image: '🍕',
    description: 'Classic Italian pizza with fresh mozzarella cheese, ripe tomatoes, and aromatic basil leaves on a crispy thin crust.',
    price: 299,
    rating: 4.5,
    reviews: 120,
    isVeg: true,
    restaurant: 'Pizza Paradise',
    prepTime: '25-30',
    calories: '450 kcal',
    ingredients: ['Mozzarella Cheese', 'Tomato Sauce', 'Fresh Basil', 'Olive Oil', 'Pizza Dough'],
    allergens: ['Dairy', 'Gluten']
  };

  const customizations = [
    {
      name: 'Size',
      required: true,
      type: 'single',
      options: [
        { id: 'regular', name: 'Regular', price: 0 },
        { id: 'medium', name: 'Medium', price: 100 },
        { id: 'large', name: 'Large', price: 200 }
      ]
    },
    {
      name: 'Crust',
      required: false,
      type: 'single',
      options: [
        { id: 'thin', name: 'Thin Crust', price: 0 },
        { id: 'thick', name: 'Thick Crust', price: 50 },
        { id: 'cheese', name: 'Cheese Burst', price: 100 }
      ]
    },
    {
      name: 'Extra Toppings',
      required: false,
      type: 'multiple',
      options: [
        { id: 'cheese', name: 'Extra Cheese', price: 50 },
        { id: 'mushroom', name: 'Mushrooms', price: 40 },
        { id: 'olives', name: 'Black Olives', price: 40 },
        { id: 'peppers', name: 'Bell Peppers', price: 30 }
      ]
    }
  ];

  const reviews = [
    {
      id: 1,
      user: 'Rajesh Kumar',
      rating: 5,
      date: '2 days ago',
      comment: 'Best margherita pizza I have ever had! Fresh ingredients and perfect taste.',
      helpful: 24
    },
    {
      id: 2,
      user: 'Priya Sharma',
      rating: 4,
      date: '1 week ago',
      comment: 'Good quality pizza. Cheese was very fresh. Could be a bit more crispy.',
      helpful: 12
    }
  ];

  const handleCustomization = (categoryName, optionId, isMultiple) => {
    if (isMultiple) {
      setSelectedCustomizations(prev => {
        const current = prev[categoryName] || [];
        if (current.includes(optionId)) {
          return { ...prev, [categoryName]: current.filter(id => id !== optionId) };
        } else {
          return { ...prev, [categoryName]: [...current, optionId] };
        }
      });
    } else {
      setSelectedCustomizations(prev => ({
        ...prev,
        [categoryName]: optionId
      }));
    }
  };

  const calculateTotal = () => {
    let total = dish.price;
    customizations.forEach(category => {
      if (category.type === 'single') {
        const selected = selectedCustomizations[category.name];
        const option = category.options.find(opt => opt.id === selected);
        if (option) total += option.price;
      } else {
        const selected = selectedCustomizations[category.name] || [];
        selected.forEach(optId => {
          const option = category.options.find(opt => opt.id === optId);
          if (option) total += option.price;
        });
      }
    });
    return total * quantity;
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-32">
      {/* Header with Image */}
      <div className="relative h-80 bg-gradient-to-br from-orange-200 to-red-200">
        <button
          onClick={() => onBack && onBack()}
          className="absolute top-6 left-6 z-10 bg-white p-2 rounded-full shadow-lg"
        >
          <ArrowLeft className="w-6 h-6 text-gray-800" />
        </button>

        <div className="absolute top-6 right-6 z-10 flex gap-2">
          <button className="bg-white p-2 rounded-full shadow-lg">
            <Share2 className="w-6 h-6 text-gray-800" />
          </button>
          <button
            onClick={() => setIsFavorite(!isFavorite)}
            className="bg-white p-2 rounded-full shadow-lg"
          >
            <Heart
              className={`w-6 h-6 ${
                isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-800'
              }`}
            />
          </button>
        </div>

        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-9xl animate-pulse">{dish.image}</div>
        </div>
      </div>

      {/* Dish Info */}
      <div className="bg-white px-6 py-5 shadow-sm">
        <div className="flex items-start justify-between mb-2">
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-gray-900 mb-1">{dish.name}</h1>
            <p className="text-sm text-gray-600 mb-2">{dish.restaurant}</p>
          </div>
          {dish.isVeg && (
            <div className="w-6 h-6 border-2 border-green-600 rounded flex items-center justify-center">
              <div className="w-3 h-3 bg-green-600 rounded-full"></div>
            </div>
          )}
        </div>

        <div className="flex items-center gap-4 mb-3">
          <div className="flex items-center gap-2 bg-green-600 text-white px-3 py-1 rounded">
            <Star className="w-4 h-4 fill-current" />
            <span className="font-semibold">{dish.rating}</span>
            <span className="text-sm">({dish.reviews})</span>
          </div>
          <span className="text-sm text-gray-600">⏱️ {dish.prepTime} mins</span>
          <span className="text-sm text-gray-600">🔥 {dish.calories}</span>
        </div>

        <p className="text-gray-700 mb-4">{dish.description}</p>

        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-gray-900">₹{dish.price}</span>
        </div>
      </div>

      {/* Customizations */}
      <div className="bg-white mt-2 px-6 py-5">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Customize your dish</h2>
        {customizations.map((category) => (
          <div key={category.name} className="mb-6 last:mb-0">
            <h3 className="font-semibold text-gray-900 mb-3">
              {category.name}
              {category.required && <span className="text-red-500 ml-1">*</span>}
            </h3>
            <div className="space-y-2">
              {category.options.map((option) => {
                const isSelected = category.type === 'single'
                  ? selectedCustomizations[category.name] === option.id
                  : (selectedCustomizations[category.name] || []).includes(option.id);

                return (
                  <button
                    key={option.id}
                    onClick={() => handleCustomization(category.name, option.id, category.type === 'multiple')}
                    className={`w-full flex items-center justify-between p-3 rounded-lg border-2 transition-all ${
                      isSelected
                        ? 'border-orange-500 bg-orange-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                        isSelected ? 'border-orange-500' : 'border-gray-300'
                      }`}>
                        {isSelected && (
                          <div className="w-3 h-3 rounded-full bg-orange-500"></div>
                        )}
                      </div>
                      <span className="font-medium text-gray-900">{option.name}</span>
                    </div>
                    {option.price > 0 && (
                      <span className="text-sm text-gray-600">+₹{option.price}</span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Ingredients */}
      <div className="bg-white mt-2 px-6 py-5">
        <h2 className="text-lg font-bold text-gray-900 mb-3">Ingredients</h2>
        <div className="flex flex-wrap gap-2">
          {dish.ingredients.map((ingredient, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
            >
              {ingredient}
            </span>
          ))}
        </div>
        {dish.allergens.length > 0 && (
          <div className="mt-3">
            <p className="text-sm text-gray-600 mb-2">⚠️ Contains allergens:</p>
            <div className="flex flex-wrap gap-2">
              {dish.allergens.map((allergen, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-red-50 text-red-700 rounded-full text-sm font-medium"
                >
                  {allergen}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Reviews */}
      <div className="bg-white mt-2 px-6 py-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-gray-900">Reviews ({dish.reviews})</h2>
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
        <div className="flex items-center justify-between gap-4">
          {/* Quantity Selector */}
          <div className="flex items-center gap-3 bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="p-2 hover:bg-white rounded-lg transition-colors"
            >
              <Minus className="w-5 h-5 text-gray-700" />
            </button>
            <span className="font-bold text-gray-900 min-w-[32px] text-center">
              {quantity}
            </span>
            <button
              onClick={() => setQuantity(quantity + 1)}
              className="p-2 hover:bg-white rounded-lg transition-colors"
            >
              <Plus className="w-5 h-5 text-gray-700" />
            </button>
          </div>

          {/* Add to Cart Button */}
          <button
            onClick={() => onAddToCart && onAddToCart({ dish, quantity, customizations: selectedCustomizations })}
            className="flex-1 bg-gradient-to-r from-orange-500 to-red-500 text-white py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all flex items-center justify-center gap-2"
          >
            Add to Cart • ₹{calculateTotal()}
          </button>
        </div>
      </div>
    </div>
  );
}