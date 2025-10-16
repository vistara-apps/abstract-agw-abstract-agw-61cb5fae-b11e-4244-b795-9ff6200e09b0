'use client';

import { 
  ShoppingBagIcon, 
  PaintBrushIcon, 
  CameraIcon, 
  SparklesIcon,
  UsersIcon
} from '@heroicons/react/24/outline';

const features = [
  {
    name: 'Digital Marketplace',
    description: 'Browse and purchase unique henna templates, brushes, and design packs from artists worldwide.',
    icon: ShoppingBagIcon,
  },
  {
    name: 'Custom Commissions',
    description: 'Request personalized henna designs tailored to your specific style and preferences.',
    icon: PaintBrushIcon,
  },
  {
    name: 'AR Try-On',
    description: 'Visualize how designs look on your skin using augmented reality before purchasing.',
    icon: CameraIcon,
  },
  {
    name: 'NFT Collectibles',
    description: 'Mint and collect limited-edition tokenized henna art with verifiable ownership.',
    icon: SparklesIcon,
  },
  {
    name: 'DAO Governance',
    description: 'Participate in community decisions and shape the future of HennaVerse.',
    icon: UsersIcon,
  },
];

export function Features() {
  return (
    <section className="bg-black py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Powerful Features for Artists & Enthusiasts</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Everything you need to create, share, and monetize digital henna art in the Web3 era
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div
              key={feature.name}
              className="bg-gray-900 p-8 rounded-lg border border-gray-800 hover:border-green-500 transition-colors"
            >
              <div className="bg-green-500 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <feature.icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">{feature.name}</h3>
              <p className="text-gray-400">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
