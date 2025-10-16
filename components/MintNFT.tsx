'use client';

import { useState } from 'react';
import { useWriteContract, useWaitForTransactionReceipt } from 'wagmi';

export function MintNFT() {
  const [minting, setMinting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    supply: '1',
    price: '',
  });

  const { writeContract, data: hash } = useWriteContract();
  const { isLoading: isConfirming } = useWaitForTransactionReceipt({ hash });

  const handleMint = async (e: React.FormEvent) => {
    e.preventDefault();
    setMinting(true);
    
    try {
      // Simulate NFT minting - in production, this would call the actual contract
      await new Promise(resolve => setTimeout(resolve, 2000));
      alert('NFT minted successfully!');
      setFormData({ name: '', description: '', supply: '1', price: '' });
    } catch (error) {
      console.error('Minting failed:', error);
      alert('Minting failed. Please try again.');
    } finally {
      setMinting(false);
    }
  };

  return (
    <div className="bg-gray-900 rounded-lg border border-gray-800 p-8 mb-8">
      <h2 className="text-2xl font-bold text-white mb-6">Mint New NFT Collection</h2>
      
      <form onSubmit={handleMint} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-gray-400 text-sm mb-2">Collection Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full bg-black text-white px-4 py-3 rounded-lg border border-gray-800 focus:border-blue-500 focus:outline-none"
              placeholder="Enter collection name"
              required
            />
          </div>

          <div>
            <label className="block text-gray-400 text-sm mb-2">Supply</label>
            <input
              type="number"
              value={formData.supply}
              onChange={(e) => setFormData({ ...formData, supply: e.target.value })}
              className="w-full bg-black text-white px-4 py-3 rounded-lg border border-gray-800 focus:border-blue-500 focus:outline-none"
              placeholder="1"
              min="1"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-gray-400 text-sm mb-2">Description</label>
          <textarea
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="w-full bg-black text-white px-4 py-3 rounded-lg border border-gray-800 focus:border-blue-500 focus:outline-none"
            rows={4}
            placeholder="Describe your NFT collection..."
            required
          />
        </div>

        <div>
          <label className="block text-gray-400 text-sm mb-2">Mint Price (ETH)</label>
          <input
            type="number"
            step="0.001"
            value={formData.price}
            onChange={(e) => setFormData({ ...formData, price: e.target.value })}
            className="w-full bg-black text-white px-4 py-3 rounded-lg border border-gray-800 focus:border-blue-500 focus:outline-none"
            placeholder="0.1"
            required
          />
        </div>

        <button
          type="submit"
          disabled={minting || isConfirming}
          className="w-full bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 font-semibold disabled:bg-gray-600 disabled:cursor-not-allowed"
        >
          {minting || isConfirming ? 'Minting...' : 'Mint NFT Collection'}
        </button>
      </form>
    </div>
  );
}
