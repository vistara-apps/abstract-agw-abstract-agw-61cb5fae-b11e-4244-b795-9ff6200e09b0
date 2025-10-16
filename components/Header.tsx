'use client';

import { useAccount, useConnect, useDisconnect } from 'wagmi';
import Link from 'next/link';
import { useState } from 'react';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';

export function Header() {
  const { address, isConnected } = useAccount();
  const { connect, connectors } = useConnect();
  const { disconnect } = useDisconnect();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleConnect = () => {
    if (connectors[0]) {
      connect({ connector: connectors[0] });
    }
  };

  return (
    <header className="bg-gray-900 border-b border-gray-800">
      <nav className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-white">
            HennaVerse
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/marketplace" className="text-gray-300 hover:text-white">
              Marketplace
            </Link>
            <Link href="/nft-gallery" className="text-gray-300 hover:text-white">
              NFT Gallery
            </Link>
            <Link href="/try-on" className="text-gray-300 hover:text-white">
              Try-On
            </Link>
            <Link href="/dao" className="text-gray-300 hover:text-white">
              DAO
            </Link>
            {isConnected && (
              <Link href="/artist-dashboard" className="text-gray-300 hover:text-white">
                Dashboard
              </Link>
            )}
          </div>

          {/* Wallet Connection */}
          <div className="hidden md:block">
            {!isConnected ? (
              <button
                onClick={handleConnect}
                className="bg-green-500 text-white px-6 py-2 rounded-lg hover:bg-green-600 font-semibold"
              >
                Connect Wallet
              </button>
            ) : (
              <div className="flex items-center space-x-4">
                <span className="text-gray-300 text-sm">
                  {address?.slice(0, 6)}...{address?.slice(-4)}
                </span>
                <button
                  onClick={() => disconnect()}
                  className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 text-sm"
                >
                  Disconnect
                </button>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-white"
          >
            {mobileMenuOpen ? (
              <XMarkIcon className="h-6 w-6" />
            ) : (
              <Bars3Icon className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-4">
            <Link href="/marketplace" className="block text-gray-300 hover:text-white">
              Marketplace
            </Link>
            <Link href="/nft-gallery" className="block text-gray-300 hover:text-white">
              NFT Gallery
            </Link>
            <Link href="/try-on" className="block text-gray-300 hover:text-white">
              Try-On
            </Link>
            <Link href="/dao" className="block text-gray-300 hover:text-white">
              DAO
            </Link>
            {isConnected && (
              <Link href="/artist-dashboard" className="block text-gray-300 hover:text-white">
                Dashboard
              </Link>
            )}
            {!isConnected ? (
              <button
                onClick={handleConnect}
                className="w-full bg-green-500 text-white px-6 py-2 rounded-lg hover:bg-green-600 font-semibold"
              >
                Connect Wallet
              </button>
            ) : (
              <button
                onClick={() => disconnect()}
                className="w-full bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
              >
                Disconnect
              </button>
            )}
          </div>
        )}
      </nav>
    </header>
  );
}
