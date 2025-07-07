
import React from 'react';
import { Search } from 'lucide-react';

const sidebarItems = [
  { id: 1, title: 'Sales Orders', active: true },
  { id: 2, title: 'Store Orders', active: false },
  { id: 3, title: 'Inventory by ...', active: false },
  { id: 4, title: 'Adjust On Han...', active: false },
];

export const DomSidebar = () => {
  return (
    <div className="w-48 bg-slate-800 text-white flex flex-col min-h-screen">

      {/* Navigation Items */}
      <div className="flex-1 py-4">
        {sidebarItems.map((item) => (
          <div
            key={item.id}
            className={`flex items-center px-4 py-3 mx-2 rounded-lg cursor-pointer transition-colors ${
              item.active 
                ? 'bg-blue-600 text-white' 
                : 'text-slate-300 hover:bg-slate-700 hover:text-white'
            }`}
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-400 to-blue-500 flex items-center justify-center mr-3">
              <Search className="w-4 h-4 text-white" />
            </div>
            <span className="text-sm font-medium truncate">{item.title}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
