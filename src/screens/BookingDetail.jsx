import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { loadFromLocalStorage, completeBooking } from '../utils/localStorage';

const BookingDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [booking, setBooking] = useState(null);

  useEffect(() => {
    const bookings = loadFromLocalStorage('bookings', []);
    const found = bookings.find((b) => b.id === id);
    if (found) {
      setBooking(found);
    } else {
      navigate('/home');
    }
  }, [id, navigate]);

  const handleComplete = () => {
    if (booking) {
      completeBooking(booking.id);
      navigate('/review', { state: { bookingId: booking.id } });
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
          <h1 className="text-2xl font-bold text-primary">Booking Details</h1>
        </div>
      </div>
      
      <div className="max-w-2xl mx-auto px-4 py-6">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 mb-6">
          <div className="mb-4">
            <div className="inline-block bg-primary text-white px-6 py-2 rounded-lg text-lg font-bold mb-4">
              {booking.status === 'confirmed' ? 'Confirmed' : 'Completed'}
            </div>
          </div>
          
          <div className="space-y-4">
            <div>
              <span className="text-gray-600">Restaurant:</span>
              <p className="font-semibold text-black text-xl">{booking.restaurantName}</p>
            </div>
            <div>
              <span className="text-gray-600">Time:</span>
              <p className="font-semibold text-black text-xl">{booking.timing}</p>
            </div>
            <div>
              <span className="text-gray-600">Booking ID:</span>
              <p className="font-mono text-sm text-gray-700">{booking.id}</p>
            </div>
          </div>
        </div>
        
        {booking.status === 'confirmed' && (
          <button
            onClick={handleComplete}
            className="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-opacity-90 transition-colors"
          >
            Mark as Completed
          </button>
        )}
      </div>
    </div>
  );
};

export default BookingDetail;

