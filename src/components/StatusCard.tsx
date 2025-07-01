
import React from 'react';
import { Check, X, Clock, Loader, Square } from 'lucide-react';

interface StatusCardProps {
  testcase: string;
  result: 'SUCCESS' | 'FAILURE' | 'RUNNING' | 'QUEUED' | 'STOPPED';
  machine: string;
}

export const StatusCard: React.FC<StatusCardProps> = ({
  testcase,
  result,
  machine,
}) => {
  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'SUCCESS':
        return {
          bgColor: 'bg-emerald-950/40 border-emerald-600/50 hover:border-emerald-500/70',
          accentColor: 'bg-emerald-600',
          textColor: 'text-emerald-300',
          icon: <Check className="w-4 h-4 text-white" />,
          resultBg: 'bg-emerald-600',
          glowEffect: 'hover:shadow-emerald-500/20',
        };
      case 'FAILURE':
        return {
          bgColor: 'bg-red-950/40 border-red-600/50 hover:border-red-500/70',
          accentColor: 'bg-red-600',
          textColor: 'text-red-300',
          icon: <X className="w-4 h-4 text-white" />,
          resultBg: 'bg-red-600',
          glowEffect: 'hover:shadow-red-500/20',
        };
      case 'RUNNING':
        return {
          bgColor: 'bg-amber-950/40 border-amber-600/50 hover:border-amber-500/70',
          accentColor: 'bg-amber-600',
          textColor: 'text-amber-300',
          icon: <Loader className="w-4 h-4 text-white animate-spin" />,
          resultBg: 'bg-amber-600',
          glowEffect: 'hover:shadow-amber-500/20',
        };
      case 'QUEUED':
        return {
          bgColor: 'bg-slate-800/60 border-slate-600/50 hover:border-slate-500/70',
          accentColor: 'bg-slate-600',
          textColor: 'text-slate-300',
          icon: <Clock className="w-4 h-4 text-white" />,
          resultBg: 'bg-slate-600',
          glowEffect: 'hover:shadow-slate-500/20',
        };
      case 'STOPPED':
        return {
          bgColor: 'bg-purple-950/40 border-purple-600/50 hover:border-purple-500/70',
          accentColor: 'bg-purple-600',
          textColor: 'text-purple-300',
          icon: <Square className="w-4 h-4 text-white" />,
          resultBg: 'bg-purple-600',
          glowEffect: 'hover:shadow-purple-500/20',
        };
      default:
        return {
          bgColor: 'bg-slate-800/60 border-slate-600/50 hover:border-slate-500/70',
          accentColor: 'bg-slate-600',
          textColor: 'text-slate-300',
          icon: <Clock className="w-4 h-4 text-white" />,
          resultBg: 'bg-slate-600',
          glowEffect: 'hover:shadow-slate-500/20',
        };
    }
  };

  const config = getStatusConfig(result);

  return (
    <div
      className={`group relative rounded-xl border-2 p-4 sm:p-5 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl cursor-pointer ${config.bgColor} ${config.glowEffect}`}
    >
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      
      <div className="relative flex items-start space-x-4">
        {/* Enhanced Status Icon */}
        <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center ${config.accentColor} flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-200`}>
          {config.icon}
        </div>

        {/* Enhanced Content */}
        <div className="flex-1 min-w-0 space-y-3">
          <div className="flex items-start justify-between gap-3">
            <h3 className={`font-semibold text-sm sm:text-base leading-tight ${config.textColor} group-hover:text-white transition-colors duration-200`}>
              {testcase}
            </h3>
          </div>
          
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-medium text-gray-400">Status:</span>
            <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-bold text-white ${config.resultBg} shadow-sm`}>
              {result}
            </span>
          </div>
          
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-gray-400">Machine:</span>
            <span className="text-xs text-gray-300 bg-gray-700/50 px-2 py-1 rounded-md font-mono">
              {machine}
            </span>
          </div>
        </div>
      </div>

      {/* Progress indicator for running tests */}
      {result === 'RUNNING' && (
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-700 rounded-b-xl overflow-hidden">
          <div className="h-full bg-amber-500 animate-pulse"></div>
        </div>
      )}
    </div>
  );
};
