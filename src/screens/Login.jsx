import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { saveToLocalStorage, generateMockData } from '../utils/localStorage';

const Login = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (name.trim() && phone.trim()) {
      setIsLoading(true);
      setIsClicked(true);
      
      // Mini interaction delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      saveToLocalStorage('user_profile', { name, phone });
      generateMockData();
      
      // Small delay before navigation for better UX
      setTimeout(() => {
        navigate('/home');
      }, 200);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-gradient-to-br from-white via-orange-50 to-primary">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-primary mb-2">EazyDiner</h1>
          <p className="text-gray-600">Tier-2 Social Dining MVP</p>
        </div>
        
        <form onSubmit={handleSubmit} className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-8">
          <div className="mb-6">
            <label htmlFor="name" className="block text-sm font-medium text-black mb-2">
              Name
            </label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
              placeholder="Enter your name"
              required
            />
          </div>
          
          <div className="mb-6">
            <label htmlFor="phone" className="block text-sm font-medium text-black mb-2">
              Phone
            </label>
            <input
              type="tel"
              id="phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
              placeholder="Enter your phone number"
              required
            />
          </div>
          
          <button
            type="submit"
            disabled={isLoading}
            className={`w-full bg-primary text-white py-3 rounded-lg font-semibold transition-all duration-300 ${
              isClicked 
                ? 'scale-95 shadow-inner' 
                : 'hover:bg-opacity-90 hover:scale-105 hover:shadow-lg active:scale-95'
            } ${isLoading ? 'opacity-75 cursor-not-allowed' : ''}`}
          >
            {isLoading ? 'Loading...' : 'Continue'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;

