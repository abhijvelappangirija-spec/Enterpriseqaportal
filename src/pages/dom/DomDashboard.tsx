
import { ActionButtons } from '@/components/dom/ActionButtons';
import { DomHeader } from '@/components/dom/DomHeader';
import { DomSidebar } from '@/components/dom/DomSidebar';
import { MainContent } from '@/components/dom/MainContent';
import React from 'react';

const DomDashboard = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      <DomHeader />
      <div className="flex flex-1">
        <DomSidebar />
        <div className="flex-1 flex flex-col">
          <MainContent />
          <ActionButtons />
        </div>
      </div>
    </div>
  );
};

export default DomDashboard;
