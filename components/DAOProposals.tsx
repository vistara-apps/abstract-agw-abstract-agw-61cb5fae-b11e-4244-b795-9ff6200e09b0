'use client';

import { useState } from 'react';
import { useAccount } from 'wagmi';

const mockProposals = [
  {
    id: 1,
    title: 'Add New Design Category: Bridal Henna',
    description: 'Proposal to add a dedicated category for bridal henna designs to better serve wedding-focused artists and customers.',
    status: 'active',
    votesFor: 1250,
    votesAgainst: 340,
    endTime: '2024-02-15',
  },
  {
    id: 2,
    title: 'Reduce Marketplace Fees to 2%',
    description: 'Proposal to reduce platform fees from 5% to 2% to attract more artists and increase competitiveness.',
    status: 'active',
    votesFor: 890,
    votesAgainst: 1100,
    endTime: '2024-02-20',
  },
  {
    id: 3,
    title: 'Launch Artist Grant Program',
    description: 'Establish a quarterly grant program to fund emerging henna artists with 10 ETH per quarter.',
    status: 'passed',
    votesFor: 2100,
    votesAgainst: 450,
    endTime: '2024-01-30',
  },
];

export function DAOProposals() {
  const { isConnected } = useAccount();
  const [voting, setVoting] = useState(false);

  const handleVote = async (proposalId: number, choice: 'for' | 'against') => {
    if (!isConnected) {
      alert('Please connect your wallet to vote');
      return;
    }

    setVoting(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setVoting(false);
    alert(`Vote ${choice} recorded for proposal #${proposalId}`);
  };

  return (
    <div className="space-y-6 mt-8">
      {mockProposals.map((proposal) => (
        <div key={proposal.id} className="bg-gray-900 rounded-lg border border-gray-800 p-8">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <h3 className="text-white font-semibold text-xl mb-2">{proposal.title}</h3>
              <p className="text-gray-400 mb-4">{proposal.description}</p>
            </div>
            <span className={`px-3 py-1 rounded text-sm font-semibold ${
              proposal.status === 'active' 
                ? 'bg-green-500 text-white' 
                : proposal.status === 'passed'
                ? 'bg-blue-500 text-white'
                : 'bg-red-500 text-white'
            }`}>
              {proposal.status}
            </span>
          </div>

          <div className="mb-6">
            <div className="flex items-center justify-between text-sm mb-2">
              <span className="text-gray-400">For: {proposal.votesFor}</span>
              <span className="text-gray-400">Against: {proposal.votesAgainst}</span>
            </div>
            <div className="w-full bg-gray-800 rounded-full h-2">
              <div 
                className="bg-green-500 h-2 rounded-full"
                style={{ 
                  width: `${(proposal.votesFor / (proposal.votesFor + proposal.votesAgainst)) * 100}%` 
                }}
              />
            </div>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-gray-500 text-sm">Ends: {proposal.endTime}</span>
            {proposal.status === 'active' && (
              <div className="flex space-x-2">
                <button
                  onClick={() => handleVote(proposal.id, 'for')}
                  disabled={voting || !isConnected}
                  className="bg-green-500 text-white px-6 py-2 rounded-lg hover:bg-green-600 disabled:bg-gray-600 disabled:cursor-not-allowed"
                >
                  Vote For
                </button>
                <button
                  onClick={() => handleVote(proposal.id, 'against')}
                  disabled={voting || !isConnected}
                  className="bg-red-500 text-white px-6 py-2 rounded-lg hover:bg-red-600 disabled:bg-gray-600 disabled:cursor-not-allowed"
                >
                  Vote Against
                </button>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
