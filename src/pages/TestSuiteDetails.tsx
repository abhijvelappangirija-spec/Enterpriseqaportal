import React, { useState, useMemo, useEffect, useCallback } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  Download,
  RefreshCw,
  Calendar,
  Clock,
  ExternalLink,
} from "lucide-react";
import { FilterBar } from "@/components/FilterBar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { transformTestCaseResults } from "@/lib/utils";

//   // Extended dummy test data with more details
//   const testData = [
//     { id: "1", testcase: "User Login Authentication", result: "SUCCESS", machine: "chrome-ubuntu-01", duration: "2.3s", timestamp: "2025-01-01 14:30:15" },
//     { id: "2", testcase: "Product Search Functionality", result: "RUNNING", machine: "firefox-windows-02", duration: "1.8s", timestamp: "2025-01-01 14:30:18" },
//     { id: "3", testcase: "Shopping Cart Operations", result: "FAILURE", machine: "safari-macos-03", duration: "4.1s", timestamp: "2025-01-01 14:30:22" },
//     { id: "4", testcase: "Payment Gateway Integration", result: "QUEUED", machine: "edge-windows-04", duration: "-", timestamp: "2025-01-01 14:30:25" },
//     { id: "5", testcase: "Email Notification System", result: "SUCCESS", machine: "chrome-linux-05", duration: "3.2s", timestamp: "2025-01-01 14:30:28" },
//     { id: "6", testcase: "User Profile Management", result: "STOPPED", machine: "firefox-ubuntu-06", duration: "1.5s", timestamp: "2025-01-01 14:30:30" },
//     { id: "7", testcase: "Order History Retrieval", result: "RUNNING", machine: "chrome-macos-07", duration: "2.1s", timestamp: "2025-01-01 14:30:33" },
//     { id: "8", testcase: "Social Media Integration", result: "FAILURE", machine: "safari-iphone-08", duration: "5.2s", timestamp: "2025-01-01 14:30:36" },
//     { id: "9", testcase: "Mobile Responsiveness Test", result: "SUCCESS", machine: "chrome-android-09", duration: "1.9s", timestamp: "2025-01-01 14:30:39" },
//     { id: "10", testcase: "Database Connection Pool", result: "QUEUED", machine: "firefox-linux-10", duration: "-", timestamp: "2025-01-01 14:30:42" },
//     { id: "11", testcase: "API Rate Limiting", result: "STOPPED", machine: "edge-windows-11", duration: "0.8s", timestamp: "2025-01-01 14:30:45" },
//     { id: "12", testcase: "File Upload Validation", result: "SUCCESS", machine: "chrome-ubuntu-12", duration: "2.7s", timestamp: "2025-01-01 14:30:48" },
//   ];

const TestSuiteDetails = () => {
  const { runId } = useParams();
  const [suiteName, setSuiteName] = useState(
    decodeURIComponent(runId || "Test Plan")
  );
  const [selectedStatuses, setSelectedStatuses] = useState<string[]>([]);

  const [testData, setTestData] = useState(null);
  const [loading, setLoading] = useState(false);

  const now = new Date();
  const twoHoursAgo = new Date(now.getTime() - 2 * 60 * 60 * 1000);
  const lastRun =
    `${twoHoursAgo.getFullYear()}-${String(twoHoursAgo.getMonth() + 1).padStart(
      2,
      "0"
    )}-${String(twoHoursAgo.getDate()).padStart(2, "0")} ` +
    `${String(twoHoursAgo.getHours()).padStart(2, "0")}:${String(
      twoHoursAgo.getMinutes()
    ).padStart(2, "0")}:${String(twoHoursAgo.getSeconds()).padStart(2, "0")}`;

  const fetchTestCaseResults = useCallback(() => {
    setLoading(true);
    fetch(
      `${
        import.meta.env.VITE_API_BASE_URL
      }/fetchTestCaseResults?executionId=${runId}`
    )
      .then((res) => res.json())
      .then((data) => {
        console.log("Fetched test data:", data);
        const result = transformTestCaseResults(data.testCases);
        setSuiteName(data?.testCases?.[0]?.testSuiteName ?? "Test Plan");
        setTestData(result);
      })
      .catch((err) => console.error("Error fetching data:", err))
      .finally(() => setLoading(false));
  }, [runId]);

  useEffect(() => {
    if (runId) {
      fetchTestCaseResults();
    }
  }, [fetchTestCaseResults, runId]);

  // Filter data based on selected statuses
  const filteredData = useMemo(() => {
    if (selectedStatuses.length === 0) {
      return testData;
    }
    return testData?.filter((test) => selectedStatuses.includes(test.result));
  }, [selectedStatuses, testData]);

  // Calculate test counts and statistics
  const testCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    testData?.forEach((test) => {
      counts[test.result] = (counts[test.result] || 0) + 1;
    });
    return counts;
  }, [testData]);

  const stats = {
    total: testData?.length ?? 0,
    success: testCounts?.SUCCESS ?? 0,
    failure: testCounts?.FAILURE ?? 0,
    running: testCounts?.RUNNING ?? 0,
    queued: testCounts?.QUEUED ?? 0,
    stopped: testCounts?.STOPPED ?? 0,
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
      RUNNING: {
        variant: "default" as const,
        className: "bg-amber-600 hover:bg-amber-600",
      },
      QUEUED: {
        variant: "secondary" as const,
        className: "bg-slate-600 hover:bg-slate-600",
      },
      STOPPED: {
        variant: "default" as const,
        className: "bg-purple-600 hover:bg-purple-600",
      },
    };

    const statusConfig = config[status as keyof typeof config] || config.QUEUED;
    return (
      <Badge variant={statusConfig.variant} className={statusConfig.className}>
        {status}
      </Badge>
    );
  };

  const handleClearFilters = () => {
    setSelectedStatuses([]);
  };

  const handleExport = () => {
    console.log("Exporting test results...");
    // TODO: Implement export functionality
    alert(
      "Export functionality is not implemented yet. It will be available soon."
    );
  };

  const formattedDate = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Header */}
      <div className="border-b border-gray-800 bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link
                to="/"
                className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
                <span>Back to Dashboard</span>
              </Link>
              <div className="h-6 w-px bg-gray-600"></div>
              <div>
                <div className="flex flex-row items-center">
                  <h1 className="text-2xl font-bold text-white">{suiteName}</h1>
                  <a
                    href={`https://app.testsigma.com/ui/td/results/${
                      import.meta.env.VITE_TEST_SIGMA_TEST_PLAN_ID
                    }/runs/${sessionStorage.getItem("runId")}`}
                    target="_blank"
                  >
                    <ExternalLink className="w-4 h-4 mx-2 cursor-pointer" />
                  </a>
                </div>
                <div className="flex items-center space-x-4 mt-1 text-sm text-gray-400">
                  <div className="flex items-center space-x-1">
                    <Calendar className="w-4 h-4" />
                    <span>{formattedDate}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="w-4 h-4" />
                    <span>{lastRun}</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-3 text-black">
              <Button variant="outline" size="sm" onClick={handleExport}>
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  fetchTestCaseResults();
                  setTestData(null);
                }}
              >
                <RefreshCw className="w-4 h-4 mr-2" />
                Refresh
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Statistics Cards */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-8">
          <Card className="bg-gray-900/50 border-gray-700">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-white">{stats.total}</div>
              <div className="text-sm text-gray-400">Total</div>
            </CardContent>
          </Card>
          <Card className="bg-gray-900/50 border-gray-700">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-emerald-400">
                {stats.success}
              </div>
              <div className="text-sm text-gray-400">Success</div>
            </CardContent>
          </Card>
          <Card className="bg-gray-900/50 border-gray-700">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-red-400">
                {stats.failure}
              </div>
              <div className="text-sm text-gray-400">Failure</div>
            </CardContent>
          </Card>
          <Card className="bg-gray-900/50 border-gray-700">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-amber-400">
                {stats.running}
              </div>
              <div className="text-sm text-gray-400">Running</div>
            </CardContent>
          </Card>
          <Card className="bg-gray-900/50 border-gray-700">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-slate-400">
                {stats.queued}
              </div>
              <div className="text-sm text-gray-400">Queued</div>
            </CardContent>
          </Card>
          <Card className="bg-gray-900/50 border-gray-700">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-purple-400">
                {stats.stopped}
              </div>
              <div className="text-sm text-gray-400">Stopped</div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="bg-gray-900/50 border-gray-700 mb-6">
          <FilterBar
            selectedStatuses={selectedStatuses}
            onStatusChange={setSelectedStatuses}
            onClearFilters={handleClearFilters}
            testCounts={testCounts}
          />
        </Card>

        {/* Test Results Table */}
        <Card className="bg-gray-900/50 border-gray-700">
          <CardHeader>
            <CardTitle className="text-white">Test Results</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow className="border-gray-700">
                  <TableHead className="text-gray-400">Testcase Id</TableHead>
                  <TableHead className="text-gray-400">Test Case</TableHead>
                  <TableHead className="text-gray-400">Status</TableHead>
                  <TableHead className="text-gray-400">Machine</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredData?.length > 0 ? (
                  filteredData?.map((test) => (
                    <TableRow
                      key={test.id}
                      className="border-gray-700 hover:bg-gray-800/50"
                    >
                      <TableCell className="text-gray-300">
                        {test.testcaseId}
                      </TableCell>
                      <TableCell className="text-white font-medium">
                        {test.testcase}
                      </TableCell>
                      <TableCell>{getStatusBadge(test.result)}</TableCell>
                      <TableCell className="text-gray-300 font-mono text-sm">
                        {test.machine}
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center py-12">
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
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default TestSuiteDetails;
