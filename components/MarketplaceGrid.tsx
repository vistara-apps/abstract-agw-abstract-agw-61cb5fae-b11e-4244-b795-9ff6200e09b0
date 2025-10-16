'use client';

import { useState } from 'react';

interface MarketplaceGridProps {
  selectedCategory: string;
  searchQuery: string;
}

const mockDesigns = [
  { id: 1, title: 'Mandala Dream', artist: '0x1234...5678', price: '0.05', category: 'template', image: null },
  { id: 2, title: 'Floral Elegance', artist: '0x8765...4321', price: '0.03', category: 'template', image: null },
  { id: 3, title: 'Geometric Fusion', artist: '0xabcd...efgh', price: '0.08', category: 'brush', image: null },
  { id: 4, title: 'Traditional Paisley', artist: '0x9876...5432', price: '0.04', category: 'template', image: null },
  { id: 5, title: 'Modern Minimalist', artist: '0x5678...1234', price: '0.06', category: 'design-pack', image: null },
  { id: 6, title: 'Bridal Collection', artist: '0xfedc...ba98', price: '0.12', category: 'design-pack', image: null },
];

export function MarketplaceGrid({ selectedCategory, searchQuery }: MarketplaceGridProps) {
  const [loading, setLoading] = useState(false);

  const filteredDesigns = mockDesigns.filter(design => {
    const matchesCategory = selectedCategory === 'all' || design.category === selectedCategory;
    const matchesSearch = design.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         design.artist.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handlePurchase = async (designId: number) => {
    setLoading(true);
    // Simulate purchase transaction
    await new Promise(resolve => setTimeout(resolve, 1500));
    setLoading(false);
    alert(`Purchase initiated for design #${designId}`);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {filteredDesigns.map((design) => (
        <div key={design.id} className="bg-gray-900 rounded-lg overflow-hidden border border-gray-800 hover:border-green-500 transition-colors">
          <div className="bg-gray-800 h-64 flex items-center justify-center">
            <span className="text-gray-600 text-lg">{design.title}</span>
          </div>
          <div className="p-6">
            <h3 className="text-white font-semibold text-lg mb-2">{design.title}</h3>
            <p className="text-gray-400 text-sm mb-1">Artist: {design.artist}</p>
            <p className="text-gray-500 text-xs mb-4 capitalize">{design.category.replace('-', ' ')}</p>
            <div className="flex items-center justify-between">
              <span className="text-green-500 font-bold">{design.price} ETH</span>
              <button
                onClick={() => handlePurchase(design.id)}
                disabled={loading}
                className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 text-sm disabled:bg-gray-600 disabled:cursor-not-allowed"
              >
                {loading ? 'Processing...' : 'Purchase'}
              </button>
            </div>
          </div>
        </div>
      ))}
      
      {filteredDesigns.length === 0 && (
        <div className="col-span-full text-center py-12">
          <p className="text-gray-400 text-lg">No designs found matching your criteria</p>
        </div>
      )}
    </div>
  );
}
