'use client';

import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-gray-900 border-t border-gray-800 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-white font-bold text-lg mb-4">HennaVerse</h3>
            <p className="text-gray-400 text-sm">
              The digital canvas for henna artists and enthusiasts, powered by Abstract Global Wallet.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Marketplace</h4>
            <ul className="space-y-2">
              <li><Link href="/marketplace" className="text-gray-400 hover:text-white text-sm">Browse Designs</Link></li>
              <li><Link href="/nft-gallery" className="text-gray-400 hover:text-white text-sm">NFT Gallery</Link></li>
              <li><Link href="/artist-dashboard" className="text-gray-400 hover:text-white text-sm">Sell Your Art</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Community</h4>
            <ul className="space-y-2">
              <li><Link href="/dao" className="text-gray-400 hover:text-white text-sm">DAO Governance</Link></li>
              <li><a href="#" className="text-gray-400 hover:text-white text-sm">Discord</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white text-sm">Twitter</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Resources</h4>
            <ul className="space-y-2">
              <li><a href="https://docs.abs.xyz" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white text-sm">Abstract Docs</a></li>
              <li><a href="https://explorer.testnet.abs.xyz" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white text-sm">Block Explorer</a></li>
              <li><Link href="/try-on" className="text-gray-400 hover:text-white text-sm">AR Try-On</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            &copy; 2024 HennaVerse. Built on Abstract Testnet (Chain ID: 11124). All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
