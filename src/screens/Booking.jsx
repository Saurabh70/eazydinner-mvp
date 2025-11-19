import { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { createBooking } from '../utils/localStorage';

const Booking = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [booking, setBooking] = useState(null);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [tableSetup, setTableSetup] = useState('');

  useEffect(() => {
    if (!location.state?.restaurant) {
      navigate('/home');
      return;
    }
  }, [location, navigate]);

  const handleConfirm = () => {
    if (date.trim() && time.trim() && tableSetup.trim()) {
      const restaurant = location.state.restaurant;
      const timing = `${date} at ${time} - ${tableSetup}`;
      const newBooking = createBooking(restaurant.id, restaurant.name, timing);
      setBooking(newBooking);
    }
  };

  const handleShare = () => {
    if (booking) {
      const shareText = `EazyDiner Booking\nRestaurant: ${booking.restaurantName}\nTime: ${booking.timing}\nStatus: Confirmed`;
      navigator.clipboard.writeText(shareText);
      alert('Booking details copied to clipboard!');
    }
  };

  if (booking) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
            <div className="mb-6">
              <div className="inline-block bg-primary text-white px-8 py-4 rounded-xl text-2xl font-bold mb-4">
                Your booking is guaranteed
              </div>
            </div>
            
            <div className="space-y-4 mb-6 text-left">
              <div>
                <span className="text-gray-600">Restaurant:</span>
                <p className="font-semibold text-black text-lg">{booking.restaurantName}</p>
              </div>
              <div>
                <span className="text-gray-600">Time:</span>
                <p className="font-semibold text-black text-lg">{booking.timing}</p>
              </div>
            </div>
            
            <div className="space-y-3">
              <button
                onClick={handleShare}
                className="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-opacity-90 transition-colors"
              >
                Share
              </button>
              <button
                onClick={() => navigate(`/booking/${booking.id}`)}
                className="w-full bg-white border-2 border-primary text-primary py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
              >
                View Details
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center gap-4">
          <button
            onClick={() => {
              if (location.state?.returnPath === '/person-stories' && location.state?.returnState) {
                navigate(location.state.returnPath, { state: location.state.returnState });
              } else {
                navigate(location.state?.returnPath || '/home');
              }
            }}
            className="text-primary font-semibold"
          >
            ← Back
          </button>
          <h1 className="text-2xl font-bold text-primary">Confirm Booking</h1>
        </div>
      </div>
      
      <div className="max-w-2xl mx-auto px-4 py-6">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 mb-6">
          <h2 className="text-xl font-semibold text-black mb-4">
            {location.state?.restaurant?.name}
          </h2>
          <div className="space-y-2 text-gray-600">
            <p>Price Range: {location.state?.restaurant?.priceRange}</p>
            <p>Parking: {location.state?.restaurant?.parking}</p>
            <p>Seating: {location.state?.restaurant?.seatingType}</p>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 space-y-4">
          <div>
            <label className="block text-sm font-medium text-black mb-2">
              Select Date
            </label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              min={new Date().toISOString().split('T')[0]}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-black mb-2">
              Select Time
            </label>
            <input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-black mb-2">
              Table Setup
            </label>
            <select
              value={tableSetup}
              onChange={(e) => setTableSetup(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              required
            >
              <option value="">Select table setup</option>
              <option value="Indoor - Window Seat">Indoor - Window Seat</option>
              <option value="Indoor - Center Table">Indoor - Center Table</option>
              <option value="Outdoor - Garden View">Outdoor - Garden View</option>
              <option value="Outdoor - Patio">Outdoor - Patio</option>
              <option value="Private Booth">Private Booth</option>
              <option value="Family Section">Family Section</option>
            </select>
          </div>
          
          <button
            onClick={handleConfirm}
            className="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-opacity-90 transition-colors"
          >
            Confirm Booking
          </button>
        </div>
      </div>
    </div>
  );
};

export default Booking;

