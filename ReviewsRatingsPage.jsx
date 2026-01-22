import React, { useState } from 'react';
import { ArrowLeft, Star, ThumbsUp, Filter, TrendingUp } from 'lucide-react';

export default function ReviewsRatingsPage({ onBack, restaurant }) {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [sortBy, setSortBy] = useState('recent');

  // Sample restaurant data
  const restaurantData = restaurant || {
    name: 'Pizza Paradise',
    rating: 4.5,
    totalReviews: 1234
  };

  // Rating distribution
  const ratingDistribution = [
    { stars: 5, count: 678, percentage: 55 },
    { stars: 4, count: 321, percentage: 26 },
    { stars: 3, count: 148, percentage: 12 },
    { stars: 2, count: 62, percentage: 5 },
    { stars: 1, count: 25, percentage: 2 }
  ];

  // Sample reviews
  const allReviews = [
    {
      id: 1,
      user: 'Rajesh Kumar',
      avatar: '👨',
      rating: 5,
      date: '2 days ago',
      verified: true,
      comment: 'Outstanding! Best pizza I have ever had. The margherita was perfect - fresh basil, quality mozzarella, and the crust was crispy yet soft. Delivery was quick too!',
      helpful: 45,
      images: ['🍕', '🍕'],
      orderItems: ['Margherita Pizza', 'Garlic Bread']
    },
    {
      id: 2,
      user: 'Priya Sharma',
      avatar: '👩',
      rating: 4,
      date: '5 days ago',
      verified: true,
      comment: 'Great food quality and taste. The pizza was delicious but slightly delayed. Packaging was excellent and kept the food hot.',
      helpful: 28,
      images: [],
      orderItems: ['BBQ Chicken Pizza']
    },
    {
      id: 3,
      user: 'Amit Patel',
      avatar: '👨‍💼',
      rating: 5,
      date: '1 week ago',
      verified: true,
      comment: 'Absolutely loved it! The cheese burst crust is a must-try. Reasonable prices and generous portions. Will definitely order again!',
      helpful: 52,
      images: ['🍕'],
      orderItems: ['Cheese Burst Pizza', 'Coca Cola']
    },
    {
      id: 4,
      user: 'Sneha Reddy',
      avatar: '👩‍🦰',
      rating: 3,
      date: '2 weeks ago',
      verified: false,
      comment: 'Taste was okay but not exceptional. Expected better based on the ratings. The sauce was a bit bland.',
      helpful: 12,
      images: [],
      orderItems: ['Veggie Supreme']
    },
    {
      id: 5,
      user: 'Arjun Singh',
      avatar: '👨‍🎓',
      rating: 5,
      date: '2 weeks ago',
      verified: true,
      comment: 'Best value for money! The toppings are fresh and generous. Great for parties. Quick delivery and hot food.',
      helpful: 38,
      images: ['🍕', '🍕', '🥤'],
      orderItems: ['Large Pepperoni', 'Garlic Bread', 'Wings']
    },
    {
      id: 6,
      user: 'Kavita Gupta',
      avatar: '👩‍💻',
      rating: 4,
      date: '3 weeks ago',
      verified: true,
      comment: 'Loved the thin crust option. Pizza was crispy and flavorful. Only issue was that they forgot the extra cheese I ordered.',
      helpful: 19,
      images: [],
      orderItems: ['Thin Crust Margherita']
    }
  ];

  const filters = [
    { id: 'all', label: 'All', count: allReviews.length },
    { id: '5', label: '5 ⭐', count: allReviews.filter(r => r.rating === 5).length },
    { id: '4', label: '4 ⭐', count: allReviews.filter(r => r.rating === 4).length },
    { id: '3', label: '3 ⭐', count: allReviews.filter(r => r.rating === 3).length },
    { id: 'verified', label: 'Verified', count: allReviews.filter(r => r.verified).length },
    { id: 'photos', label: 'With Photos', count: allReviews.filter(r => r.images.length > 0).length }
  ];

  const filteredReviews = allReviews.filter(review => {
    if (selectedFilter === 'all') return true;
    if (selectedFilter === 'verified') return review.verified;
    if (selectedFilter === 'photos') return review.images.length > 0;
    return review.rating === parseInt(selectedFilter);
  });

  return (
    <div className="min-h-screen bg-gray-50 pb-6">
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
            <div>
              <h1 className="font-bold text-gray-900 text-lg">Reviews & Ratings</h1>
              <p className="text-sm text-gray-600">{restaurantData.name}</p>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="px-6 pb-3">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {filters.map(filter => (
              <button
                key={filter.id}
                onClick={() => setSelectedFilter(filter.id)}
                className={`flex-shrink-0 px-4 py-2 rounded-lg font-medium transition-all ${
                  selectedFilter === filter.id
                    ? 'bg-orange-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {filter.label} ({filter.count})
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Rating Summary */}
      <div className="bg-white px-6 py-6 mb-2">
        <div className="flex items-start gap-6 mb-6">
          {/* Overall Rating */}
          <div className="text-center">
            <div className="text-5xl font-bold text-gray-900 mb-2">
              {restaurantData.rating}
            </div>
            <div className="flex items-center justify-center gap-1 mb-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`w-5 h-5 ${
                    star <= Math.round(restaurantData.rating)
                      ? 'fill-yellow-400 text-yellow-400'
                      : 'fill-gray-200 text-gray-200'
                  }`}
                />
              ))}
            </div>
            <p className="text-sm text-gray-600">
              {restaurantData.totalReviews.toLocaleString()} reviews
            </p>
          </div>

          {/* Rating Distribution */}
          <div className="flex-1">
            {ratingDistribution.map((item) => (
              <div key={item.stars} className="flex items-center gap-3 mb-2">
                <div className="flex items-center gap-1 w-12">
                  <span className="text-sm font-medium text-gray-700">{item.stars}</span>
                  <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                </div>
                <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-yellow-400 to-orange-400"
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
                <span className="text-sm text-gray-600 w-12 text-right">
                  {item.count}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Sort Options */}
        <div className="flex items-center gap-2 pt-4 border-t border-gray-100">
          <Filter className="w-4 h-4 text-gray-500" />
          <span className="text-sm text-gray-600">Sort by:</span>
          <div className="flex gap-2">
            <button
              onClick={() => setSortBy('recent')}
              className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                sortBy === 'recent'
                  ? 'bg-orange-100 text-orange-700'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              Most Recent
            </button>
            <button
              onClick={() => setSortBy('helpful')}
              className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                sortBy === 'helpful'
                  ? 'bg-orange-100 text-orange-700'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              Most Helpful
            </button>
          </div>
        </div>
      </div>

      {/* Reviews List */}
      <div className="px-6 space-y-4">
        {filteredReviews.map((review) => (
          <div key={review.id} className="bg-white rounded-2xl p-5 shadow-sm">
            {/* Reviewer Info */}
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-start gap-3">
                <div className="text-4xl">{review.avatar}</div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-gray-900">{review.user}</h3>
                    {review.verified && (
                      <span className="bg-green-100 text-green-700 text-xs px-2 py-0.5 rounded font-medium flex items-center gap-1">
                        ✓ Verified
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`w-4 h-4 ${
                            star <= review.rating
                              ? 'fill-yellow-400 text-yellow-400'
                              : 'fill-gray-200 text-gray-200'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-gray-500">{review.date}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Review Text */}
            <p className="text-gray-700 mb-3 leading-relaxed">{review.comment}</p>

            {/* Order Items */}
            {review.orderItems.length > 0 && (
              <div className="mb-3 p-3 bg-gray-50 rounded-lg">
                <p className="text-xs text-gray-600 mb-1">Ordered:</p>
                <p className="text-sm text-gray-900 font-medium">
                  {review.orderItems.join(', ')}
                </p>
              </div>
            )}

            {/* Review Images */}
            {review.images.length > 0 && (
              <div className="flex gap-2 mb-3">
                {review.images.map((img, idx) => (
                  <div
                    key={idx}
                    className="w-20 h-20 bg-gradient-to-br from-orange-100 to-red-100 rounded-lg flex items-center justify-center text-4xl"
                  >
                    {img}
                  </div>
                ))}
              </div>
            )}

            {/* Helpful Button */}
            <div className="flex items-center justify-between pt-3 border-t border-gray-100">
              <button className="flex items-center gap-2 text-gray-600 hover:text-orange-600 transition-colors">
                <ThumbsUp className="w-4 h-4" />
                <span className="text-sm font-medium">Helpful ({review.helpful})</span>
              </button>
              <button className="text-sm text-gray-500 hover:text-gray-700 transition-colors">
                Report
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* No Reviews */}
      {filteredReviews.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 mb-2">No reviews found for this filter</p>
          <button
            onClick={() => setSelectedFilter('all')}
            className="text-orange-600 font-medium hover:text-orange-700"
          >
            View all reviews
          </button>
        </div>
      )}
    </div>
  );
}