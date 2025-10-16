# HennaVerse - Digital Canvas for Henna Artists

A production-ready Web3 dApp built on Abstract Testnet (Chain ID: 11124) that empowers henna artists to digitize their art, reach a global audience, and generate diverse income streams.

## Features

- **Digital Henna Marketplace**: Browse and purchase digital henna templates, brushes, and design packs
- **NFT Gallery**: Mint and collect limited-edition tokenized henna art
- **AR Try-On**: Visualize designs on your skin using augmented reality
- **Artist Dashboard**: Manage listings, track sales, and upload new designs
- **DAO Governance**: Community-driven platform decisions through proposals and voting
- **Abstract Global Wallet**: Seamless onboarding with social login, email, or passkeys

## Tech Stack

- **Frontend**: Next.js 15 with App Router, React 19
- **Blockchain**: Abstract Testnet (Chain ID: 11124)
- **Wallet**: Abstract Global Wallet (AGW) with native account abstraction
- **Smart Contracts**: Wagmi v2, Viem v2
- **Styling**: Tailwind CSS (standard classes only)
- **State Management**: React Query

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Abstract Integration

- **Chain ID**: 11124 (Abstract Testnet)
- **RPC**: https://api.abs.xyz/v1
- **Explorer**: https://explorer.testnet.abs.xyz
- **Wallet**: Abstract Global Wallet with gasless transactions

## Key Pages

- `/` - Homepage with hero and features
- `/marketplace` - Browse and purchase digital designs
- `/nft-gallery` - View and mint NFT collections
- `/artist-dashboard` - Artist management interface
- `/dao` - Community governance proposals
- `/try-on` - AR virtual try-on experience

## Scaling for 100M Users

- Optimized bundle size with dynamic imports
- React Query for efficient data caching
- Proper error boundaries and loading states
- SEO optimization with Next.js metadata
- CDN-ready static asset delivery

## License

MIT
