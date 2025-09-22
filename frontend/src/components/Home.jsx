import React from 'react'
import { useNavigate } from 'react-router-dom'

function Home() {
  const navigate = useNavigate();
  return (
    <div className='min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col'>
        {/* Header Section */}
        <div className='w-full text-center pt-16 pb-8'>
            <div className='flex justify-center mb-8 animate-bounce'>
                <div className='bg-white rounded-full p-6 shadow-lg'>
                    <svg 
                        className="w-24 h-24" 
                        viewBox="0 0 100 100" 
                        fill="none"
                    >
                        {/* Shopping bag body */}
                        <path 
                            d="M20 35h60v50c0 2.761-2.239 5-5 5H25c-2.761 0-5-2.239-5-5V35z" 
                            fill="#3B82F6" 
                            stroke="#1E40AF" 
                            strokeWidth="2"
                        />
                        {/* Shopping bag handles */}
                        <path 
                            d="M35 35V25c0-8.284 6.716-15 15-15s15 6.716 15 15v10" 
                            fill="none" 
                            stroke="#1E40AF" 
                            strokeWidth="3" 
                            strokeLinecap="round"
                        />
                        {/* Bag top fold */}
                        <rect 
                            x="20" 
                            y="30" 
                            width="60" 
                            height="8" 
                            fill="#60A5FA" 
                            stroke="#1E40AF" 
                            strokeWidth="1"
                        />
                        {/* Shopping bag shine */}
                        <ellipse 
                            cx="40" 
                            cy="55" 
                            rx="8" 
                            ry="15" 
                            fill="#93C5FD" 
                            opacity="0.6"
                        />
                    </svg>
                </div>
            </div>
            
            <h1 className='text-5xl font-bold text-gray-800 mb-4 leading-tight'>
                Welcome to <span className='text-blue-600'>QuickShop</span>
            </h1>
            <h2 className='text-3xl font-semibold text-gray-600 mb-6'>Electronics</h2>
            <p className='text-lg text-gray-600 max-w-2xl mx-auto px-4'>
                Discover the latest electronics with seamless shopping experience. 
                Fast delivery, secure payments, and quality products await you!
            </p>
        </div>

        {/* Features Section */}
        <div className='flex-1 flex items-center justify-center'>
            <div className='w-full max-w-4xl mx-auto px-6'>
                {/* Feature Cards */}
                <div className='grid grid-cols-1 md:grid-cols-3 gap-8 mb-12'>
                    <div className='bg-white rounded-lg p-6 shadow-md text-center transform hover:scale-105 transition-transform duration-300'>
                        <div className='text-4xl mb-4'>⚡</div>
                        <h3 className='text-xl font-semibold text-gray-800 mb-2'>Fast Delivery</h3>
                        <p className='text-gray-600'>Quick and reliable shipping to your doorstep</p>
                    </div>
                    
                    <div className='bg-white rounded-lg p-6 shadow-md text-center transform hover:scale-105 transition-transform duration-300'>
                        <div className='text-4xl mb-4'>🔒</div>
                        <h3 className='text-xl font-semibold text-gray-800 mb-2'>Secure Payment</h3>
                        <p className='text-gray-600'>Safe and encrypted PayPal transactions</p>
                    </div>
                    
                    <div className='bg-white rounded-lg p-6 shadow-md text-center transform hover:scale-105 transition-transform duration-300'>
                        <div className='text-4xl mb-4'>✨</div>
                        <h3 className='text-xl font-semibold text-gray-800 mb-2'>Quality Products</h3>
                        <p className='text-gray-600'>Curated selection of premium electronics</p>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className='flex flex-col sm:flex-row items-center justify-center gap-6'>
                    <button 
                        className="group relative px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xl font-bold rounded-lg shadow-lg transform transition-all duration-300 hover:scale-105 hover:shadow-xl active:scale-95 min-w-[200px] cursor-pointer" 
                        onClick={() => navigate('/signup')}
                    >
                        <span className="relative z-10">Create Account</span>
                        <div className="absolute inset-0 bg-gradient-to-r from-amber-600 to-orange-600 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </button>
                    
                    <button 
                        className="group relative px-8 py-4 bg-gradient-to-r from-blue-500 to-indigo-600 text-white text-xl font-bold rounded-lg shadow-lg transform transition-all duration-300 hover:scale-105 hover:shadow-xl active:scale-95 min-w-[200px] cursor-pointer" 
                        onClick={() => navigate('/login')}
                    >
                        <span className="relative z-10">Login</span>
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </button>
                </div>
            </div>
        </div>

        {/* Footer */}
        <div className='text-center py-8 text-gray-500'>
            <p>&copy; 2025 QuickShop Electronics. Your trusted electronics partner.</p>
        </div>
    </div>
  )
}

export default Home