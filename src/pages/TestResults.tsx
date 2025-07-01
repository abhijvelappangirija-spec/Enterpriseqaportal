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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CheckCircle, XCircle, Clock, Download, RefreshCw } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const TestResults = () => {
  const navigate = useNavigate();
  const [selectedBrand, setSelectedBrand] = useState("whbm");
  const [selectedEnvironment, setSelectedEnvironment] = useState("qa-2");

  const testResults = [
    {
      id: 1,
      testSuite: "Regression Test Suite",
      status: "Passed",
      duration: "45m 23s",
      timestamp: "2024-01-15 14:30:22",
      passed: 142,
      failed: 2,
      skipped: 5,
    },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Passed":
        return <CheckCircle className="h-5 w-5 text-green-600" />;
      case "Failed":
        return <XCircle className="h-5 w-5 text-red-600" />;
      case "Running":
        return <Clock className="h-5 w-5 text-blue-600" />;
      default:
        return null;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Passed":
        return <Badge className="bg-green-100 text-green-800">Passed</Badge>;
      case "Failed":
        return <Badge className="bg-red-100 text-red-800">Failed</Badge>;
      case "Running":
        return <Badge className="bg-blue-100 text-blue-800">Running</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b navigation-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <h1 className="text-2xl font-bold text-gray-900">Test Results</h1>
            <nav className="flex space-x-8">
              <Button variant="ghost" onClick={() => navigate("/")}>
                Dashboard
              </Button>
              <Button variant="ghost" className="font-medium text-blue-600">
                Test Results
              </Button>
              <Button variant="ghost" onClick={() => navigate("/test-data")}>
                Execution Setup
              </Button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              Test Execution Results
            </h2>
            <p className="text-gray-600">
              View and analyze your testing results
            </p>
          </div>
          <Button>
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh Results
          </Button>
        </div>

        {/* Filters */}
        <div className="mb-6 flex gap-4">
          <div className="w-48">
            <Select value={selectedBrand} onValueChange={setSelectedBrand}>
              <SelectTrigger className="bg-white">
                <SelectValue placeholder="Select Brand" />
              </SelectTrigger>
              <SelectContent className="bg-white border shadow-lg z-50">
                <SelectItem value="chicos">Chicos</SelectItem>
                <SelectItem value="whbm">WHBM</SelectItem>
                <SelectItem value="lb">Lane Bryant</SelectItem>
                <SelectItem value="haven">Haven</SelectItem>
                <SelectItem value="soma">Soma</SelectItem>
                <SelectItem value="talbots">Talbots</SelectItem>
                <SelectItem value="loft">Loft</SelectItem>
                <SelectItem value="ann-taylor">Ann Taylor</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="w-48">
            <Select
              value={selectedEnvironment}
              onValueChange={setSelectedEnvironment}
            >
              <SelectTrigger className="bg-white">
                <SelectValue placeholder="Select Environment" />
              </SelectTrigger>
              <SelectContent className="bg-white border shadow-lg z-50">
                <SelectItem value="dev">Dev</SelectItem>
                <SelectItem value="qa-1">QA-1</SelectItem>
                <SelectItem value="qa-2">QA-2</SelectItem>
                <SelectItem value="pre-prod">Pre-Prod</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <Tabs defaultValue="all" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="all">All Tests</TabsTrigger>
            <TabsTrigger value="passed">Passed</TabsTrigger>
            <TabsTrigger value="failed">Failed</TabsTrigger>
            <TabsTrigger value="running">Running</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Recent Test Executions</CardTitle>
                <CardDescription>
                  Latest test results across all testing suites
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Test Suite</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Duration</TableHead>
                      <TableHead>Timestamp</TableHead>
                      <TableHead>Results</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {testResults.map((result) => (
                      <TableRow key={result.id}>
                        <TableCell className="font-medium">
                          <div className="flex items-center space-x-2">
                            {getStatusIcon(result.status)}
                            <span>{result.testSuite}</span>
                          </div>
                        </TableCell>
                        <TableCell>{getStatusBadge(result.status)}</TableCell>
                        <TableCell>{result.duration}</TableCell>
                        <TableCell className="text-gray-500">
                          {result.timestamp}
                        </TableCell>
                        <TableCell>
                          <div className="text-sm">
                            <span className="text-green-600">
                              ✓ {result.passed}
                            </span>
                            {result.failed > 0 && (
                              <span className="text-red-600 ml-2">
                                ✗ {result.failed}
                              </span>
                            )}
                            {result.skipped > 0 && (
                              <span className="text-gray-500 ml-2">
                                ⊘ {result.skipped}
                              </span>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <Button variant="outline" size="sm">
                            <Download className="h-4 w-4 mr-1" />
                            Report
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="passed">
            <Card>
              <CardContent className="pt-6">
                <div className="text-center py-8">
                  <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Passed Tests</h3>
                  <p className="text-gray-600">
                    View all successfully completed test executions
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="failed">
            <Card>
              <CardContent className="pt-6">
                <div className="text-center py-8">
                  <XCircle className="h-16 w-16 text-red-600 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Failed Tests</h3>
                  <p className="text-gray-600">
                    Review failed test executions and error details
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="running">
            <Card>
              <CardContent className="pt-6">
                <div className="text-center py-8">
                  <Clock className="h-16 w-16 text-blue-600 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Running Tests</h3>
                  <p className="text-gray-600">
                    Monitor currently executing test suites
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default TestResults;
