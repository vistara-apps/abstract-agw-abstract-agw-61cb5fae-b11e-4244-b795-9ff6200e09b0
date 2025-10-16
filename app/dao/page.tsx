'use client';

import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { DAOProposals } from '@/components/DAOProposals';
import { CreateProposal } from '@/components/CreateProposal';
import { useAccount } from 'wagmi';

export default function DAOPage() {
  const { isConnected } = useAccount();

  return (
    <div className="min-h-screen bg-black">
      <Header />
      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-4">HennaVerse DAO</h1>
          <p className="text-gray-400 text-lg">Shape the future of HennaVerse through community governance</p>
        </div>
        
        {isConnected && <CreateProposal />}
        <DAOProposals />
      </main>
      <Footer />
    </div>
  );
}
