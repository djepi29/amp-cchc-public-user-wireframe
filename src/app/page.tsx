'use client';

import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function LandingPage() {
  const router = useRouter();

  const handleBrowseAssets = () => {
    router.push('/assets');
  };

  const handleRegister = () => {
    router.push('/login');
  };

  return (
    <div className="min-h-screen bg-white">
      <Header currentPage="landing" />
      
      {/* Hero Section */}
      <section className="bg-gray-50 py-16 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <div className="w-full h-64 bg-gray-300 rounded-lg mb-8 flex items-center justify-center">
            <span className="text-gray-600 text-lg">Hero Image Placeholder</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold text-black mb-6">
            Welcome to AMP CCHC
          </h1>
          
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={handleBrowseAssets}
              className="bg-black text-white px-8 py-3 rounded-lg text-lg font-medium hover:bg-gray-800"
            >
              Browse Assets
            </button>
            <button 
              onClick={handleRegister}
              className="border border-black text-black px-8 py-3 rounded-lg text-lg font-medium hover:bg-gray-100"
            >
              Register Now
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-black text-center mb-12">About AMP</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-semibold text-black mb-4">Our Purpose</h3>
              <p className="text-gray-600 mb-4">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.
              </p>
              <p className="text-gray-600 mb-6">
                Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.
              </p>
              
              <ul className="space-y-2">
                <li className="flex items-center text-gray-600">
                  <div className="w-2 h-2 bg-black rounded-full mr-3"></div>
                  Key feature one
                </li>
                <li className="flex items-center text-gray-600">
                  <div className="w-2 h-2 bg-black rounded-full mr-3"></div>
                  Key feature two
                </li>
                <li className="flex items-center text-gray-600">
                  <div className="w-2 h-2 bg-black rounded-full mr-3"></div>
                  Key feature three
                </li>
              </ul>
            </div>
            
            <div className="w-full h-80 bg-gray-300 rounded-lg flex items-center justify-center">
              <span className="text-gray-600 text-lg">About Image Placeholder</span>
            </div>
          </div>
        </div>
      </section>

      {/* Participation Section */}
      <section className="bg-gray-50 py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-black text-center mb-12">Join Our Community</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-black rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-white text-2xl">1</span>
              </div>
              <h3 className="text-xl font-semibold text-black mb-3">Submit Assets</h3>
              <p className="text-gray-600">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-black rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-white text-2xl">2</span>
              </div>
              <h3 className="text-xl font-semibold text-black mb-3">Get Approved</h3>
              <p className="text-gray-600">
                Sed do eiusmod tempor incididunt ut labore et dolore magna.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-black rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-white text-2xl">3</span>
              </div>
              <h3 className="text-xl font-semibold text-black mb-3">Help Community</h3>
              <p className="text-gray-600">
                Ut enim ad minim veniam, quis nostrud exercitation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Announcement Section */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-black text-center mb-12">Latest Announcements</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white border border-gray-300 rounded-lg overflow-hidden">
              <div className="w-full h-48 bg-gray-300 flex items-center justify-center">
                <span className="text-gray-600">Event Image 1</span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-black mb-2">Community Event</h3>
                <p className="text-gray-600 mb-4">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                <span className="text-sm text-gray-500">March 15, 2024</span>
              </div>
            </div>
            
            <div className="bg-white border border-gray-300 rounded-lg overflow-hidden">
              <div className="w-full h-48 bg-gray-300 flex items-center justify-center">
                <span className="text-gray-600">Event Image 2</span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-black mb-2">Platform Update</h3>
                <p className="text-gray-600 mb-4">Sed do eiusmod tempor incididunt ut labore et dolore.</p>
                <span className="text-sm text-gray-500">March 10, 2024</span>
              </div>
            </div>
            
            <div className="bg-white border border-gray-300 rounded-lg overflow-hidden">
              <div className="w-full h-48 bg-gray-300 flex items-center justify-center">
                <span className="text-gray-600">Event Image 3</span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-black mb-2">New Features</h3>
                <p className="text-gray-600 mb-4">Ut enim ad minim veniam, quis nostrud exercitation.</p>
                <span className="text-sm text-gray-500">March 5, 2024</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-black py-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-6">
            Ready to Explore Our Assets?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Join thousands of community members who are already discovering and sharing valuable resources.
          </p>
          <button 
            onClick={handleBrowseAssets}
            className="bg-white text-black px-8 py-3 rounded-lg text-lg font-medium hover:bg-gray-100"
          >
            Browse Assets Now
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
}