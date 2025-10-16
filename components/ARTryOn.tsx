'use client';

import { useState } from 'react';
import { CameraIcon } from '@heroicons/react/24/outline';

const mockDesigns = [
  { id: 1, name: 'Mandala Dream', preview: 'Design 1' },
  { id: 2, name: 'Floral Elegance', preview: 'Design 2' },
  { id: 3, name: 'Geometric Fusion', preview: 'Design 3' },
];

export function ARTryOn() {
  const [selectedDesign, setSelectedDesign] = useState<number | null>(null);
  const [cameraActive, setCameraActive] = useState(false);

  const handleStartCamera = () => {
    setCameraActive(true);
    // In production, this would initialize camera access
  };

  const handleStopCamera = () => {
    setCameraActive(false);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2">
        <div className="bg-gray-900 rounded-lg border border-gray-800 overflow-hidden">
          <div className="bg-gray-800 h-96 lg:h-[600px] flex items-center justify-center relative">
            {!cameraActive ? (
              <div className="text-center">
                <CameraIcon className="h-16 w-16 text-gray-600 mx-auto mb-4" />
                <p className="text-gray-400 mb-4">Camera preview will appear here</p>
                <button
                  onClick={handleStartCamera}
                  className="bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 font-semibold"
                >
                  Start Camera
                </button>
              </div>
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <div className="text-center">
                  <p className="text-white text-lg mb-4">Camera Active - AR Overlay</p>
                  {selectedDesign && (
                    <p className="text-green-500 mb-4">
                      Showing: {mockDesigns.find(d => d.id === selectedDesign)?.name}
                    </p>
                  )}
                  <button
                    onClick={handleStopCamera}
                    className="bg-red-500 text-white px-6 py-3 rounded-lg hover:bg-red-600 font-semibold"
                  >
                    Stop Camera
                  </button>
                </div>
              </div>
            )}
          </div>
          
          {cameraActive && (
            <div className="p-4 bg-black border-t border-gray-800">
              <div className="flex items-center justify-between">
                <button className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600">
                  Take Screenshot
                </button>
                <div className="flex space-x-2">
                  <button className="bg-gray-700 text-white px-4 py-2 rounded-lg hover:bg-gray-600">
                    Adjust Size
                  </button>
                  <button className="bg-gray-700 text-white px-4 py-2 rounded-lg hover:bg-gray-600">
                    Rotate
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-white font-semibold text-lg mb-4">Select Design</h3>
        {mockDesigns.map((design) => (
          <div
            key={design.id}
            onClick={() => setSelectedDesign(design.id)}
            className={`bg-gray-900 rounded-lg border p-4 cursor-pointer transition-colors ${
              selectedDesign === design.id
                ? 'border-green-500'
                : 'border-gray-800 hover:border-gray-700'
            }`}
          >
            <div className="bg-gray-800 h-32 rounded-lg flex items-center justify-center mb-3">
              <span className="text-gray-600">{design.preview}</span>
            </div>
            <h4 className="text-white font-medium">{design.name}</h4>
          </div>
        ))}
      </div>
    </div>
  );
}
