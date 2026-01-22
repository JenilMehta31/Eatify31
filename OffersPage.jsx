import React from "react";
import { ChevronLeft } from "lucide-react";

export default function OffersPage({ onBack }) {
  const offers = [
    {
      id: 1,
      title: "50% OFF",
      subtitle: "Up to ₹100",
      code: "FIRST50",
      description: "On your first order above ₹199",
      color: "from-purple-500 to-pink-500",
      icon: "🎉",
    },
    {
      id: 2,
      title: "FREE DELIVERY",
      subtitle: "No delivery fee",
      code: "FREEDEL",
      description: "On orders above ₹299",
      color: "from-blue-500 to-cyan-500",
      icon: "🚚",
    },
    {
      id: 3,
      title: "40% OFF",
      subtitle: "Up to ₹80",
      code: "PARTY40",
      description: "On orders above ₹399",
      color: "from-orange-500 to-red-500",
      icon: "🎊",
    },
    {
      id: 4,
      title: "BUY 1 GET 1",
      subtitle: "On selected items",
      code: "BOGO",
      description: "Valid on pizzas and burgers",
      color: "from-green-500 to-teal-500",
      icon: "🍕",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">
        <div className="px-6 py-6">
          <div className="flex items-center gap-3">
            <button onClick={onBack} className="p-2 hover:bg-white/20 rounded-lg">
              <ChevronLeft className="w-6 h-6" />
            </button>
            <div>
              <h1 className="text-2xl font-bold">Offers & Coupons</h1>
              <p className="text-sm opacity-90">Save more on every order</p>
            </div>
          </div>
        </div>
      </div>

      <div className="px-6 py-6 space-y-4">
        {offers.map((offer) => (
          <div
            key={offer.id}
            className={`bg-gradient-to-r ${offer.color} rounded-2xl p-6 text-white shadow-lg`}
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="text-5xl mb-2">{offer.icon}</div>
                <h3 className="text-2xl font-bold mb-1">{offer.title}</h3>
                <p className="text-lg opacity-90">{offer.subtitle}</p>
              </div>

              <div className="bg-white/20 backdrop-blur px-4 py-2 rounded-lg">
                <p className="text-xs opacity-75">CODE</p>
                <p className="text-lg font-bold">{offer.code}</p>
              </div>
            </div>

            <p className="text-sm opacity-90 mb-4">{offer.description}</p>

            <button className="bg-white text-gray-900 px-6 py-2 rounded-lg font-semibold hover:bg-gray-100 w-full">
              Apply Code
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
