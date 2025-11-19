import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { loadFromLocalStorage } from '../utils/localStorage';

const Prime = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const primeStatus = loadFromLocalStorage('prime_status', false);
    if (!primeStatus) {
      navigate('/home');
    }
  }, [navigate]);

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
          <h1 className="text-2xl font-bold text-primary">Prime Benefits</h1>
        </div>
      </div>
      
      <div className="max-w-2xl mx-auto px-4 py-6">
        <div className="bg-gradient-to-br from-primary to-orange-600 rounded-2xl shadow-lg p-8 text-white text-center mb-6">
          <div className="text-4xl font-bold mb-2">✨</div>
          <h2 className="text-3xl font-bold mb-2">You have Prime benefits</h2>
          <p className="text-orange-100">Welcome to EazyDiner Prime!</p>
        </div>
        
        <div className="space-y-4">
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-start gap-4">
              <div className="text-2xl">🎯</div>
              <div>
                <h3 className="font-semibold text-black text-lg mb-1">
                  Priority Seating
                </h3>
                <p className="text-gray-600">
                  Get priority seating at busy Jaipur spots, even during peak hours.
                </p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-start gap-4">
              <div className="text-2xl">✅</div>
              <div>
                <h3 className="font-semibold text-black text-lg mb-1">
                  Guaranteed Confirmations
                </h3>
                <p className="text-gray-600">
                  Your bookings are always confirmed, no more waiting or uncertainty.
                </p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-start gap-4">
              <div className="text-2xl">🎁</div>
              <div>
                <h3 className="font-semibold text-black text-lg mb-1">
                  Special Prime-Only Deals
                </h3>
                <p className="text-gray-600">
                  Exclusive discounts and offers available only for Prime members.
                </p>
              </div>
            </div>
          </div>
        </div>
        
        <button
          onClick={() => navigate('/home')}
          className="w-full mt-6 bg-primary text-white py-3 rounded-lg font-semibold hover:bg-opacity-90 transition-colors"
        >
          Continue to Home
        </button>
      </div>
    </div>
  );
};

export default Prime;

