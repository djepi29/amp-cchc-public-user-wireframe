'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface HeaderProps {
  currentPage?: string;
}

export default function Header({ currentPage = 'landing' }: HeaderProps) {
  const router = useRouter();

  const handleLogoClick = () => {
    router.push('/');
  };

  return (
    <header className="bg-white border-b border-gray-300 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <div 
          className="text-2xl font-bold text-black cursor-pointer"
          onClick={handleLogoClick}
        >
          CCHC LOGO
        </div>

        {/* Navigation Links */}
        <nav className="hidden md:flex space-x-8">
          <Link 
            href="/" 
            className={`text-sm font-medium ${
              currentPage === 'landing' ? 'text-black' : 'text-gray-600'
            } hover:text-black`}
          >
            Home
          </Link>
          <Link 
            href="/assets" 
            className={`text-sm font-medium ${
              currentPage === 'assets' ? 'text-black' : 'text-gray-600'
            } hover:text-black`}
          >
            Assets
          </Link>
          <Link 
            href="/login" 
            className={`text-sm font-medium ${
              currentPage === 'login' ? 'text-black' : 'text-gray-600'
            } hover:text-black`}
          >
            Login
          </Link>
        </nav>

        {/* Login/Register Button */}
        <div className="flex items-center space-x-4">
          <button 
            onClick={() => router.push('/assets')}
            className="bg-black text-white px-4 py-2 rounded text-sm font-medium hover:bg-gray-800"
          >
            Login
          </button>
        </div>
      </div>
    </header>
  );
}
