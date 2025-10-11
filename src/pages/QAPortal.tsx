import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Play,
  Activity,
  Zap,
  Eye,
  Workflow,
  Route,
  Shield,
  Globe,
  Smartphone,
  Bug,
  Gauge,
  GaugeCircle,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { ExecutionDrawer } from "@/components/ExecutionDrawer";
import { Header } from "@/components/Header";
import AIChatSidebar from "@/components/AIChatSidebar";

const QAPortal = () => {
  const navigate = useNavigate();
  const [selectedBrand, setSelectedBrand] = useState("whbm");
  const [selectedEnvironment, setSelectedEnvironment] = useState("qa-2");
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

  const testSuites = {
    "e2e-test-suite": {
      key: "e2e-test-suite",
      title: "End-to-End Test Suite",
      description: "Run comprehensive regression tests across all features",
      icon: Route,
      status: "Ready",
      lastRun,
    },
    "regression-test-suite": {
      key: "regression-test-suite",
      title: "Regression Test Suite",
      description: "Ensures core features and critical flows remain stable",
      icon: Zap, // ⚡ Zap implies speed and essential checks
      status: "Ready",
      lastRun: "2024-12-30 14:30:00",
    },
    "accessibility-test-suite": {
      key: "accessibility-test-suite",
      title: "Accessibility Test Suite",
      description:
        "Validates UI compliance with accessibility standards (WCAG)",
      icon: Eye, // 👁 Eye represents visibility and accessibility
      status: "Ready",
      lastRun: "2024-12-30 10:15:00",
    },
    "load-test-test-suite": {
      key: "load-test-test-suite",
      title: "Load Test Suite",
      description: "Tests application performance under high traffic or load",
      icon: GaugeCircle, // ⏱️ GaugeCircle symbolizes performance/load
      status: "Ready",
      lastRun: "2024-12-28 15:45:00",
    },
  };
  const [suites, setSuites] = useState(testSuites);

  const handleTriggerTest = async (key: string) => {
    // console.log(`Triggering ${key}`);

    // Only the regression test suite has actual functionality
    if (key !== "e2e-test-suite") {
      return;
    }

    // Test triggering logic would go here
    const now = new Date();
    const lastRun =
      `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(
        2,
        "0"
      )}-${String(now.getDate()).padStart(2, "0")} ` +
      `${String(now.getHours()).padStart(2, "0")}:${String(
        now.getMinutes()
      ).padStart(2, "0")}:${String(now.getSeconds()).padStart(2, "0")}`;

    setSuites((prevSuites) => ({
      ...prevSuites,
      [key]: {
        ...prevSuites[key],
        status: "Running",
        lastRun,
      },
    }));

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/triggerTestPlan`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            testPlanId: import.meta.env.VITE_TEST_SIGMA_TEST_PLAN_ID,
            environmentId: import.meta.env.VITE_TEST_SIGMA_ENV_ID,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        // console.log("Success:", data);
        const runId = data.id;
        if (sessionStorage.getItem("runId")) {
          sessionStorage.removeItem("runId");
        }
        sessionStorage.setItem("runId", runId);
        setSuites((prevSuites) => ({
          ...prevSuites,
          [key]: {
            ...prevSuites[key],
            status: "Triggered",
          },
        }));

        setTimeout(() => {
          setSuites((prevSuites) => ({
            ...prevSuites,
            [key]: {
              ...prevSuites[key],
              status: "Ready",
            },
          }));
        }, 2500);
      } else {
        console.error("Error:", data);
      }
    } catch (error) {
      console.error("Request failed:", error);
    }
  };

  const [open, setOpen] = useState(false);
  const [testData, setTestData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);

  const fetchTestCaseResults = () => {
    setLoading(true);
    fetch(
      `${
        import.meta.env.VITE_API_BASE_URL
      }/fetchTestCaseResults?executionId=${sessionStorage.getItem("runId")}`
    ) // Replace with your real API endpoint
      .then((res) => res.json())
      .then((data) => setTestData(data))
      .catch((err) => console.error("Error fetching data:", err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    if (open) {
      fetchTestCaseResults();
    }
  }, [open]);

  // console.log("# Data fetched:", testData);

  return (
    <div className="min-h-screen bg-gray-950">
      <Header selectedBrand={selectedBrand} onToggleChat={() => setIsChatOpen(true)} />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8">
        <div className="mb-6 sm:mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                Testing Suites
              </h2>
              <p className="text-sm sm:text-base text-gray-400">
                Trigger and manage your automated testing workflows
              </p>
            </div>
            <div className="flex gap-2">
              <Button 
                onClick={() => navigate('/planning')}
                className="bg-green-600 hover:bg-green-700 text-white transition-colors duration-200"
              >
                Release Planning
              </Button>
              <Button 
                onClick={() => navigate('/dashboard')}
                className="bg-blue-600 hover:bg-blue-700 text-white transition-colors duration-200"
              >
                View QA Dashboard
              </Button>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="mb-6 flex flex-col sm:flex-row gap-4">
          <div className="w-full sm:w-48">
            <Select value={selectedBrand} onValueChange={setSelectedBrand}>
              <SelectTrigger className="bg-gray-800 border-gray-700 text-white hover:bg-gray-700 transition-colors">
                <SelectValue placeholder="Select Brand" />
              </SelectTrigger>
              <SelectContent className="bg-gray-800 border-gray-700 text-white">
                <SelectItem value="chicos" className="hover:bg-gray-700">
                  Chicos
                </SelectItem>
                <SelectItem value="whbm" className="hover:bg-gray-700">
                  WHBM
                </SelectItem>
                <SelectItem value="soma" className="hover:bg-gray-700">
                  Soma
                </SelectItem>
                <SelectItem value="lb" className="hover:bg-gray-700">
                  Lane Bryant
                </SelectItem>
                <SelectItem value="haven" className="hover:bg-gray-700">
                  Haven
                </SelectItem>
                <SelectItem value="talbots" className="hover:bg-gray-700">
                  Talbots
                </SelectItem>
                <SelectItem value="loft" className="hover:bg-gray-700">
                  Loft
                </SelectItem>
                <SelectItem value="anntaylor" className="hover:bg-gray-700">
                  Ann Taylor
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="w-full sm:w-48">
            <Select
              value={selectedEnvironment}
              onValueChange={setSelectedEnvironment}
            >
              <SelectTrigger className="bg-gray-800 border-gray-700 text-white hover:bg-gray-700 transition-colors">
                <SelectValue placeholder="Select Environment" />
              </SelectTrigger>
              <SelectContent className="bg-gray-800 border-gray-700 text-white">
                <SelectItem value="dev" className="hover:bg-gray-700">
                  Dev
                </SelectItem>
                <SelectItem value="qa-1" className="hover:bg-gray-700">
                  QA-1
                </SelectItem>
                <SelectItem value="qa-2" className="hover:bg-gray-700">
                  QA-2
                </SelectItem>
                <SelectItem value="pre-prod" className="hover:bg-gray-700">
                  Pre-Prod
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {Object.values(suites).map((suite) => {
            const IconComponent = suite.icon;
            return (
              <Card
                key={suite.title}
                className="bg-gray-800 border-gray-700 hover:bg-gray-750 hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <IconComponent className="h-6 w-6 sm:h-8 sm:w-8 text-blue-400" />
                    <Badge
                      variant={
                        suite.status === "Running" ? "default" : "secondary"
                      }
                      className={
                        suite.status === "Running"
                          ? "bg-yellow-600 text-yellow-100 hover:bg-yellow-700"
                          : suite.status === "Triggered"
                          ? "bg-green-600 text-green-100 hover:bg-green-700"
                          : "bg-gray-600 text-gray-100 hover:bg-gray-700"
                      }
                    >
                      {suite.status}
                    </Badge>
                  </div>
                  <CardTitle className="text-lg sm:text-xl text-white">
                    {suite.title}
                  </CardTitle>
                  <CardDescription className="text-sm text-gray-400">
                    {suite.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="space-y-3 sm:space-y-4">
                    <div className="text-xs sm:text-sm text-gray-400">
                      Last run: {suite.lastRun}
                    </div>
                    <Button
                      className="bg-blue-600 hover:bg-blue-700 text-white w-full transition-colors duration-200 text-sm"
                      onClick={() => handleTriggerTest(suite.key)}
                      disabled={
                        suite.status === "Running" ||
                        suite.status === "Triggered"
                      }
                    >
                      <Play className="h-4 w-4 mr-2" />
                      {suite.status === "Running"
                        ? "Running..."
                        : "Trigger Test"}
                    </Button>
                    {sessionStorage.getItem("runId") &&
                      suite.key === "e2e-test-suite" &&
                      !(
                        suite.status === "Running" ||
                        suite.status === "Triggered"
                      ) && (
                        <>
                          <button
                            className="bg-gray-700 border border-gray-600 text-gray-200 px-4 py-2 rounded w-full transition-colors duration-200 hover:bg-gray-600 hover:text-white text-sm"
                            onClick={() => {
                              setLoading(true);
                              setOpen((prev) => !prev);
                            }}
                          >
                            Open Execution Details
                          </button>
                        </>
                      )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
        <ExecutionDrawer
          isOpen={open}
          onClose={() => setOpen((prev) => !prev)}
          suiteName={testData?.testCases?.[0]?.testSuiteName ?? "Test Plan"}
          testData={testData?.testCases ?? []}
          isCompleted={testData?.status === "STATUS_COMPLETED"}
          loading={loading}
          onRefresh={fetchTestCaseResults}
        />
      </main>

      {/* AI Chat Sidebar */}
      <AIChatSidebar
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
      />
    </div>
  );
};

export default QAPortal;
