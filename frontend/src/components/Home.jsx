import React from 'react';
import { useNavigate } from 'react-router-dom';

function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center">
      
      {/* Header */}
      <div className="text-center pt-16 pb-8">
        <h1 className="text-4xl font-bold mb-2">
          Welcome to <span className="text-blue-600">QuickShop</span>
        </h1>
        <h2 className="text-2xl font-semibold mb-4">Electronics</h2>
        <p className="text-gray-700 max-w-xl mx-auto px-4">
          Discover the latest electronics with fast delivery, secure payments, and quality products.
        </p>
      </div>

      {/* Features */}
      <div className="flex flex-col md:flex-row gap-6 mb-8">
        <div className="bg-white p-4 rounded shadow text-center">
          <div className="text-3xl mb-2">🚚</div> {/* Changed icon */}
          <h3 className="font-semibold mb-1">Fast Delivery</h3>
          <p className="text-gray-600 text-sm">Quick shipping to your doorstep</p>
        </div>

        <div className="bg-white p-4 rounded shadow text-center">
          <div className="text-3xl mb-2">💳</div> {/* Changed icon */}
          <h3 className="font-semibold mb-1">Secure Payment</h3>
          <p className="text-gray-600 text-sm">Safe PayPal transactions</p>
        </div>

        <div className="bg-white p-4 rounded shadow text-center">
          <div className="text-3xl mb-2">🏆</div> {/* Changed icon */}
          <h3 className="font-semibold mb-1">Quality Products</h3>
          <p className="text-gray-600 text-sm">Premium electronics selection</p>
        </div>
      </div>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 mb-12">
        <button
          className="px-6 py-3 bg-amber-500 text-white rounded"
          onClick={() => navigate('/signup')}
        >
          Create Account
        </button>
        <button
          className="px-6 py-3 bg-blue-500 text-white rounded"
          onClick={() => navigate('/login')}
        >
          Login
        </button>
      </div>

    </div>
  );
}

export default Home;
