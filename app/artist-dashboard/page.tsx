'use client';

import { useAccount } from 'wagmi';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ArtistStats } from '@/components/ArtistStats';
import { UploadDesign } from '@/components/UploadDesign';
import { ArtistListings } from '@/components/ArtistListings';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function ArtistDashboardPage() {
  const { isConnected } = useAccount();
  const router = useRouter();

  useEffect(() => {
    if (!isConnected) {
      router.push('/');
    }
  }, [isConnected, router]);

  if (!isConnected) {
    return null;
  }

  return (
    <div className="min-h-screen bg-black">
      <Header />
      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-4">Artist Dashboard</h1>
          <p className="text-gray-400 text-lg">Manage your digital henna creations and track your earnings</p>
        </div>
        
        <ArtistStats />
        <UploadDesign />
        <ArtistListings />
      </main>
      <Footer />
    </div>
  );
}
