'use client';

import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ARTryOn } from '@/components/ARTryOn';

export default function TryOnPage() {
  return (
    <div className="min-h-screen bg-black">
      <Header />
      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-4">Virtual Try-On</h1>
          <p className="text-gray-400 text-lg">See how henna designs look on you before purchasing</p>
        </div>
        
        <ARTryOn />
      </main>
      <Footer />
    </div>
  );
}
