'use client';

const mockListings = [
  { id: 1, title: 'Mandala Dream', price: '0.05', sales: 12, status: 'active' },
  { id: 2, title: 'Floral Elegance', price: '0.03', sales: 8, status: 'active' },
  { id: 3, title: 'Geometric Fusion', price: '0.08', sales: 5, status: 'pending' },
];

export function ArtistListings() {
  return (
    <div className="bg-gray-900 rounded-lg border border-gray-800 p-8">
      <h2 className="text-2xl font-bold text-white mb-6">Your Listings</h2>
      
      <div className="space-y-4">
        {mockListings.map((listing) => (
          <div key={listing.id} className="bg-black rounded-lg p-6 border border-gray-800">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <h3 className="text-white font-semibold text-lg mb-1">{listing.title}</h3>
                <div className="flex items-center space-x-4 text-sm">
                  <span className="text-gray-400">Price: {listing.price} ETH</span>
                  <span className="text-gray-400">Sales: {listing.sales}</span>
                  <span className={`px-2 py-1 rounded text-xs ${
                    listing.status === 'active' 
                      ? 'bg-green-500 text-white' 
                      : 'bg-gray-700 text-gray-300'
                  }`}>
                    {listing.status}
                  </span>
                </div>
              </div>
              <div className="flex space-x-2">
                <button className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 text-sm">
                  Edit
                </button>
                <button className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 text-sm">
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
