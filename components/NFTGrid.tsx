'use client';

const mockNFTs = [
  { id: 1, name: 'Henna Genesis #1', collection: 'Genesis Collection', owner: '0x1234...5678', price: '0.5' },
  { id: 2, name: 'Henna Genesis #2', collection: 'Genesis Collection', owner: '0x8765...4321', price: '0.5' },
  { id: 3, name: 'Floral Dreams #1', collection: 'Floral Series', owner: '0xabcd...efgh', price: '0.3' },
  { id: 4, name: 'Geometric Art #1', collection: 'Geometric Series', owner: '0x9876...5432', price: '0.4' },
];

export function NFTGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
      {mockNFTs.map((nft) => (
        <div key={nft.id} className="bg-gray-900 rounded-lg overflow-hidden border border-gray-800 hover:border-blue-500 transition-colors">
          <div className="bg-gradient-to-br from-blue-500 to-green-500 h-64 flex items-center justify-center">
            <span className="text-white text-2xl font-bold">{nft.name}</span>
          </div>
          <div className="p-6">
            <h3 className="text-white font-semibold text-lg mb-1">{nft.name}</h3>
            <p className="text-gray-400 text-sm mb-1">{nft.collection}</p>
            <p className="text-gray-500 text-xs mb-4">Owner: {nft.owner}</p>
            <div className="flex items-center justify-between">
              <span className="text-blue-500 font-bold">{nft.price} ETH</span>
              <button className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 text-sm">
                View Details
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
