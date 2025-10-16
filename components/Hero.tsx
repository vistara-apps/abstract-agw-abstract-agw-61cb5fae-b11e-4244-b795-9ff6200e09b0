'use client';

import { useAccount, useConnect } from 'wagmi';
import Link from 'next/link';

export function Hero() {
  const { isConnected } = useAccount();
  const { connect, connectors } = useConnect();

  const handleConnect = () => {
    if (connectors[0]) {
      connect({ connector: connectors[0] });
    }
  };

  return (
    <section className="bg-gradient-to-b from-gray-900 to-black py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            The Digital Canvas for <span className="text-green-500">Henna Artists</span>
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Empower your artistry with Web3. Create, sell, and showcase digital henna designs to a global audience. Join the revolution of tokenized art and community governance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {!isConnected ? (
              <button
                onClick={handleConnect}
                className="bg-green-500 text-white px-8 py-4 rounded-lg hover:bg-green-600 font-semibold text-lg"
              >
                Get Started with AGW
              </button>
            ) : (
              <Link
                href="/marketplace"
                className="bg-green-500 text-white px-8 py-4 rounded-lg hover:bg-green-600 font-semibold text-lg inline-block"
              >
                Explore Marketplace
              </Link>
            )}
            <Link
              href="/try-on"
              className="bg-gray-800 text-white px-8 py-4 rounded-lg hover:bg-gray-700 font-semibold text-lg inline-block border border-gray-700"
            >
              Try Virtual AR
            </Link>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-gray-900 p-6 rounded-lg border border-gray-800">
            <div className="text-green-500 text-4xl font-bold mb-2">100M+</div>
            <div className="text-white font-semibold mb-2">Scalable Users</div>
            <div className="text-gray-400 text-sm">Built on Abstract L2 with native account abstraction</div>
          </div>
          <div className="bg-gray-900 p-6 rounded-lg border border-gray-800">
            <div className="text-green-500 text-4xl font-bold mb-2">Gasless</div>
            <div className="text-white font-semibold mb-2">Transactions</div>
            <div className="text-gray-400 text-sm">Seamless user experience with Abstract Global Wallet</div>
          </div>
          <div className="bg-gray-900 p-6 rounded-lg border border-gray-800">
            <div className="text-green-500 text-4xl font-bold mb-2">Web3</div>
            <div className="text-white font-semibold mb-2">Powered</div>
            <div className="text-gray-400 text-sm">NFTs, DAO governance, and decentralized marketplace</div>
          </div>
        </div>
      </div>
    </section>
  );
}
