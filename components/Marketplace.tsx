'use client';

import Link from 'next/link';

export function Marketplace() {
  return (
    <section className="bg-gray-900 py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">Featured Designs</h2>
          <p className="text-gray-400 text-lg">Discover trending henna art from our community</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {[1, 2, 3].map((item) => (
            <div key={item} className="bg-black rounded-lg overflow-hidden border border-gray-800 hover:border-green-500 transition-colors">
              <div className="bg-gray-800 h-64 flex items-center justify-center">
                <span className="text-gray-600 text-lg">Design Preview {item}</span>
              </div>
              <div className="p-6">
                <h3 className="text-white font-semibold text-lg mb-2">Henna Design #{item}</h3>
                <p className="text-gray-400 text-sm mb-4">Traditional mandala pattern with modern twist</p>
                <div className="flex items-center justify-between">
                  <span className="text-green-500 font-bold">0.05 ETH</span>
                  <button className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 text-sm">
                    Purchase
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link
            href="/marketplace"
            className="bg-green-500 text-white px-8 py-3 rounded-lg hover:bg-green-600 font-semibold inline-block"
          >
            View All Designs
          </Link>
        </div>
      </div>
    </section>
  );
}
