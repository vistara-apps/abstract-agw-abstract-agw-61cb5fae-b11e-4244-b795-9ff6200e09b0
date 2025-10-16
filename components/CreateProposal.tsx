'use client';

import { useState } from 'react';

export function CreateProposal() {
  const [creating, setCreating] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    duration: '7',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreating(true);
    
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setCreating(false);
    alert('Proposal created successfully!');
    setFormData({ title: '', description: '', duration: '7' });
  };

  return (
    <div className="bg-gray-900 rounded-lg border border-gray-800 p-8 mb-8">
      <h2 className="text-2xl font-bold text-white mb-6">Create New Proposal</h2>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-gray-400 text-sm mb-2">Proposal Title</label>
          <input
            type="text"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            className="w-full bg-black text-white px-4 py-3 rounded-lg border border-gray-800 focus:border-green-500 focus:outline-none"
            placeholder="Enter proposal title"
            required
          />
        </div>

        <div>
          <label className="block text-gray-400 text-sm mb-2">Description</label>
          <textarea
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="w-full bg-black text-white px-4 py-3 rounded-lg border border-gray-800 focus:border-green-500 focus:outline-none"
            rows={6}
            placeholder="Describe your proposal in detail..."
            required
          />
        </div>

        <div>
          <label className="block text-gray-400 text-sm mb-2">Voting Duration (days)</label>
          <input
            type="number"
            value={formData.duration}
            onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
            className="w-full bg-black text-white px-4 py-3 rounded-lg border border-gray-800 focus:border-green-500 focus:outline-none"
            min="1"
            max="30"
            required
          />
        </div>

        <button
          type="submit"
          disabled={creating}
          className="w-full bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 font-semibold disabled:bg-gray-600 disabled:cursor-not-allowed"
        >
          {creating ? 'Creating Proposal...' : 'Create Proposal'}
        </button>
      </form>
    </div>
  );
}
