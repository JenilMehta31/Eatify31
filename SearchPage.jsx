import React, { useState } from "react";
import { Search, Star, Clock, ChevronLeft, X } from "lucide-react";

export default function SearchPage({ onBack }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("restaurants");
  const [recentSearches] = useState(["Pizza", "Burger", "Biryani", "Chinese"]);

  const popularSearches = [
    "Pizza",
    "Burger",
    "Biryani",
    "North Indian",
    "Chinese",
    "Ice Cream",
    "Cake",
    "Rolls",
  ];

  const searchResults =
    searchQuery.length > 2
      ? [
          {
            id: 1,
            name: "Pizza Paradise",
            type: "restaurant",
            cuisine: "Italian, Pizza",
            rating: 4.5,
          },
          {
            id: 2,
            name: "Margherita Pizza",
            type: "dish",
            restaurant: "Pizza Paradise",
            price: "₹249",
            rating: 4.6,
          },
        ]
      : [];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white sticky top-0 z-50 shadow-sm">
        <div className="px-6 py-4">
          <div className="flex items-center gap-3 mb-4">
            <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-lg">
              <ChevronLeft className="w-6 h-6 text-gray-700" />
            </button>

            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search restaurants, dishes..."
                className="w-full pl-12 pr-12 py-3 rounded-xl border-2 border-gray-200 focus:border-orange-500 outline-none"
                autoFocus
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>
          </div>

          <div className="flex gap-4 border-b">
            {["restaurants", "dishes"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-3 px-2 font-semibold capitalize ${
                  activeTab === tab
                    ? "text-orange-600 border-b-2 border-orange-600"
                    : "text-gray-500"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="px-6 py-6">
        {!searchQuery ? (
          <>
            {recentSearches.length > 0 && (
              <div className="mb-6">
                <h3 className="text-lg font-bold text-gray-900 mb-3">
                  Recent Searches
                </h3>
                <div className="flex flex-wrap gap-2">
                  {recentSearches.map((term, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSearchQuery(term)}
                      className="px-4 py-2 bg-white border border-gray-200 rounded-full text-gray-700 hover:border-orange-500 transition-colors flex items-center gap-2"
                    >
                      <Clock className="w-4 h-4" />
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">
                Popular Searches
              </h3>
              <div className="flex flex-wrap gap-2">
                {popularSearches.map((term, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSearchQuery(term)}
                    className="px-4 py-2 bg-orange-50 text-orange-600 rounded-full hover:bg-orange-100 font-medium"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          </>
        ) : (
          <div>
            <p className="text-gray-500 mb-4">
              {searchResults.length} results for "{searchQuery}"
            </p>

            <div className="space-y-3">
              {searchResults.map((result) => (
                <div
                  key={result.id}
                  className="bg-white p-4 rounded-xl shadow-sm hover:shadow-md cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-gray-900">{result.name}</h4>
                      <p className="text-sm text-gray-500">
                        {result.type === "restaurant"
                          ? result.cuisine
                          : result.restaurant}
                      </p>
                      {result.type === "dish" && (
                        <p className="text-sm font-semibold text-orange-600 mt-1">
                          {result.price}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center gap-1 bg-green-600 text-white px-2 py-1 rounded">
                      <Star className="w-3 h-3 fill-current" />
                      <span className="font-semibold text-sm">
                        {result.rating}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
