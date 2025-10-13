import React, { useState, useEffect } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Progress,
} from "@/components/ui/progress";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts";
import {
  Activity,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle,
  Clock,
  Bug,
  Shield,
  Zap,
  Target,
  BarChart3,
  PieChart as PieChartIcon,
  LineChart as LineChartIcon,
  Filter,
  RefreshCw,
  ArrowLeft,
} from "lucide-react";
import { Header } from "@/components/Header";
import { useNavigate } from "react-router-dom";

// Mock data for release versions
const mockReleaseVersions: ReleaseVersion[] = [
  {
    id: "1",
    name: "Cortes V1.38.0",
    version: "1.38.0",
    releaseDate: "2025-11-04",
    status: "testing",
    totalTickets: 19,
    completedTickets: 12,
    certified: false,
  },
  {
    id: "2",
    name: "Cortes V1.37.0",
    version: "1.37.0",
    releaseDate: "2025-10-4",
    status: "ready-for-release",
    totalTickets: 12,
    completedTickets: 12,
    certified: true,
  },
  {
    id: "3",
    name: "Cortes V1.36.0",
    version: "1.36.0",
    releaseDate: "2025-09-10",
    status: "planning",
    totalTickets: 8,
    completedTickets: 0,
    certified: false,
  },
];

interface ReleaseVersion {
  id: string;
  name: string;
  version: string;
  releaseDate: string;
  status: 'planning' | 'in-progress' | 'testing' | 'ready-for-release' | 'released';
  totalTickets: number;
  completedTickets: number;
  certified: boolean;
}

const QADashboard = () => {
  const navigate = useNavigate();
  const [selectedRelease, setSelectedRelease] = useState("1");
  const [selectedModule, setSelectedModule] = useState("all");
  const [selectedEnvironment, setSelectedEnvironment] = useState("qa-2");
  const [releaseVersions, setReleaseVersions] = useState<ReleaseVersion[]>([]);

  useEffect(() => {
    setReleaseVersions(mockReleaseVersions);
  }, []);

  // Mock data for test execution
  const testExecutionData = [
    { name: 'E2E Tests', passed: 45, failed: 3, inProgress: 2 },
    { name: 'Regression', passed: 78, failed: 2, inProgress: 0 },
    { name: 'Accessibility', passed: 23, failed: 1, inProgress: 1 },
    { name: 'Load Tests', passed: 12, failed: 0, inProgress: 0 },
  ];

  // Mock data for execution trends
  const executionTrends = [
    { date: '2024-12-25', passed: 120, failed: 8 },
    { date: '2024-12-26', passed: 135, failed: 5 },
    { date: '2024-12-27', passed: 142, failed: 3 },
    { date: '2024-12-28', passed: 138, failed: 4 },
    { date: '2024-12-29', passed: 145, failed: 2 },
    { date: '2024-12-30', passed: 158, failed: 6 },
    { date: '2024-12-31', passed: 162, failed: 3 },
  ];

  // Mock data for failure distribution
  const failureDistribution = [
    { name: 'UI Components', value: 35, color: '#ef4444' },
    { name: 'API Endpoints', value: 25, color: '#f97316' },
    { name: 'Database', value: 20, color: '#eab308' },
    { name: 'Integration', value: 15, color: '#22c55e' },
    { name: 'Performance', value: 5, color: '#3b82f6' },
  ];

  // Mock data for recent runs
  const recentRuns = [
    { id: 1, suite: 'E2E Test Suite', status: 'passed', timestamp: '2024-12-31 14:30:00', duration: '12m 34s' },
    { id: 2, suite: 'Regression Suite', status: 'passed', timestamp: '2024-12-31 13:15:00', duration: '8m 45s' },
    { id: 3, suite: 'Accessibility Suite', status: 'failed', timestamp: '2024-12-31 12:00:00', duration: '5m 12s' },
    { id: 4, suite: 'Load Test Suite', status: 'passed', timestamp: '2024-12-31 11:30:00', duration: '15m 20s' },
    { id: 5, suite: 'E2E Test Suite', status: 'passed', timestamp: '2024-12-31 10:45:00', duration: '11m 55s' },
  ];

  // Mock data for top failing test cases
  const topFailingTests = [
    { name: 'User Login Flow', module: 'Authentication', failures: 8, lastFailure: '2024-12-31 14:30' },
    { name: 'Checkout Process', module: 'E-commerce', failures: 6, lastFailure: '2024-12-31 13:15' },
    { name: 'Search Functionality', module: 'Search', failures: 4, lastFailure: '2024-12-31 12:00' },
    { name: 'Payment Gateway', module: 'Payment', failures: 3, lastFailure: '2024-12-31 11:30' },
    { name: 'User Profile Update', module: 'User Management', failures: 2, lastFailure: '2024-12-31 10:45' },
  ];

  // Mock data for production defects
  const productionDefects = [
    { id: 'DEF-001', title: 'Payment processing error', priority: 'High', status: 'Open', created: '2024-12-30', sla: '2 days' },
    { id: 'DEF-002', title: 'Search results not loading', priority: 'Medium', status: 'In Progress', created: '2024-12-29', sla: '5 days' },
    { id: 'DEF-003', title: 'Mobile responsive issue', priority: 'Low', status: 'Closed', created: '2024-12-28', sla: '7 days' },
    { id: 'DEF-004', title: 'User authentication timeout', priority: 'High', status: 'Open', created: '2024-12-31', sla: '2 days' },
    { id: 'DEF-005', title: 'Email notification delay', priority: 'Medium', status: 'Closed', created: '2024-12-27', sla: '5 days' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'passed': return 'bg-green-600';
      case 'failed': return 'bg-red-600';
      case 'in-progress': return 'bg-yellow-600';
      case 'Open': return 'bg-red-600';
      case 'In Progress': return 'bg-yellow-600';
      case 'Closed': return 'bg-green-600';
      default: return 'bg-gray-600';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High': return 'bg-red-100 text-red-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'Low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-950">
      <Header selectedBrand="whbm" />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8">
        {/* Header Section */}
        <div className="mb-6 sm:mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                QA Dashboard
              </h1>
              <p className="text-sm sm:text-base text-gray-400">
                Comprehensive view of testing metrics, quality insights, and production health
              </p>
            </div>
            <div className="flex gap-2">
              <Button 
                variant="outline" 
                size="sm" 
                className="bg-gray-800 border-gray-700 text-white hover:bg-gray-700"
                onClick={() => navigate('/')}
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Suites
              </Button>
              <Button variant="outline" size="sm" className="bg-gray-800 border-gray-700 text-white hover:bg-gray-700">
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
              <Button variant="outline" size="sm" className="bg-gray-800 border-gray-700 text-white hover:bg-gray-700">
                <Filter className="h-4 w-4 mr-2" />
                Filters
              </Button>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="mb-6 flex flex-col sm:flex-row gap-4">
          <div className="w-full sm:w-64">
            <Select value={selectedRelease} onValueChange={setSelectedRelease}>
              <SelectTrigger className="bg-gray-800 border-gray-700 text-white hover:bg-gray-700 transition-colors">
                <SelectValue placeholder="Select Release Version" />
              </SelectTrigger>
              <SelectContent className="bg-gray-800 border-gray-700 text-white">
                {releaseVersions.map((release) => (
                  <SelectItem key={release.id} value={release.id} className="hover:bg-gray-700">
                    {release.name} - {release.version}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="w-full sm:w-48">
            <Select value={selectedModule} onValueChange={setSelectedModule}>
              <SelectTrigger className="bg-gray-800 border-gray-700 text-white hover:bg-gray-700 transition-colors">
                <SelectValue placeholder="Select Module" />
              </SelectTrigger>
              <SelectContent className="bg-gray-800 border-gray-700 text-white">
                <SelectItem value="all" className="hover:bg-gray-700">All Modules</SelectItem>
                <SelectItem value="End to End" className="hover:bg-gray-700">End to End</SelectItem>
                <SelectItem value="Regression" className="hover:bg-gray-700">Regression</SelectItem>
                <SelectItem value="Accessibility" className="hover:bg-gray-700">Accessibility</SelectItem>
                <SelectItem value="Load Tests" className="hover:bg-gray-700">Load Tests</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="w-full sm:w-48">
            <Select value={selectedEnvironment} onValueChange={setSelectedEnvironment}>
              <SelectTrigger className="bg-gray-800 border-gray-700 text-white hover:bg-gray-700 transition-colors">
                <SelectValue placeholder="Select Environment" />
              </SelectTrigger>
              <SelectContent className="bg-gray-800 border-gray-700 text-white">
                <SelectItem value="dev" className="hover:bg-gray-700">Dev</SelectItem>
                <SelectItem value="qa-1" className="hover:bg-gray-700">QA-1</SelectItem>
                <SelectItem value="qa-2" className="hover:bg-gray-700">QA-2</SelectItem>
                <SelectItem value="pre-prod" className="hover:bg-gray-700">Pre-Prod</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Key Metrics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6">
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-300">Test Coverage</CardTitle>
              <Target className="h-4 w-4 text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">87.5%</div>
              <div className="flex items-center text-xs text-green-400">
                <TrendingUp className="h-3 w-3 mr-1" />
                +2.3% from last week
              </div>
              <Progress value={87.5} className="mt-2" />
            </CardContent>
          </Card>

          <Card className="bg-gray-800 border-gray-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-300">Defect Leakage Rate</CardTitle>
              <Bug className="h-4 w-4 text-red-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">3.2%</div>
              <div className="flex items-center text-xs text-red-400">
                <TrendingDown className="h-3 w-3 mr-1" />
                -0.8% from last week
              </div>
              <Progress value={3.2} className="mt-2" />
            </CardContent>
          </Card>

          <Card className="bg-gray-800 border-gray-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-300">Automation Stability</CardTitle>
              <Shield className="h-4 w-4 text-green-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">94.8%</div>
              <div className="flex items-center text-xs text-green-400">
                <TrendingUp className="h-3 w-3 mr-1" />
                +1.2% from last week
              </div>
              <Progress value={94.8} className="mt-2" />
            </CardContent>
          </Card>

          <Card className="bg-gray-800 border-gray-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-300">Auto-heal Efficiency</CardTitle>
              <Zap className="h-4 w-4 text-yellow-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">76.3%</div>
              <div className="flex items-center text-xs text-green-400">
                <TrendingUp className="h-3 w-3 mr-1" />
                +5.1% from last week
              </div>
              <Progress value={76.3} className="mt-2" />
            </CardContent>
          </Card>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Test Execution Status */}
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <BarChart3 className="h-5 w-5 mr-2 text-blue-400" />
                Test Execution Status
              </CardTitle>
              <CardDescription className="text-gray-400">
                Current test suite execution results
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={testExecutionData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="name" stroke="#9ca3af" />
                  <YAxis stroke="#9ca3af" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1f2937', 
                      border: '1px solid #374151',
                      borderRadius: '6px',
                      color: '#f9fafb'
                    }} 
                  />
                  <Bar dataKey="passed" stackId="a" fill="#22c55e" name="Passed" />
                  <Bar dataKey="failed" stackId="a" fill="#ef4444" name="Failed" />
                  <Bar dataKey="inProgress" stackId="a" fill="#eab308" name="In Progress" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Failure Distribution */}
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <PieChartIcon className="h-5 w-5 mr-2 text-red-400" />
                Failure Distribution by Module
              </CardTitle>
              <CardDescription className="text-gray-400">
                Top failing modules in the last 7 days
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={failureDistribution}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {failureDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1f2937', 
                      border: '1px solid #374151',
                      borderRadius: '6px',
                      color: '#f9fafb'
                    }} 
                  />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Execution Trends */}
        <Card className="bg-gray-800 border-gray-700 mb-6">
          <CardHeader>
            <CardTitle className="text-white flex items-center">
              <LineChartIcon className="h-5 w-5 mr-2 text-green-400" />
              Execution Trends (Last 7 Days)
            </CardTitle>
            <CardDescription className="text-gray-400">
              Daily test execution results and trends
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={executionTrends}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="date" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1f2937', 
                    border: '1px solid #374151',
                    borderRadius: '6px',
                    color: '#f9fafb'
                  }} 
                />
                <Line type="monotone" dataKey="passed" stroke="#22c55e" strokeWidth={2} name="Passed" />
                <Line type="monotone" dataKey="failed" stroke="#ef4444" strokeWidth={2} name="Failed" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Recent Runs and Top Failing Tests */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Recent Test Runs */}
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <Activity className="h-5 w-5 mr-2 text-blue-400" />
                Recent Test Runs
              </CardTitle>
              <CardDescription className="text-gray-400">
                Last 5 test suite executions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentRuns.map((run) => (
                  <div key={run.id} className="flex items-center justify-between p-3 bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className={`w-3 h-3 rounded-full ${getStatusColor(run.status)}`}></div>
                      <div>
                        <p className="text-white font-medium">{run.suite}</p>
                        <p className="text-gray-400 text-sm">{run.timestamp}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge variant="secondary" className={getStatusColor(run.status)}>
                        {run.status}
                      </Badge>
                      <p className="text-gray-400 text-sm mt-1">{run.duration}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Top Failing Test Cases */}
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <AlertTriangle className="h-5 w-5 mr-2 text-red-400" />
                Top Failing Test Cases
              </CardTitle>
              <CardDescription className="text-gray-400">
                Most frequently failing tests
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {topFailingTests.map((test, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-700 rounded-lg">
                    <div>
                      <p className="text-white font-medium">{test.name}</p>
                      <p className="text-gray-400 text-sm">{test.module}</p>
                    </div>
                    <div className="text-right">
                      <Badge variant="destructive" className="mb-1">
                        {test.failures} failures
                      </Badge>
                      <p className="text-gray-400 text-sm">{test.lastFailure}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Production Defects */}
        <Card className="bg-gray-800 border-gray-700">
          <CardHeader>
            <CardTitle className="text-white flex items-center">
              <Bug className="h-5 w-5 mr-2 text-red-400" />
              Production Defects & SLA Tracking
            </CardTitle>
            <CardDescription className="text-gray-400">
              Current production defects and SLA compliance status powered by Jira
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {productionDefects.map((defect) => (
                <div key={defect.id} className="flex items-center justify-between p-4 bg-gray-700 rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className={`w-3 h-3 rounded-full ${getStatusColor(defect.status)}`}></div>
                    <div>
                      <p className="text-white font-medium">{defect.id}: {defect.title}</p>
                      <p className="text-gray-400 text-sm">Created: {defect.created}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Badge className={getPriorityColor(defect.priority)}>
                      {defect.priority}
                    </Badge>
                    <Badge variant="secondary" className={getStatusColor(defect.status)}>
                      {defect.status}
                    </Badge>
                    <div className="text-right">
                      <p className="text-gray-400 text-sm">SLA: {defect.sla}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* AI Insights Section */}
        <Card className="bg-gray-800 border-gray-700 mt-6">
          <CardHeader>
            <CardTitle className="text-white flex items-center">
              <Zap className="h-5 w-5 mr-2 text-yellow-400" />
              AI-Driven Insights
            </CardTitle>
            <CardDescription className="text-gray-400">
              Automated analysis and recommendations
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-gray-700 rounded-lg">
                <h4 className="text-white font-medium mb-2">Top 3 Causes for Recent Test Failures</h4>
                <ul className="text-gray-300 text-sm space-y-1">
                  <li>• Environment configuration issues (40%)</li>
                  <li>• Data dependency problems (30%)</li>
                  <li>• UI element timing issues (20%)</li>
                </ul>
              </div>
              <div className="p-4 bg-gray-700 rounded-lg">
                <h4 className="text-white font-medium mb-2">Predicted Defect-Prone Modules</h4>
                <ul className="text-gray-300 text-sm space-y-1">
                  <li>• Payment Gateway (High Risk)</li>
                  <li>• User Authentication (Medium Risk)</li>
                  <li>• Search Functionality (Low Risk)</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default QADashboard;
