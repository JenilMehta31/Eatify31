import React, { useState } from 'react';
import { ArrowLeft, Check, Plus } from 'lucide-react';

export default function AddonsCustomizationPage({ onBack, onConfirm, dish }) {
  const [selectedCustomizations, setSelectedCustomizations] = useState({});

  // Sample customization data
  const customizationGroups = [
    {
      id: 1,
      name: 'Choose Size',
      required: true,
      type: 'single',
      options: [
        { id: 'small', name: 'Small (6")', price: 0, description: 'Serves 1' },
        { id: 'medium', name: 'Medium (9")', price: 100, description: 'Serves 2', recommended: true },
        { id: 'large', name: 'Large (12")', price: 200, description: 'Serves 3-4' },
        { id: 'xlarge', name: 'Extra Large (15")', price: 300, description: 'Serves 5-6' }
      ]
    },
    {
      id: 2,
      name: 'Crust Type',
      required: true,
      type: 'single',
      options: [
        { id: 'thin', name: 'Thin Crust', price: 0, description: 'Classic & crispy' },
        { id: 'regular', name: 'Regular Crust', price: 0, description: 'Soft & fluffy', recommended: true },
        { id: 'thick', name: 'Thick Crust', price: 50, description: 'Extra doughy' },
        { id: 'cheeseburst', name: 'Cheese Burst', price: 120, description: 'Filled with cheese', popular: true }
      ]
    },
    {
      id: 3,
      name: 'Extra Cheese',
      required: false,
      type: 'single',
      options: [
        { id: 'no', name: 'No Extra Cheese', price: 0 },
        { id: 'single', name: 'Single Layer', price: 50, description: 'Extra mozzarella' },
        { id: 'double', name: 'Double Layer', price: 100, description: 'Super cheesy', popular: true }
      ]
    },
    {
      id: 4,
      name: 'Add Toppings',
      required: false,
      type: 'multiple',
      maxSelections: 5,
      options: [
        { id: 'mushroom', name: 'Mushrooms', price: 40, image: '🍄', isVeg: true },
        { id: 'olives', name: 'Black Olives', price: 40, image: '🫒', isVeg: true },
        { id: 'peppers', name: 'Bell Peppers', price: 30, image: '🫑', isVeg: true },
        { id: 'onions', name: 'Onions', price: 20, image: '🧅', isVeg: true },
        { id: 'tomato', name: 'Tomatoes', price: 20, image: '🍅', isVeg: true },
        { id: 'corn', name: 'Sweet Corn', price: 30, image: '🌽', isVeg: true },
        { id: 'jalapeno', name: 'Jalapeños', price: 35, image: '🌶️', isVeg: true },
        { id: 'chicken', name: 'Grilled Chicken', price: 80, image: '🍗', isVeg: false },
        { id: 'pepperoni', name: 'Pepperoni', price: 90, image: '🥓', isVeg: false }
      ]
    },
    {
      id: 5,
      name: 'Seasoning',
      required: false,
      type: 'multiple',
      maxSelections: 3,
      options: [
        { id: 'oregano', name: 'Oregano', price: 0 },
        { id: 'chiliflakes', name: 'Chili Flakes', price: 0 },
        { id: 'pepper', name: 'Black Pepper', price: 0 },
        { id: 'herbs', name: 'Italian Herbs', price: 10 }
      ]
    }
  ];

  const handleSelection = (groupId, optionId, isMultiple, maxSelections) => {
    if (isMultiple) {
      setSelectedCustomizations(prev => {
        const current = prev[groupId] || [];
        if (current.includes(optionId)) {
          return { ...prev, [groupId]: current.filter(id => id !== optionId) };
        } else {
          if (maxSelections && current.length >= maxSelections) {
            alert(`You can select maximum ${maxSelections} items`);
            return prev;
          }
          return { ...prev, [groupId]: [...current, optionId] };
        }
      });
    } else {
      setSelectedCustomizations(prev => ({
        ...prev,
        [groupId]: optionId
      }));
    }
  };

  const calculateTotal = () => {
    let total = dish?.price || 299;
    customizationGroups.forEach(group => {
      if (group.type === 'single') {
        const selected = selectedCustomizations[group.id];
        const option = group.options.find(opt => opt.id === selected);
        if (option) total += option.price;
      } else {
        const selected = selectedCustomizations[group.id] || [];
        selected.forEach(optId => {
          const option = group.options.find(opt => opt.id === optId);
          if (option) total += option.price;
        });
      }
    });
    return total;
  };

  const isValid = () => {
    return customizationGroups
      .filter(g => g.required)
      .every(g => selectedCustomizations[g.id]);
  };

  const getSelectionCount = (groupId) => {
    const selected = selectedCustomizations[groupId];
    if (Array.isArray(selected)) return selected.length;
    return selected ? 1 : 0;
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-32">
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
            <div>
              <h1 className="font-bold text-gray-900 text-lg">Customize Your Dish</h1>
              <p className="text-sm text-gray-600">{dish?.name || 'Margherita Pizza'}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Customization Groups */}
      <div className="px-6 py-6 space-y-6">
        {customizationGroups.map((group) => {
          const selectionCount = getSelectionCount(group.id);
          
          return (
            <div key={group.id} className="bg-white rounded-2xl p-5 shadow-sm">
              {/* Group Header */}
              <div className="mb-4">
                <div className="flex items-center justify-between mb-1">
                  <h2 className="font-bold text-gray-900 text-lg">
                    {group.name}
                    {group.required && <span className="text-red-500 ml-1">*</span>}
                  </h2>
                  {group.type === 'multiple' && selectionCount > 0 && (
                    <span className="text-sm text-orange-600 font-medium">
                      {selectionCount}/{group.maxSelections || '∞'} selected
                    </span>
                  )}
                </div>
                <p className="text-sm text-gray-500">
                  {group.type === 'single' ? 'Select one' : `Select up to ${group.maxSelections || 'multiple'}`}
                </p>
              </div>

              {/* Options */}
              <div className="space-y-3">
                {group.options.map((option) => {
                  const isSelected = group.type === 'single'
                    ? selectedCustomizations[group.id] === option.id
                    : (selectedCustomizations[group.id] || []).includes(option.id);

                  return (
                    <button
                      key={option.id}
                      onClick={() => handleSelection(group.id, option.id, group.type === 'multiple', group.maxSelections)}
                      className={`w-full flex items-center justify-between p-4 rounded-xl border-2 transition-all ${
                        isSelected
                          ? 'border-orange-500 bg-orange-50'
                          : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                      }`}
                    >
                      <div className="flex items-center gap-3 flex-1">
                        {/* Selection Indicator */}
                        <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                          isSelected ? 'border-orange-500 bg-orange-500' : 'border-gray-300'
                        }`}>
                          {isSelected && <Check className="w-4 h-4 text-white" />}
                        </div>

                        {/* Option Image (if available) */}
                        {option.image && (
                          <div className="text-2xl">{option.image}</div>
                        )}

                        {/* Option Details */}
                        <div className="text-left flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className={`font-semibold ${isSelected ? 'text-orange-700' : 'text-gray-900'}`}>
                              {option.name}
                            </span>
                            {option.recommended && (
                              <span className="bg-blue-100 text-blue-700 text-xs px-2 py-0.5 rounded font-semibold">
                                Recommended
                              </span>
                            )}
                            {option.popular && (
                              <span className="bg-green-100 text-green-700 text-xs px-2 py-0.5 rounded font-semibold">
                                Popular
                              </span>
                            )}
                            {option.isVeg === false && (
                              <div className="w-4 h-4 border border-red-600 rounded flex items-center justify-center">
                                <div className="w-2 h-2 bg-red-600 rounded-full"></div>
                              </div>
                            )}
                          </div>
                          {option.description && (
                            <p className="text-sm text-gray-600">{option.description}</p>
                          )}
                        </div>
                      </div>

                      {/* Price */}
                      <div className="flex items-center gap-2 flex-shrink-0 ml-3">
                        {option.price > 0 ? (
                          <span className={`font-semibold ${isSelected ? 'text-orange-700' : 'text-gray-700'}`}>
                            +₹{option.price}
                          </span>
                        ) : (
                          <span className="text-sm text-green-600 font-medium">Free</span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}

        {/* Special Instructions */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h2 className="font-bold text-gray-900 text-lg mb-3">
            Special Instructions
          </h2>
          <textarea
            placeholder="Any specific requests? (e.g., extra spicy, well done, etc.)"
            className="w-full p-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-orange-500 transition-colors resize-none"
            rows="4"
          />
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-4 shadow-lg">
        <div className="flex items-center justify-between gap-4 mb-3">
          <div>
            <p className="text-sm text-gray-600">Total Amount</p>
            <p className="text-2xl font-bold text-gray-900">₹{calculateTotal()}</p>
          </div>
          <button
            onClick={() => onConfirm && onConfirm(selectedCustomizations)}
            disabled={!isValid()}
            className={`px-8 py-4 rounded-xl font-semibold shadow-lg transition-all flex items-center gap-2 ${
              isValid()
                ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white hover:shadow-xl transform hover:scale-105'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            <Plus className="w-5 h-5" />
            Confirm Customization
          </button>
        </div>
        {!isValid() && (
          <p className="text-sm text-red-600 text-center">
            Please select all required options
          </p>
        )}
      </div>
    </div>
  );
}