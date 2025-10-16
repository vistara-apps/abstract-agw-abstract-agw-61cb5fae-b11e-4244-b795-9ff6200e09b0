'use client';

import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { NFTGrid } from '@/components/NFTGrid';
import { MintNFT } from '@/components/MintNFT';
import { useAccount } from 'wagmi';

export default function NFTGalleryPage() {
  const { isConnected } = useAccount();

  return (
    <div className="min-h-screen bg-black">
      <Header />
      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-4">Henna NFT Gallery</h1>
          <p className="text-gray-400 text-lg">Collect unique and limited-edition tokenized henna art</p>
        </div>
        
        {isConnected && <MintNFT />}
        <NFTGrid />
      </main>
      <Footer />
    </div>
  );
}
