import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loadFromLocalStorage, saveToLocalStorage } from '../utils/localStorage';

const MyBookings = () => {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const bookingsData = loadFromLocalStorage('bookings', []);
    // Filter out cancelled bookings or show all
    setBookings(bookingsData.filter(b => b.status !== 'cancelled'));
  }, []);

  const handleCancel = (bookingId) => {
    if (window.confirm('Are you sure you want to cancel this booking?')) {
      const allBookings = loadFromLocalStorage('bookings', []);
      const updatedBookings = allBookings.map((booking) =>
        booking.id === bookingId ? { ...booking, status: 'cancelled' } : booking
      );
      saveToLocalStorage('bookings', updatedBookings);
      setBookings(updatedBookings.filter(b => b.status !== 'cancelled'));
    }
  };

  const handlePayBill = (bookingId) => {
    const allBookings = loadFromLocalStorage('bookings', []);
    const updatedBookings = allBookings.map((booking) =>
      booking.id === bookingId ? { ...booking, status: 'paid' } : booking
    );
    saveToLocalStorage('bookings', updatedBookings);
    setBookings(updatedBookings.filter(b => b.status !== 'cancelled'));
    alert('Bill payment successful!');
  };

  const getStatusBadge = (status) => {
    const badges = {
      confirmed: { text: 'Confirmed', color: 'bg-green-100 text-green-700' },
      completed: { text: 'Completed', color: 'bg-blue-100 text-blue-700' },
      paid: { text: 'Paid', color: 'bg-purple-100 text-purple-700' },
      cancelled: { text: 'Cancelled', color: 'bg-red-100 text-red-700' },
    };
    const badge = badges[status] || badges.confirmed;
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${badge.color}`}>
        {badge.text}
      </span>
    );
  };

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
          <h1 className="text-2xl font-bold text-primary">My Bookings</h1>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-6">
        {bookings.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-gray-500 mb-4">No active bookings</div>
            <button
              onClick={() => navigate('/need-input')}
              className="bg-primary text-white px-6 py-2 rounded-lg font-semibold hover:bg-opacity-90 transition-colors"
            >
              Book a Table
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {bookings.map((booking) => (
              <div
                key={booking.id}
                className="bg-white rounded-xl shadow-sm p-6 border border-gray-100"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-black mb-2">{booking.restaurantName}</h3>
                    <div className="space-y-1 text-sm text-gray-600">
                      <p>{booking.timing}</p>
                      <p className="text-xs text-gray-500">Booking ID: {booking.id}</p>
                    </div>
                  </div>
                  {getStatusBadge(booking.status)}
                </div>

                <div className="flex gap-3 mt-4">
                  {booking.status !== 'cancelled' && booking.status !== 'paid' && (
                    <>
                      <button
                        onClick={() => handleCancel(booking.id)}
                        className="flex-1 bg-red-50 border-2 border-red-500 text-red-600 py-2.5 rounded-lg font-semibold hover:bg-red-100 transition-colors"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={() => handlePayBill(booking.id)}
                        className="flex-1 bg-primary text-white py-2.5 rounded-lg font-semibold hover:bg-opacity-90 transition-colors"
                      >
                        Pay Bill
                      </button>
                    </>
                  )}
                  {booking.status === 'paid' && (
                    <button
                      onClick={() => navigate('/review', { state: { bookingId: booking.id } })}
                      className="w-full bg-primary text-white py-2.5 rounded-lg font-semibold hover:bg-opacity-90 transition-colors"
                    >
                      Write Review
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyBookings;

