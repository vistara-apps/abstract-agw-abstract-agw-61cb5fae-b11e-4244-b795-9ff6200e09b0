'use client';

import { useAccount } from 'wagmi';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { Features } from '@/components/Features';
import { Marketplace } from '@/components/Marketplace';
import { Footer } from '@/components/Footer';

export default function HomePage() {
  const { isConnected } = useAccount();

  return (
    <div className="min-h-screen bg-black">
      <Header />
      <main>
        <Hero />
        <Features />
        {isConnected && <Marketplace />}
      </main>
      <Footer />
    </div>
  );
}
