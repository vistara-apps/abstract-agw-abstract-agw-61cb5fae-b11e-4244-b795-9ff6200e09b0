'use client';

export function ArtistStats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
      <div className="bg-gray-900 p-6 rounded-lg border border-gray-800">
        <div className="text-gray-400 text-sm mb-2">Total Sales</div>
        <div className="text-white text-3xl font-bold">1.24 ETH</div>
        <div className="text-green-500 text-sm mt-1">+12% this month</div>
      </div>
      
      <div className="bg-gray-900 p-6 rounded-lg border border-gray-800">
        <div className="text-gray-400 text-sm mb-2">Designs Sold</div>
        <div className="text-white text-3xl font-bold">47</div>
        <div className="text-green-500 text-sm mt-1">+8 this week</div>
      </div>
      
      <div className="bg-gray-900 p-6 rounded-lg border border-gray-800">
        <div className="text-gray-400 text-sm mb-2">Active Listings</div>
        <div className="text-white text-3xl font-bold">12</div>
        <div className="text-gray-400 text-sm mt-1">3 pending</div>
      </div>
      
      <div className="bg-gray-900 p-6 rounded-lg border border-gray-800">
        <div className="text-gray-400 text-sm mb-2">NFTs Minted</div>
        <div className="text-white text-3xl font-bold">5</div>
        <div className="text-blue-500 text-sm mt-1">2 collections</div>
      </div>
    </div>
  );
}
