import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const NeedInput = () => {
  const [input, setInput] = useState('');
  const navigate = useNavigate();

  const placeholderExamples = [
    'Family dinner for 8',
    'Parking chahiye',
    'Birthday dinner',
    'Romantic dinner for 2',
    'Business lunch meeting',
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) {
      navigate('/recommendations', { state: { query: input } });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <div className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center gap-4">
          <button
            onClick={() => navigate('/home')}
            className="text-primary font-semibold"
          >
            ← Back
          </button>
          <h1 className="text-2xl font-bold text-primary">What do you need?</h1>
        </div>
      </div>
      
      <div className="flex-1 max-w-2xl mx-auto w-full px-4 py-6">
        <div className="mb-6">
          <p className="text-gray-600 mb-4">Describe what you're looking for:</p>
          <div className="space-y-2">
            {placeholderExamples.map((example, idx) => (
              <button
                key={idx}
                onClick={() => setInput(example)}
                className="w-full text-left px-4 py-2 bg-white border border-gray-200 rounded-lg text-gray-700 hover:border-primary hover:text-primary transition-colors"
              >
                {example}
              </button>
            ))}
          </div>
        </div>
      </div>
      
      <div className="bg-white border-t border-gray-200 p-4 sticky bottom-0">
        <form onSubmit={handleSubmit} className="max-w-2xl mx-auto">
          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="Type your need here..."
            />
            <button
              type="submit"
              className="bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-opacity-90 transition-colors"
            >
              Search
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NeedInput;

