'use client';

import { useState } from 'react';
import { CloudArrowUpIcon } from '@heroicons/react/24/outline';

export function UploadDesign() {
  const [uploading, setUploading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    category: 'template',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setUploading(true);
    
    // Simulate upload
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setUploading(false);
    alert('Design uploaded successfully!');
    setFormData({ title: '', description: '', price: '', category: 'template' });
  };

  return (
    <div className="bg-gray-900 rounded-lg border border-gray-800 p-8 mb-8">
      <h2 className="text-2xl font-bold text-white mb-6">Upload New Design</h2>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-gray-400 text-sm mb-2">Design File</label>
          <div className="border-2 border-dashed border-gray-700 rounded-lg p-8 text-center hover:border-green-500 transition-colors cursor-pointer">
            <CloudArrowUpIcon className="h-12 w-12 text-gray-600 mx-auto mb-4" />
            <p className="text-gray-400 mb-2">Click to upload or drag and drop</p>
            <p className="text-gray-600 text-sm">PNG, JPG, SVG up to 10MB</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-gray-400 text-sm mb-2">Title</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full bg-black text-white px-4 py-3 rounded-lg border border-gray-800 focus:border-green-500 focus:outline-none"
              placeholder="Enter design title"
              required
            />
          </div>

          <div>
            <label className="block text-gray-400 text-sm mb-2">Category</label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-full bg-black text-white px-4 py-3 rounded-lg border border-gray-800 focus:border-green-500 focus:outline-none"
            >
              <option value="template">Template</option>
              <option value="brush">Brush</option>
              <option value="design-pack">Design Pack</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-gray-400 text-sm mb-2">Description</label>
          <textarea
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="w-full bg-black text-white px-4 py-3 rounded-lg border border-gray-800 focus:border-green-500 focus:outline-none"
            rows={4}
            placeholder="Describe your design..."
            required
          />
        </div>

        <div>
          <label className="block text-gray-400 text-sm mb-2">Price (ETH)</label>
          <input
            type="number"
            step="0.001"
            value={formData.price}
            onChange={(e) => setFormData({ ...formData, price: e.target.value })}
            className="w-full bg-black text-white px-4 py-3 rounded-lg border border-gray-800 focus:border-green-500 focus:outline-none"
            placeholder="0.05"
            required
          />
        </div>

        <button
          type="submit"
          disabled={uploading}
          className="w-full bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 font-semibold disabled:bg-gray-600 disabled:cursor-not-allowed"
        >
          {uploading ? 'Uploading...' : 'Upload Design'}
        </button>
      </form>
    </div>
  );
}
