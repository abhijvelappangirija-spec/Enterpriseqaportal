import React, { useState, useMemo } from "react";
import { X, ExternalLink, RefreshCcw } from "lucide-react";
import { StatusCard } from "./StatusCard";
import { FilterBar } from "./FilterBar";
import { TestCaseResultsArray, transformTestData } from "@/lib/utils";
import { Button } from "@/components/ui/button";
//  // Dummy test data for demonstration
//   const dummyTestData = [
//     {
//       id: "1",
//       testcase: "User Login Authentication",
//       result: "SUCCESS",
//       machine: "chrome-ubuntu-01",
//     },
//     {
//       id: "2",
//       testcase: "Product Search Functionality",
//       result: "RUNNING",
//       machine: "firefox-windows-02",
//     },
//     {
//       id: "3",
//       testcase: "Shopping Cart Operations",
//       result: "FAILURE",
//       machine: "safari-macos-03",
//     },
//     {
//       id: "4",
//       testcase: "Payment Gateway Integration",
//       result: "QUEUED",
//       machine: "edge-windows-04",
//     },
//     {
//       id: "5",
//       testcase: "Email Notification System",
//       result: "SUCCESS",
//       machine: "chrome-linux-05",
//     },
//     {
//       id: "6",
//       testcase: "User Profile Management",
//       result: "STOPPED",
//       machine: "firefox-ubuntu-06",
//     },
//     {
//       id: "7",
//       testcase: "Order History Retrieval",
//       result: "RUNNING",
//       machine: "chrome-macos-07",
//     },
//     {
//       id: "8",
//       testcase: "Social Media Integration",
//       result: "FAILURE",
//       machine: "safari-iphone-08",
//     },
//     {
//       id: "9",
//       testcase: "Mobile Responsiveness Test",
//       result: "SUCCESS",
//       machine: "chrome-android-09",
//     },
//     {
//       id: "10",
//       testcase: "Database Connection Pool",
//       result: "QUEUED",
//       machine: "firefox-linux-10",
//     },
//     {
//       id: "11",
//       testcase: "API Rate Limiting",
//       result: "STOPPED",
//       machine: "edge-windows-11",
//     },
//     {
//       id: "12",
//       testcase: "File Upload Validation",
//       result: "SUCCESS",
//       machine: "chrome-ubuntu-12",
//     },
//   ];

interface ExecutionDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  suiteName: string;
  testData: TestCaseResultsArray;
  loading?: boolean;
  onRefresh?: () => void;
}

export const ExecutionDrawer: React.FC<ExecutionDrawerProps> = ({
  isOpen,
  onClose,
  suiteName,
  testData = [],
  loading,
  onRefresh,
}) => {
  const [selectedStatuses, setSelectedStatuses] = useState<string[]>([]);

  // Use dummy data if no real test data is provided
  const displayData = transformTestData(testData);

  // Filter data based on selected statuses
  const filteredData = useMemo(() => {
    if (selectedStatuses.length === 0) {
      return displayData;
    }
    return displayData.filter((test) => selectedStatuses.includes(test.result));
  }, [displayData, selectedStatuses]);

  // Calculate test counts for each status
  const testCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    displayData.forEach((test) => {
      counts[test.result] = (counts[test.result] || 0) + 1;
    });
    return counts;
  }, [displayData]);

  const handleClearFilters = () => {
    setSelectedStatuses([]);
  };

  const handleOpenDetailedView = () => {
    const runId = encodeURIComponent(sessionStorage.getItem("runId"));
    window.open(`/test-suite/${runId}`, "_blank");
  };

  return (
    <>
      {/* Enhanced Overlay with blur effect */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40 transition-all duration-300"
          onClick={onClose}
        />
      )}

      {/* Responsive Drawer */}
      <div
        className={`fixed right-0 top-0 h-full bg-gray-900/95 backdrop-blur-md border-l border-gray-700/50 shadow-2xl transform transition-all duration-300 ease-out z-50 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        } w-full md:w-[40%] lg:w-[35%] xl:w-[30%]`}
      >
        <div className="flex flex-col h-full">
          {/* Enhanced Header */}
          <div className="flex items-center justify-between p-4 sm:p-6 border-b border-gray-700/50 bg-gray-800/50">
            <div className="flex items-center space-x-3 ml-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleOpenDetailedView}
                className="text-gray-400 hover:text-white transition-all duration-200 px-3 py-1.5 rounded-md hover:bg-gray-800/80 text-sm"
              >
                <ExternalLink className="w-4 h-4 mr-2" />
                <span className="font-medium hidden sm:inline">
                  Detailed View
                </span>
              </Button>
              {/* <button
                className="flex items-center space-x-2 text-gray-400 hover:text-white transition-all duration-200 px-3 py-1.5 rounded-md hover:bg-gray-800/80 text-sm"
                onClick={onRefresh}
              >
                <span className="text-sm">🔄</span>
                <span className="font-medium hidden sm:inline">Refresh</span>
              </button> */}
              <Button
                onClick={onRefresh}
                variant="outline"
                size="sm"
                className="bg-gray-700 border-gray-600 text-gray-200 hover:bg-gray-600 hover:text-white"
              >
                <RefreshCcw className="h-4 w-4 mr-1" />
                Refresh
              </Button>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-white transition-all duration-200 p-2 rounded-md hover:bg-gray-800/80 hover:scale-105"
              >
                <X className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
            </div>
          </div>

          <div className="min-w-0 border-gray-700 p-4 border-b">
            <h2 className="text-lg sm:text-xl font-bold text-white truncate">
              Execution Details
            </h2>
            <p className="text-xs sm:text-sm text-gray-400 mt-1 truncate flex flex-row items-center">
              {suiteName}<a href={`https://app.testsigma.com/ui/td/results/${import.meta.env.VITE_TEST_SIGMA_TEST_PLAN_ID}/runs/${sessionStorage.getItem("runId")}`} target="_blank"><ExternalLink className="w-4 h-4 mx-2 cursor-pointer" /></a>
            </p>
            
          </div>

          {/* Filter Bar */}
          {!loading && (
            <FilterBar
              selectedStatuses={selectedStatuses}
              onStatusChange={setSelectedStatuses}
              onClearFilters={handleClearFilters}
              testCounts={testCounts}
            />
          )}

          {/* Enhanced Content with custom scrollbar */}
          {!loading ? (
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-3 sm:space-y-4 scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-gray-800">
              {filteredData.length > 0 ? (
                filteredData.map((test) => (
                  <StatusCard
                    key={test.id}
                    testcase={test.testcase}
                    result={
                      test.result as
                        | "SUCCESS"
                        | "FAILURE"
                        | "RUNNING"
                        | "QUEUED"
                        | "STOPPED"
                    }
                    machine={test.machine}
                  />
                ))
              ) : (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="text-gray-500 mb-2">
                    No tests match the selected filters
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleClearFilters}
                    className="text-blue-400 hover:text-blue-300"
                  >
                    Clear filters to see all tests
                  </Button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex-1 flex items-center justify-center p-6">
              <div className="text-center">
                <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-400 mb-4"></div>
                <div className="text-gray-400 text-sm">
                  Loading test results...
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};
