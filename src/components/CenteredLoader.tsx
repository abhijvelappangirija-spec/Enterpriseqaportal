
import React from 'react';
import { Loader } from 'lucide-react';

interface CenteredLoaderProps {
  message?: string;
  size?: 'sm' | 'md' | 'lg';
}

const CenteredLoader = ({ message = 'Loading...', size = 'md' }: CenteredLoaderProps) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12'
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[500] flex items-center justify-center">
      <div className="bg-gray-900 rounded-lg border border-gray-700 p-8 flex flex-col items-center space-y-4 min-w-[200px]">
        <Loader className={`${sizeClasses[size]} text-blue-400 animate-spin`} />
        <p className="text-white text-sm font-medium">{message}</p>
      </div>
    </div>
  );
};

export default CenteredLoader;
