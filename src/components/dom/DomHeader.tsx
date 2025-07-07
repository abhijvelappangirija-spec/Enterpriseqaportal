
import React from 'react';
import { Menu, Home, Square, User, ChevronDown } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../ui/dropdown-menu';

export const DomHeader = () => {
  return (
    <header className="bg-black text-white h-12 flex items-center justify-between px-4">
      {/* Left side - Menu and dropdowns */}
      <div className="flex items-center space-x-4">
        <Menu className="w-5 h-5 cursor-pointer" />
        
        <DropdownMenu>
          <DropdownMenuTrigger className="flex items-center space-x-1 text-sm hover:bg-gray-800 px-2 py-1 rounded">
            <span>DQA2 - SIF</span>
            <ChevronDown className="w-3 h-3" />
          </DropdownMenuTrigger>
          <DropdownMenuContent className="bg-white text-black border border-gray-300">
            <DropdownMenuItem>DQA2 - SIF</DropdownMenuItem>
            <DropdownMenuItem>Other Option</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <div className="text-sm">3259</div>

        <DropdownMenu>
          <DropdownMenuTrigger className="flex items-center space-x-1 text-sm hover:bg-gray-800 px-2 py-1 rounded">
            <span>WHBM</span>
            <ChevronDown className="w-3 h-3" />
          </DropdownMenuTrigger>
          <DropdownMenuContent className="bg-white text-black border border-gray-300">
            <DropdownMenuItem>WHBM</DropdownMenuItem>
            <DropdownMenuItem>Other Location</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Right side - Icons */}
      <div className="flex items-center space-x-3">
        <Home className="w-5 h-5 cursor-pointer hover:text-gray-300" />
        <Square className="w-5 h-5 cursor-pointer hover:text-gray-300" />
        <Square className="w-5 h-5 cursor-pointer hover:text-gray-300" />
        <User className="w-5 h-5 cursor-pointer hover:text-gray-300" />
      </div>
    </header>
  );
};
