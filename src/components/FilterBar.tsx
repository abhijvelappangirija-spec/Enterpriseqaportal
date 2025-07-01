
import React from 'react';
import { Filter, X } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface FilterBarProps {
  selectedStatuses: string[];
  onStatusChange: (statuses: string[]) => void;
  onClearFilters: () => void;
  testCounts: Record<string, number>;
}

const statusOptions = [
  { value: 'SUCCESS', label: 'Success', color: 'bg-emerald-600' },
  { value: 'FAILURE', label: 'Failure', color: 'bg-red-600' },
  { value: 'RUNNING', label: 'Running', color: 'bg-amber-600' },
  { value: 'QUEUED', label: 'Queued', color: 'bg-slate-600' },
  { value: 'STOPPED', label: 'Stopped', color: 'bg-purple-600' },
];

export const FilterBar: React.FC<FilterBarProps> = ({
  selectedStatuses,
  onStatusChange,
  onClearFilters,
  testCounts,
}) => {
  const handleStatusToggle = (status: string) => {
    if (selectedStatuses.includes(status)) {
      onStatusChange(selectedStatuses.filter(s => s !== status));
    } else {
      onStatusChange([...selectedStatuses, status]);
    }
  };

  const hasActiveFilters = selectedStatuses.length > 0;

  return (
    <div className="border-b border-gray-700/50 p-4 space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Filter className="w-4 h-4 text-gray-400" />
          <span className="text-sm font-medium text-gray-300">Filter by Status</span>
        </div>
        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearFilters}
            className="text-gray-400 hover:text-white h-6 px-2"
          >
            Clear all
          </Button>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        {statusOptions.map((option) => {
          const isSelected = selectedStatuses.includes(option.value);
          const count = testCounts[option.value] || 0;
          
          return (
            <button
              key={option.value}
              onClick={() => handleStatusToggle(option.value)}
              className={`flex items-center space-x-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
                isSelected
                  ? `${option.color} text-white shadow-md`
                  : 'bg-gray-800/50 text-gray-400 hover:bg-gray-700/50 hover:text-gray-300'
              }`}
            >
              <span>{option.label}</span>
              <Badge variant="secondary" className="bg-white/20 text-xs px-1.5 py-0.5 min-w-[20px] text-center">
                {count}
              </Badge>
            </button>
          );
        })}
      </div>

      {hasActiveFilters && (
        <div className="flex items-center space-x-2">
          <span className="text-xs text-gray-400">Active filters:</span>
          <div className="flex flex-wrap gap-1">
            {selectedStatuses.map((status) => {
              const option = statusOptions.find(opt => opt.value === status);
              return (
                <Badge
                  key={status}
                  variant="outline"
                  className="flex items-center space-x-1 text-xs bg-gray-800/50 border-gray-600"
                >
                  <span>{option?.label}</span>
                  <button
                    onClick={() => handleStatusToggle(status)}
                    className="ml-1 hover:bg-gray-600 rounded-full p-0.5"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </Badge>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
