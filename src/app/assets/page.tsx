'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AssetCard from '@/components/AssetCard';

export default function AssetsPage() {
  const [viewMode, setViewMode] = useState<'list' | 'map' | 'both'>('both');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Mock data for assets
  const assets = [
    {
      id: 1,
      title: 'Community Health Center',
      category: 'Healthcare',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.'
    },
    {
      id: 2,
      title: 'Youth Recreation Program',
      category: 'Recreation',
      description: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.'
    },
    {
      id: 3,
      title: 'Food Bank Services',
      category: 'Social Services',
      description: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.'
    },
    {
      id: 4,
      title: 'Educational Workshop',
      category: 'Education',
      description: 'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.'
    },
    {
      id: 5,
      title: 'Senior Care Facility',
      category: 'Healthcare',
      description: 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.'
    },
    {
      id: 6,
      title: 'Community Garden',
      category: 'Environment',
      description: 'Totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt.'
    }
  ];

  const categories = ['all', 'Healthcare', 'Recreation', 'Social Services', 'Education', 'Environment'];

  const filteredAssets = assets.filter(asset => {
    const matchesSearch = asset.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         asset.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || asset.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-white">
      <Header currentPage="assets" />
      
      {/* Asset Browsing Station */}
      <section className="py-8 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold text-black mb-8">Browse Assets</h1>
          
          {/* Search and Filter Bar */}
          <div className="bg-white border border-gray-300 rounded-lg p-6 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {/* Search Bar */}
              <div className="md:col-span-2">
                <input
                  type="text"
                  placeholder="Search assets..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                />
              </div>
              
              {/* Category Filter */}
              <div>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                >
                  {categories.map(category => (
                    <option key={category} value={category}>
                      {category === 'all' ? 'All Categories' : category}
                    </option>
                  ))}
                </select>
              </div>
              
              {/* View Toggle */}
              <div className="flex border border-gray-300 rounded-lg overflow-hidden">
                <button
                  onClick={() => setViewMode('list')}
                  className={`px-4 py-2 text-sm font-medium ${
                    viewMode === 'list' ? 'bg-black text-white' : 'bg-white text-gray-600'
                  }`}
                >
                  List
                </button>
                <button
                  onClick={() => setViewMode('map')}
                  className={`px-4 py-2 text-sm font-medium border-l border-r border-gray-300 ${
                    viewMode === 'map' ? 'bg-black text-white' : 'bg-white text-gray-600'
                  }`}
                >
                  Map
                </button>
                <button
                  onClick={() => setViewMode('both')}
                  className={`px-4 py-2 text-sm font-medium ${
                    viewMode === 'both' ? 'bg-black text-white' : 'bg-white text-gray-600'
                  }`}
                >
                  Both
                </button>
              </div>
            </div>
            
            {/* Result Count */}
            <div className="mt-4 text-sm text-gray-600">
              Showing {filteredAssets.length} assets
            </div>
          </div>
        </div>
      </section>

      {/* Dual View Layout */}
      <section className="py-8 px-6">
        <div className="max-w-7xl mx-auto">
          {viewMode === 'both' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* List View */}
              <div>
                <h2 className="text-xl font-semibold text-black mb-6">Asset List</h2>
                <div className="space-y-4">
                  {filteredAssets.map(asset => (
                    <AssetCard
                      key={asset.id}
                      title={asset.title}
                      category={asset.category}
                      description={asset.description}
                    />
                  ))}
                </div>
              </div>
              
              {/* Map View */}
              <div>
                <h2 className="text-xl font-semibold text-black mb-6">Map View</h2>
                <div className="w-full h-96 bg-gray-300 rounded-lg flex items-center justify-center border border-gray-300">
                  <div className="text-center">
                    <span className="text-gray-600 text-lg block mb-2">Google Maps Placeholder</span>
                    <span className="text-gray-500 text-sm">Interactive map with asset markers</span>
                  </div>
                </div>
              </div>
            </div>
          )}
          
          {viewMode === 'list' && (
            <div>
              <h2 className="text-xl font-semibold text-black mb-6">Asset List</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredAssets.map(asset => (
                  <AssetCard
                    key={asset.id}
                    title={asset.title}
                    category={asset.category}
                    description={asset.description}
                  />
                ))}
              </div>
            </div>
          )}
          
          {viewMode === 'map' && (
            <div>
              <h2 className="text-xl font-semibold text-black mb-6">Map View</h2>
              <div className="w-full h-96 bg-gray-300 rounded-lg flex items-center justify-center border border-gray-300">
                <div className="text-center">
                  <span className="text-gray-600 text-lg block mb-2">Google Maps Placeholder</span>
                  <span className="text-gray-500 text-sm">Interactive map with asset markers</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Advertisement Section */}
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white border border-gray-300 rounded-lg p-8 text-center">
            <h2 className="text-2xl font-bold text-black mb-4">Community Partnership</h2>
            <p className="text-gray-600 mb-6">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="w-24 h-16 bg-gray-300 rounded flex items-center justify-center">
                <span className="text-xs text-gray-600">Partner 1</span>
              </div>
              <div className="w-24 h-16 bg-gray-300 rounded flex items-center justify-center">
                <span className="text-xs text-gray-600">Partner 2</span>
              </div>
              <div className="w-24 h-16 bg-gray-300 rounded flex items-center justify-center">
                <span className="text-xs text-gray-600">Partner 3</span>
              </div>
              <div className="w-24 h-16 bg-gray-300 rounded flex items-center justify-center">
                <span className="text-xs text-gray-600">Partner 4</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
