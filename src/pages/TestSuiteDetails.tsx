import React, {
  useState,
  useMemo,
  useCallback,
  useEffect,
  useRef,
} from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Download, RefreshCw, Calendar, Clock } from "lucide-react";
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
import TestCaseDetailsModal from "@/components/TestCaseDetailsModal";
import CenteredLoader from "@/components/CenteredLoader";
import { transformTestCaseResults } from "@/lib/utils";

const TestSuiteDetails = () => {
  const { runId } = useParams();
  const [suiteName, setSuiteName] = useState(
    decodeURIComponent(runId || "Test Plan")
  );
  const [selectedStatuses, setSelectedStatuses] = useState<string[]>([]);
  const [selectedTestCase, setSelectedTestCase] = useState<{
    runId: string;
    testCaseResultId: string;
    testcase?: string;
  } | null>(null);
  const [testCaseResult, setTestCaseResult] = useState(null);
  const [testSteps, setTestSteps] = useState(null);
  const [isTestsCompleted, setIsTestsCompleted] = useState(false);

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
        // console.log("Fetched test data:", data);
        const result = transformTestCaseResults(data.testCases);
        setIsTestsCompleted(data.status === "STATUS_COMPLETED");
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
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Filter data based on selected statuses
  const filteredData = useMemo(() => {
    if (selectedStatuses?.length === 0) {
      return testData;
    }
    return testData?.filter((test) => selectedStatuses.includes(test?.result));
  }, [selectedStatuses, testData]);

  // Calculate test counts and statistics
  const testCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    testData?.forEach((test) => {
      counts[test.result] = (counts[test?.result] || 0) + 1;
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
    // console.log("Exporting test results...");
    alert(
      "Export functionality is not implemented yet. It will be available soon."
    );
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      fetchTestCaseResults();
    } finally {
      setIsRefreshing(false);
    }
  };

  const fetchData = async (url, onSuccess, onError = console.error) => {
    try {
      const response = await fetch(url, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const data = await response.json();
      onSuccess(data);
    } catch (error) {
      onError(`Error fetching data from ${url}: ${error}`);
    }
  };

  const handleTestCaseClick = async (
    runId: string,
    testCaseResultId: string,
    testcase: string
  ) => {
    // console.log("Selected Test Case:", runId, testCaseResultId);
    try {
      setIsRefreshing(true);
      const stepsUrl = `https://gcs-vercel-api.vercel.app/api/fetchTestCaseStepResults?executionId=${runId}&testCaseResultId=${testCaseResultId}`;
      const detailsUrl = `https://gcs-vercel-api.vercel.app/api/fetchTestCaseDetails?executionId=${runId}&testCaseResultId=${testCaseResultId}`;
      await fetchData(detailsUrl, (data) => {
        // console.log("Test Case Details:", data);
        setTestCaseResult(data);
      });
      await fetchData(stepsUrl, (data) => {
        // console.log("### Response Data:", data);
        setTestSteps(data);
        setSelectedTestCase({ runId, testCaseResultId, testcase });
      });
    } catch (error) {
      console.error("Error fetching test case data:", error);
      alert("Failed to fetch test case details. Please try again later.");
    } finally {
      setIsRefreshing(false);
    }
  };

  const handleCloseModal = () => {
    setSelectedTestCase(null);
  };

  const handleModalRefresh = async (
    testCaseResultId: string,
    testcase: string
  ) => {
    // console.log("Refreshing modal data...");
    try {
      setIsRefreshing(true);
      const stepsUrl = `https://gcs-vercel-api.vercel.app/api/fetchTestCaseStepResults?executionId=${runId}&testCaseResultId=${testCaseResultId}`;
      const detailsUrl = `https://gcs-vercel-api.vercel.app/api/fetchTestCaseDetails?executionId=${runId}&testCaseResultId=${testCaseResultId}`;
      await fetchData(detailsUrl, (data) => {
        // console.log("Test Case Details:", data);
        setTestCaseResult(data);
      });
      await fetchData(stepsUrl, (data) => {
        // console.log("Response Data:", data);
        setTestSteps(data);
        setSelectedTestCase({ runId, testCaseResultId, testcase });
      });
    } catch (error) {
      console.error("Error fetching test case data:", error);
      alert("Failed to fetch test case details. Please try again later.");
    } finally {
      setIsRefreshing(false);
    }
  };

  const formattedDate = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  const intervalRef = useRef(null);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      if (isTestsCompleted) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
        // console.log("Test completed — stopping interval");
      } else {
        fetchTestCaseResults();
      }
    }, 30000);

    if (isTestsCompleted) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
      // console.log("Test completed — stopping interval");
    }

    return () => clearInterval(intervalRef.current);
  }, [fetchTestCaseResults, isTestsCompleted]);

  return (
    <>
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
                  <h1 className="text-2xl font-bold text-white">{suiteName}</h1>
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
                  onClick={handleRefresh}
                  disabled={isRefreshing}
                >
                  <RefreshCw
                    className={`w-4 h-4 mr-2 ${
                      isRefreshing ? "animate-spin" : ""
                    }`}
                  />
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
                <div className="text-2xl font-bold text-white">
                  {stats.total}
                </div>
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
                        className={
                          "border-gray-700 hover:bg-gray-800/50 cursor-pointer" +
                          " " +
                          ((test?.result === "QUEUED" || test?.result === "STOPPED")
                            ? "cursor-not-allowed"
                            : "")
                        }
                        onClick={() =>
                          !(test?.result === "QUEUED" || test?.result === "STOPPED") &&
                          handleTestCaseClick(
                            runId,
                            test?.testCaseResultId,
                            test?.testcase
                          )
                        }
                      >
                        <TableCell className="text-gray-300">
                          {test.testcaseId}
                        </TableCell>
                        <TableCell className="text-white font-medium">
                          {test?.testcase}
                        </TableCell>
                        <TableCell>{getStatusBadge(test?.result)}</TableCell>
                        <TableCell className="text-gray-300 font-mono text-sm">
                          {test?.machine}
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

        {/* Test Case Details Modal */}
        {selectedTestCase && (
          <TestCaseDetailsModal
            isOpen={!!selectedTestCase}
            testCaseName={selectedTestCase.testcase}
            onClose={handleCloseModal}
            testCaseResult={testCaseResult}
            testSteps={testSteps}
            onRefresh={handleModalRefresh}
            isCompleted={!!testCaseResult.endTime}
          />
        )}
      </div>

      {isRefreshing && (
        <CenteredLoader
          message={
            selectedTestCase
              ? "Fetching selected testcase..."
              : "Refreshing test suite data..."
          }
        />
      )}
    </>
  );
};

export default TestSuiteDetails;
