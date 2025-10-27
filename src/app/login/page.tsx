'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function LoginPage() {
  const router = useRouter();
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // For wireframe purposes, just redirect to assets page
    router.push('/assets');
  };

  const handleLoginClick = () => {
    router.push('/assets');
  };

  return (
    <div className="min-h-screen bg-white">
      <Header currentPage="login" />
      
      <div className="py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Design Portion */}
            <div className="order-2 lg:order-1">
              <div className="text-center lg:text-left">
                <h1 className="text-4xl font-bold text-black mb-6">
                  Welcome to AMP CCHC
                </h1>
                <p className="text-xl text-gray-600 mb-8">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                </p>
                
                {/* Visual representation of AMP concept */}
                <div className="space-y-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center">
                      <span className="text-white text-xl">1</span>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-black">Discover</h3>
                      <p className="text-gray-600">Find community assets and resources</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center">
                      <span className="text-white text-xl">2</span>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-black">Connect</h3>
                      <p className="text-gray-600">Join our community of contributors</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center">
                      <span className="text-white text-xl">3</span>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-black">Contribute</h3>
                      <p className="text-gray-600">Share your own assets and knowledge</p>
                    </div>
                  </div>
                </div>
                
                {/* Basic navigation links */}
                <div className="mt-8 flex flex-wrap gap-4">
                  <button 
                    onClick={() => router.push('/')}
                    className="text-gray-600 hover:text-black text-sm"
                  >
                    Home
                  </button>
                  <span className="text-gray-300">|</span>
                  <button 
                    onClick={() => router.push('/assets')}
                    className="text-gray-600 hover:text-black text-sm"
                  >
                    Assets
                  </button>
                  <span className="text-gray-300">|</span>
                  <button 
                    onClick={() => router.push('/')}
                    className="text-gray-600 hover:text-black text-sm"
                  >
                    Blog
                  </button>
                </div>
              </div>
            </div>

            {/* Login/Register Station */}
            <div className="order-1 lg:order-2">
              <div className="bg-gray-50 border border-gray-300 rounded-lg p-8">
                {/* Toggle between Login and Register */}
                <div className="flex mb-8">
                  <button
                    onClick={() => setIsLogin(true)}
                    className={`flex-1 py-2 text-center font-medium ${
                      isLogin 
                        ? 'bg-black text-white' 
                        : 'bg-white text-gray-600 border border-gray-300'
                    } rounded-l-lg`}
                  >
                    Login
                  </button>
                  <button
                    onClick={() => setIsLogin(false)}
                    className={`flex-1 py-2 text-center font-medium ${
                      !isLogin 
                        ? 'bg-black text-white' 
                        : 'bg-white text-gray-600 border border-gray-300'
                    } rounded-r-lg`}
                  >
                    Register
                  </button>
                </div>

                {/* Forms */}
                <form onSubmit={handleSubmit} className="space-y-6">
                  {!isLogin && (
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-black mb-2">
                        Full Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                        placeholder="Enter your full name"
                      />
                    </div>
                  )}

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-black mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                      placeholder="Enter your email"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="password" className="block text-sm font-medium text-black mb-2">
                      Password
                    </label>
                    <input
                      type="password"
                      id="password"
                      name="password"
                      value={formData.password}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                      placeholder="Enter your password"
                      required
                    />
                  </div>

                  {!isLogin && (
                    <div>
                      <label htmlFor="confirmPassword" className="block text-sm font-medium text-black mb-2">
                        Confirm Password
                      </label>
                      <input
                        type="password"
                        id="confirmPassword"
                        name="confirmPassword"
                        value={formData.confirmPassword}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                        placeholder="Confirm your password"
                      />
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full bg-black text-white py-3 rounded-lg font-medium hover:bg-gray-800"
                  >
                    {isLogin ? 'Login' : 'Register'}
                  </button>
                </form>

                {/* Simple Login Button for Demo */}
                <div className="mt-6 pt-6 border-t border-gray-300">
                  <p className="text-center text-sm text-gray-600 mb-4">
                    For wireframe demo purposes:
                  </p>
                  <button
                    onClick={handleLoginClick}
                    className="w-full bg-gray-600 text-white py-3 rounded-lg font-medium hover:bg-gray-700"
                  >
                    Login (Demo)
                  </button>
                </div>

                {/* Form validation messages placeholder */}
                <div className="mt-4 text-sm text-gray-600">
                  <p>• Form validation will show here</p>
                  <p>• Error messages will appear below fields</p>
                  <p>• Success feedback will be displayed</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
