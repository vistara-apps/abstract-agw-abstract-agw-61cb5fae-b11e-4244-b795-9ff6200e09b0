'use client';

import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';

interface MarketplaceFiltersProps {
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

const categories = [
  { id: 'all', name: 'All Designs' },
  { id: 'template', name: 'Templates' },
  { id: 'brush', name: 'Brushes' },
  { id: 'design-pack', name: 'Design Packs' },
];

export function MarketplaceFilters({
  selectedCategory,
  setSelectedCategory,
  searchQuery,
  setSearchQuery,
}: MarketplaceFiltersProps) {
  return (
    <div className="mb-8 space-y-4">
      <div className="relative">
        <MagnifyingGlassIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
        <input
          type="text"
          placeholder="Search designs or artists..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-gray-900 text-white pl-12 pr-4 py-3 rounded-lg border border-gray-800 focus:border-green-500 focus:outline-none"
        />
      </div>

      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setSelectedCategory(category.id)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              selectedCategory === category.id
                ? 'bg-green-500 text-white'
                : 'bg-gray-900 text-gray-400 hover:bg-gray-800 border border-gray-800'
            }`}
          >
            {category.name}
          </button>
        ))}
      </div>
    </div>
  );
}
