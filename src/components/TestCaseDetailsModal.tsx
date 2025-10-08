/* eslint-disable @typescript-eslint/no-explicit-any */

import React, { useEffect, useRef, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Check,
  X,
  SkipForward,
  Square,
  Ban,
  HelpCircle,
  Clock,
  Calendar,
  RefreshCw,
  Play,
} from "lucide-react";
import TestStepsPieChart from "./TestStepsPieChart.tsx";
import CenteredLoader from "./CenteredLoader";
import { Tooltip, TooltipContent, TooltipTrigger } from "./ui/tooltip.tsx";
import VideoModal from "./VideoModal.tsx";

interface TestCaseDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  testSteps: any;
  testCaseResult: any;
  onRefresh?: (testCaseResultId: string, testcase: string) => void;
  testCaseName?: string;
  isCompleted?: boolean;
}

const TestCaseDetailsModal = ({
  isOpen,
  onClose,
  testSteps: testCaseSteps,
  testCaseResult = {},
  onRefresh,
  testCaseName = "",
  isCompleted,
}: TestCaseDetailsModalProps) => {
  const [isRefreshing, setIsRefreshing] = useState(false);

  const testSteps = testCaseSteps.content;

  // console.log("### testSteps", testSteps);
  // console.log("### testCaseResult", testCaseResult);
  const videoUrl = {
    "CC BOPIS Checkout": "/videos/CC_BOPIS_Checkout.mp4",
    "CC STH Checkout": "/videos/CC_STH_Checkout.mp4",
    "TS_E2E_001 - 1 STH CC": "/videos/TS_E2E_001.mp4",
    "TS_E2E_002": "/videos/TS_E2E_002.mp4",
    "TS_E2E_003 - BOPIS , coupon, paypal": "/videos/TS_E2E_003.mp4",
    "TS_E2E_005 - 2 STH, GC, Cancel 1 STH(SFSC), Ship 1 STH": "/videos/TS_E2E_005.mp4",
    "BORIS Checkout": "/videos/BORIS_Checkout.mp4",
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "SUCCESS":
        return <Check className="w-4 h-4 text-emerald-500" />;
      case "FAILURE":
        return <X className="w-4 h-4 text-red-500" />;
      case "SKIPPED":
        return <SkipForward className="w-4 h-4 text-gray-500" />;
      case "STOPPED":
        return <Square className="w-4 h-4 text-amber-500" />;
      case "NOT_EXECUTED":
        return <Ban className="w-4 h-4 text-gray-400" />;
      default:
        return <HelpCircle className="w-4 h-4 text-gray-600" />;
    }
  };

  const getStatusBadge = (status: string) => {
    const config = {
      SUCCESS: {
        variant: "default" as const,
        className: "bg-emerald-600 hover:bg-emerald-600",
      },
      FAILURE: {
        variant: "destructive" as const,
        className: "bg-red-600 hover:bg-red-600",
      },
      SKIPPED: {
        variant: "secondary" as const,
        className: "bg-gray-600 hover:bg-gray-600",
      },
      STOPPED: {
        variant: "default" as const,
        className: "bg-amber-600 hover:bg-amber-600",
      },
      NOT_EXECUTED: {
        variant: "secondary" as const,
        className: "bg-gray-500 hover:bg-gray-500",
      },
    };

    const statusConfig =
      config[status as keyof typeof config] || config.NOT_EXECUTED;
    return (
      <Badge variant={statusConfig.variant} className={statusConfig.className}>
        {status}
      </Badge>
    );
  };

  const formatDuration = (milliseconds: number) => {
    if (milliseconds < 1000) {
      return `${milliseconds}ms`;
    }
    return `${(milliseconds / 1000).toFixed(1)}s`;
  };

  const formatTimestamp = (timestamp: string) => {
    return new Date(timestamp).toLocaleString();
  };

  const handleRefresh = async () => {
    try {
      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 500));

      // Call parent refresh handler if provided
      if (onRefresh) {
        onRefresh(testCaseResult.id, testCaseName);
      }

      // console.log("Refreshing test case data...");
    } finally {
      setIsRefreshing(false);
    }
  };

  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

  const handleVideoClick = () => {
    setIsVideoModalOpen(true);
  };

  const handleVideoModalClose = () => {
    setIsVideoModalOpen(false);
  };

  return (
    <>
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="max-w-6xl max-h-[90vh] overflow-hidden flex flex-col bg-gray-900 border-gray-700 text-white">
          <DialogHeader className="pb-4 border-b border-gray-700">
            <DialogTitle className="text-xl font-bold text-white flex items-center justify-between pr-8">
              <div className="flex items-center space-x-3 flex-1 min-w-0">
                <span className="truncate">{testCaseName}</span>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handleVideoClick}
                      className="p-1 h-auto text-blue-400 hover:text-blue-300 hover:bg-blue-400/10"
                    >
                      <Play className="w-5 h-5" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent side="right" className="max-w-xs font-medium text-black">
                    <p>Click to view the result video</p>
                  </TooltipContent>
                </Tooltip>
              </div>
              <div className="flex items-center space-x-3 flex-shrink-0 text-black">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleRefresh}
                  disabled={isRefreshing}
                  className="border-gray-600 hover:bg-gray-500"
                >
                  <RefreshCw
                    className={`w-4 h-4 mr-2 ${
                      isRefreshing ? "animate-spin" : ""
                    }`}
                  />
                  Refresh
                </Button>
                {getStatusBadge(testCaseResult.metrics.result)}
              </div>
            </DialogTitle>
          </DialogHeader>

          <div className="flex-1 overflow-y-auto space-y-6 py-4">
            {/* Test Case Summary */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="bg-gray-800 border-gray-700">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-2 text-sm text-gray-400 mb-1">
                    <Calendar className="w-4 h-4" />
                    <span>Started</span>
                  </div>
                  <div className="text-white font-medium">
                    {formatTimestamp(testCaseResult.startTime)}
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gray-800 border-gray-700">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-2 text-sm text-gray-400 mb-1">
                    <Clock className="w-4 h-4" />
                    <span>Duration</span>
                  </div>
                  <div className="text-white font-medium">
                    {formatDuration(testCaseResult.metrics.duration)}
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gray-800 border-gray-700">
                <CardContent className="p-4">
                  <div className="text-sm text-gray-400 mb-1">Total Steps</div>
                  <div className="text-white font-medium text-2xl">
                    {testCaseResult.metrics.totalCount}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Enhanced Steps Summary with Pie Chart */}
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Test Steps Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Statistics */}
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-gray-700/50 rounded-lg p-4 text-center">
                        <div className="text-2xl font-bold text-emerald-400">
                          {testCaseResult.metrics.passedCount}
                        </div>
                        <div className="text-sm text-gray-400">Passed</div>
                      </div>
                      <div className="bg-gray-700/50 rounded-lg p-4 text-center">
                        <div className="text-2xl font-bold text-red-400">
                          {testCaseResult.metrics.failedCount}
                        </div>
                        <div className="text-sm text-gray-400">Failed</div>
                      </div>
                      <div className="bg-gray-700/50 rounded-lg p-4 text-center">
                        <div className="text-2xl font-bold text-gray-400">
                          {testCaseResult.metrics.skippedCount}
                        </div>
                        <div className="text-sm text-gray-400">Skipped</div>
                      </div>
                      <div className="bg-gray-700/50 rounded-lg p-4 text-center">
                        <div className="text-2xl font-bold text-amber-400">
                          {testCaseResult.metrics.stoppedCount}
                        </div>
                        <div className="text-sm text-gray-400">Stopped</div>
                      </div>
                    </div>
                    <div className="bg-gray-700/50 rounded-lg p-4 text-center">
                      <div className="text-xl font-bold text-gray-500">
                        {testCaseResult.metrics.notExecutedCount}
                      </div>
                      <div className="text-sm text-gray-400">Not Executed</div>
                    </div>
                  </div>

                  {/* Pie Chart */}
                  <div className="flex items-center justify-center">
                    <TestStepsPieChart
                      passedCount={testCaseResult.metrics.passedCount}
                      failedCount={testCaseResult.metrics.failedCount}
                      skippedCount={testCaseResult.metrics.skippedCount}
                      stoppedCount={testCaseResult.metrics.stoppedCount}
                      notExecutedCount={testCaseResult.metrics.notExecutedCount}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Test Steps */}
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Test Steps</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="space-y-0">
                  {testSteps?.map((step, index) => (
                    <div
                      key={step.id}
                      className="border-b border-gray-700 last:border-b-0"
                    >
                      <div className="p-4 hover:bg-gray-800/50 transition-colors">
                        <div className="flex items-start space-x-3">
                          <div className="flex-shrink-0 mt-1">
                            {getStatusIcon(step.result)}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between mb-2">
                              <div className="text-sm text-gray-400">
                                Step {index + 1}
                              </div>
                              <div className="flex items-center space-x-2">
                                <span className="text-xs text-gray-500">
                                  {formatDuration(step.duration)}
                                </span>
                                {getStatusBadge(step.result)}
                              </div>
                            </div>
                            <div className="text-white font-medium mb-1">
                              {step.action}
                            </div>
                            <div className="text-sm text-gray-400">
                              {step.message}
                            </div>
                            {step.testDataDetails &&
                              Object.keys(step.testDataDetails).length > 0 && (
                                <div className="mt-2 p-2 bg-gray-700 rounded text-xs text-gray-300">
                                  <strong>Test Data:</strong>{" "}
                                  {JSON.stringify(
                                    step.testDataDetails,
                                    null,
                                    2
                                  )}
                                </div>
                              )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </DialogContent>
      </Dialog>

      {/* Video Modal */}
      <VideoModal
        isOpen={isVideoModalOpen}
        onClose={handleVideoModalClose}
        videoUrl={videoUrl?.[testCaseName] ?? ""}
        testCaseName={testCaseName}
      />
      {isRefreshing && (
        <CenteredLoader message="Refreshing test case data..." />
      )}
    </>
  );
};

export default TestCaseDetailsModal;
