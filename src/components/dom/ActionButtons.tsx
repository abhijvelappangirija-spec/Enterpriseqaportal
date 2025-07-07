import React from 'react';
import { Hammer, Save } from 'lucide-react';

export const ActionButtons = () => {
  return (
    <div className="fixed bottom-6 right-6 flex items-center space-x-2">
      <div className="text-6xl font-bold text-gray-300 mr-8">
        LOCATE
      </div>
      
      <div className="flex space-x-2">
        <button className="w-12 h-12 bg-blue-600 hover:bg-blue-700 rounded-lg flex items-center justify-center text-white transition-colors">
          <Hammer className="w-6 h-6" />
        </button>
        
        <button className="w-12 h-12 bg-green-600 hover:bg-green-700 rounded-lg flex items-center justify-center text-white transition-colors">
          <Save className="w-6 h-6" />
        </button>
        
        <button className="w-12 h-12 bg-teal-600 hover:bg-teal-700 rounded-lg flex items-center justify-center text-white transition-colors">
          <div className="text-white font-bold text-sm">$</div>
        </button>
        
        <button className="w-12 h-12 bg-green-700 hover:bg-green-800 rounded-lg flex items-center justify-center text-white transition-colors">
          <div className="w-4 h-4 bg-white rounded-sm"></div>
        </button>
      </div>
    </div>
  );
};
