'use client';

import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { MarketplaceGrid } from '@/components/MarketplaceGrid';
import { MarketplaceFilters } from '@/components/MarketplaceFilters';
import { useState } from 'react';

export default function MarketplacePage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  return (
    <div className="min-h-screen bg-black">
      <Header />
      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-4">Digital Henna Marketplace</h1>
          <p className="text-gray-400 text-lg">Discover and purchase unique digital henna designs from talented artists worldwide</p>
        </div>
        
        <MarketplaceFilters 
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />
        
        <MarketplaceGrid 
          selectedCategory={selectedCategory}
          searchQuery={searchQuery}
        />
      </main>
      <Footer />
    </div>
  );
}
