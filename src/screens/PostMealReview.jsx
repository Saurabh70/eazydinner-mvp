import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { saveReview, activatePrime, loadFromLocalStorage } from '../utils/localStorage';

const PostMealReview = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [review, setReview] = useState('');
  const [booking, setBooking] = useState(null);

  useEffect(() => {
    if (!location.state?.bookingId) {
      navigate('/home');
      return;
    }
    const bookings = loadFromLocalStorage('bookings', []);
    const found = bookings.find((b) => b.id === location.state.bookingId);
    if (found) {
      setBooking(found);
    }
  }, [location, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (review.trim() && booking) {
      saveReview(booking.id, review);
      activatePrime();
      navigate('/prime');
    }
  };

  if (!booking) {
    return <div className="min-h-screen bg-gray-50 flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center gap-4">
          <button
            onClick={() => navigate('/home')}
            className="text-primary font-semibold"
          >
            ← Back
          </button>
          <h1 className="text-2xl font-bold text-primary">Write a Review</h1>
        </div>
      </div>
      
      <div className="max-w-2xl mx-auto px-4 py-6">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 mb-6">
          <h2 className="text-xl font-semibold text-black mb-2">
            {booking.restaurantName}
          </h2>
          <p className="text-gray-600">How was your experience?</p>
        </div>
        
        <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <label className="block text-sm font-medium text-black mb-2">
            Write a 10-second review
          </label>
          <textarea
            value={review}
            onChange={(e) => setReview(e.target.value)}
            rows={6}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent mb-4"
            placeholder="Share your experience..."
            required
          />
          
          <button
            type="submit"
            className="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-opacity-90 transition-colors"
          >
            Save Review
          </button>
        </form>
      </div>
    </div>
  );
};

export default PostMealReview;

