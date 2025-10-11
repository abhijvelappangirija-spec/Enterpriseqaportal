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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {
  Progress,
} from "@/components/ui/progress";
import {
  Calendar,
  Clock,
  CheckCircle,
  XCircle,
  Play,
  Plus,
  FileText,
  Zap,
  Route,
  Shield,
  AlertTriangle,
  RefreshCw,
  ArrowLeft,
  ExternalLink,
  TestTube,
  Target,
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

// Mock data for Jira tickets
const mockJiraTickets: JiraTicket[] = [
  {
    id: "1",
    key: "PROJ-123",
    summary: "Implement user authentication flow",
    status: "In Progress",
    priority: "High",
    assignee: "John Doe",
    created: "2024-01-10",
    hasTestCase: true,
    testCaseStatus: "passed",
    testCaseId: "TC-001",
  },
  {
    id: "2",
    key: "PROJ-124",
    summary: "Add payment gateway integration",
    status: "To Do",
    priority: "High",
    assignee: "Jane Smith",
    created: "2024-01-11",
    hasTestCase: false,
  },
  {
    id: "3",
    key: "PROJ-125",
    summary: "Fix mobile responsive issues",
    status: "Done",
    priority: "Medium",
    assignee: "Mike Johnson",
    created: "2024-01-09",
    hasTestCase: true,
    testCaseStatus: "passed",
    testCaseId: "TC-002",
  },
  {
    id: "4",
    key: "PROJ-126",
    summary: "Optimize database queries",
    status: "In Progress",
    priority: "Medium",
    assignee: "Sarah Wilson",
    created: "2024-01-12",
    hasTestCase: true,
    testCaseStatus: "failed",
    testCaseId: "TC-003",
  },
  {
    id: "5",
    key: "PROJ-127",
    summary: "Add email notifications",
    status: "To Do",
    priority: "Low",
    assignee: "Tom Brown",
    created: "2024-01-13",
    hasTestCase: false,
  },
];

interface JiraTicket {
  id: string;
  key: string;
  summary: string;
  status: string;
  priority: string;
  assignee: string;
  created: string;
  hasTestCase: boolean;
  testCaseStatus?: 'passed' | 'failed' | 'not-run';
  testCaseId?: string;
}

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

const PlanningScreen = () => {
  const navigate = useNavigate();
  const [selectedEnvironment, setSelectedEnvironment] = useState("qa-2");
  const [selectedRelease, setSelectedRelease] = useState("");
  const [jiraTickets, setJiraTickets] = useState<JiraTicket[]>([]);
  const [releaseVersions, setReleaseVersions] = useState<ReleaseVersion[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState<JiraTicket | null>(null);
  const [showCreateTestCase, setShowCreateTestCase] = useState(false);
  const [showExecuteTests, setShowExecuteTests] = useState(false);

  useEffect(() => {
    setReleaseVersions(mockReleaseVersions);
  }, []);

  useEffect(() => {
    if (selectedRelease) {
      // Simulate fetching Jira tickets for selected release
      setLoading(true);
      setTimeout(() => {
        setJiraTickets(mockJiraTickets);
        setLoading(false);
      }, 1000);
    }
  }, [selectedRelease]);

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'done':
      case 'completed':
        return 'bg-green-600';
      case 'in progress':
        return 'bg-yellow-600';
      case 'to do':
      case 'open':
        return 'bg-blue-600';
      case 'blocked':
        return 'bg-red-600';
      default:
        return 'bg-gray-600';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority.toLowerCase()) {
      case 'high':
        return 'bg-red-100 text-red-800';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'low':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getReleaseStatusColor = (status: string) => {
    switch (status) {
      case 'released':
        return 'bg-green-600';
      case 'ready-for-release':
        return 'bg-blue-600';
      case 'testing':
        return 'bg-yellow-600';
      case 'in-progress':
        return 'bg-orange-600';
      case 'planning':
        return 'bg-gray-600';
      default:
        return 'bg-gray-600';
    }
  };

  const handleCreateTestCase = (ticket: JiraTicket) => {
    setSelectedTicket(ticket);
    setShowCreateTestCase(true);
    // Here you would implement the actual test case creation logic
    console.log('Creating test case for ticket:', ticket.key);
  };

  const handleExecuteTests = (ticket: JiraTicket) => {
    setSelectedTicket(ticket);
    setShowExecuteTests(true);
    // Here you would implement the actual test execution logic
    console.log('Executing tests for ticket:', ticket.key);
  };

  const handleTriggerE2ETests = () => {
    console.log('Triggering E2E tests for release:', selectedRelease);
    // Here you would implement the actual E2E test triggering logic
  };

  const handleTriggerRegressionTests = () => {
    console.log('Triggering regression tests for release:', selectedRelease);
    // Here you would implement the actual regression test triggering logic
  };

  const handleCertifyRelease = () => {
    console.log('Certifying release:', selectedRelease);
    // Here you would implement the actual release certification logic
  };

  const handleMarkReadyForRelease = () => {
    if (selectedReleaseData) {
      setReleaseVersions(prev => 
        prev.map(release => 
          release.id === selectedRelease 
            ? { ...release, status: 'ready-for-release' as const }
            : release
        )
      );
      console.log('Marked release as ready for release:', selectedRelease);
    }
  };

  const selectedReleaseData = releaseVersions.find(r => r.id === selectedRelease);
  const completionPercentage = selectedReleaseData 
    ? (selectedReleaseData.completedTickets / selectedReleaseData.totalTickets) * 100 
    : 0;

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
                Release Planning
              </h1>
              <p className="text-sm sm:text-base text-gray-400">
                Plan, test, and certify releases with integrated Jira ticket management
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
              <Button 
                variant="outline" 
                size="sm" 
                className="bg-gray-800 border-gray-700 text-white hover:bg-gray-700"
                onClick={() => window.location.reload()}
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
            </div>
          </div>
        </div>

        {/* Environment and Release Selection */}
        <div className="mb-6 flex flex-col sm:flex-row gap-4">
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
                <SelectItem value="prod" className="hover:bg-gray-700">Production</SelectItem>
              </SelectContent>
            </Select>
          </div>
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
        </div>

        {/* Release Overview */}
        {selectedReleaseData && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Target className="h-5 w-5 mr-2 text-blue-400" />
                  Release Progress
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm text-gray-400 mb-2">
                      <span>Completion</span>
                      <span>{selectedReleaseData.completedTickets}/{selectedReleaseData.totalTickets}</span>
                    </div>
                    <Progress value={completionPercentage} className="h-2" />
                    <p className="text-xs text-gray-400 mt-1">
                      {completionPercentage.toFixed(1)}% complete
                    </p>
                  </div>
                  <div className="flex items-center justify-between">
                    <Badge className={getReleaseStatusColor(selectedReleaseData.status)}>
                      {selectedReleaseData.status.replace('-', ' ').toUpperCase()}
                    </Badge>
                    {selectedReleaseData.certified && (
                      <Badge className="bg-green-600">
                        <Shield className="h-3 w-3 mr-1" />
                        Certified
                      </Badge>
                    )}
                  </div>
                  {/* Manual Status Update */}
                  {selectedReleaseData.status !== 'ready-for-release' && selectedReleaseData.status !== 'released' && (
                    <div className="pt-2 border-t border-gray-700">
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button 
                            size="sm" 
                            variant="outline"
                            className="w-full bg-blue-700 border-blue-600 text-white hover:bg-blue-600 text-xs"
                          >
                            <CheckCircle className="h-3 w-3 mr-1" />
                            Mark as Ready for Release
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent className="bg-gray-800 border-gray-700">
                          <AlertDialogHeader>
                            <AlertDialogTitle className="text-white">Mark as Ready for Release</AlertDialogTitle>
                            <AlertDialogDescription className="text-gray-400">
                              Are you sure you want to mark this release as ready for release? 
                              This will change the status to "Ready for Release" and make it available for production deployment.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel className="bg-gray-700 text-white hover:bg-gray-600">
                              Cancel
                            </AlertDialogCancel>
                            <AlertDialogAction 
                              className="bg-blue-600 hover:bg-blue-700"
                              onClick={handleMarkReadyForRelease}
                            >
                              Mark as Ready
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Calendar className="h-5 w-5 mr-2 text-green-400" />
                  Release Details
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Version:</span>
                    <span className="text-white font-medium">{selectedReleaseData.version}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Release Date:</span>
                    <span className="text-white">{selectedReleaseData.releaseDate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Total Tickets:</span>
                    <span className="text-white">{selectedReleaseData.totalTickets}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Zap className="h-5 w-5 mr-2 text-yellow-400" />
                  Test Actions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <Button 
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                    onClick={handleTriggerE2ETests}
                    disabled={!selectedRelease}
                  >
                    <Route className="h-4 w-4 mr-2" />
                    Run E2E Tests
                  </Button>
                  <Button 
                    className="w-full bg-orange-600 hover:bg-orange-700 text-white"
                    onClick={handleTriggerRegressionTests}
                    disabled={!selectedRelease}
                  >
                    <Zap className="h-4 w-4 mr-2" />
                    Run Regression Tests
                  </Button>
                  {completionPercentage === 100 && !selectedReleaseData.certified && (
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button className="w-full bg-green-600 hover:bg-green-700 text-white">
                          <Shield className="h-4 w-4 mr-2" />
                          Certify Release
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent className="bg-gray-800 border-gray-700">
                        <AlertDialogHeader>
                          <AlertDialogTitle className="text-white">Certify Release</AlertDialogTitle>
                          <AlertDialogDescription className="text-gray-400">
                            Are you sure you want to certify this release for production? 
                            This action will mark all tickets as ready for production deployment.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel className="bg-gray-700 text-white hover:bg-gray-600">
                            Cancel
                          </AlertDialogCancel>
                          <AlertDialogAction 
                            className="bg-green-600 hover:bg-green-700"
                            onClick={handleCertifyRelease}
                          >
                            Certify Release
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Jira Tickets Table */}
        {selectedRelease && (
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <FileText className="h-5 w-5 mr-2 text-blue-400" />
                Jira Tickets for {selectedReleaseData?.name}
              </CardTitle>
              <CardDescription className="text-gray-400">
                Manage test cases and execution for each ticket
              </CardDescription>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="flex items-center justify-center py-8">
                  <RefreshCw className="h-6 w-6 animate-spin text-blue-400" />
                  <span className="ml-2 text-gray-400">Loading tickets...</span>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow className="border-gray-700">
                        <TableHead className="text-gray-300">Ticket</TableHead>
                        <TableHead className="text-gray-300">Summary</TableHead>
                        <TableHead className="text-gray-300">Status</TableHead>
                        <TableHead className="text-gray-300">Priority</TableHead>
                        <TableHead className="text-gray-300">Assignee</TableHead>
                        <TableHead className="text-gray-300">Test Case</TableHead>
                        <TableHead className="text-gray-300">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {jiraTickets.map((ticket) => (
                        <TableRow key={ticket.id} className="border-gray-700">
                          <TableCell className="text-white">
                            <div className="flex items-center">
                              <ExternalLink className="h-4 w-4 mr-2 text-blue-400" />
                              {ticket.key}
                            </div>
                          </TableCell>
                          <TableCell className="text-white max-w-xs truncate">
                            {ticket.summary}
                          </TableCell>
                          <TableCell>
                            <Badge className={getStatusColor(ticket.status)}>
                              {ticket.status}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Badge className={getPriorityColor(ticket.priority)}>
                              {ticket.priority}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-gray-300">
                            {ticket.assignee}
                          </TableCell>
                          <TableCell>
                            {ticket.hasTestCase ? (
                              <div className="flex items-center">
                                {ticket.testCaseStatus === 'passed' && (
                                  <CheckCircle className="h-4 w-4 text-green-400 mr-1" />
                                )}
                                {ticket.testCaseStatus === 'failed' && (
                                  <XCircle className="h-4 w-4 text-red-400 mr-1" />
                                )}
                                <span className="text-gray-300">{ticket.testCaseId}</span>
                              </div>
                            ) : (
                              <span className="text-gray-500">No test case</span>
                            )}
                          </TableCell>
                          <TableCell>
                            <div className="flex gap-2">
                              {!ticket.hasTestCase ? (
                                <Button
                                  size="sm"
                                  variant="outline"
                                  className="bg-gray-700 border-gray-600 text-white hover:bg-gray-600"
                                  onClick={() => handleCreateTestCase(ticket)}
                                >
                                  <Plus className="h-3 w-3 mr-1" />
                                  Create Test Case
                                </Button>
                              ) : (
                                <Button
                                  size="sm"
                                  variant="outline"
                                  className="bg-blue-700 border-blue-600 text-white hover:bg-blue-600"
                                  onClick={() => handleExecuteTests(ticket)}
                                >
                                  <Play className="h-3 w-3 mr-1" />
                                  Execute Tests
                                </Button>
                              )}
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Create Test Case Dialog */}
        <Dialog open={showCreateTestCase} onOpenChange={setShowCreateTestCase}>
          <DialogContent className="bg-gray-800 border-gray-700">
            <DialogHeader>
              <DialogTitle className="text-white">Create Test Case</DialogTitle>
              <DialogDescription className="text-gray-400">
                Create a new test case for ticket: {selectedTicket?.key}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-300">Test Case Title</label>
                <input
                  type="text"
                  className="w-full mt-1 px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white placeholder-gray-400"
                  placeholder="Enter test case title"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-300">Test Steps</label>
                <textarea
                  className="w-full mt-1 px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white placeholder-gray-400"
                  rows={4}
                  placeholder="Enter test steps"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-300">Expected Result</label>
                <textarea
                  className="w-full mt-1 px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white placeholder-gray-400"
                  rows={2}
                  placeholder="Enter expected result"
                />
              </div>
              <div className="flex justify-end gap-2">
                <Button
                  variant="outline"
                  className="bg-gray-700 text-white hover:bg-gray-600"
                  onClick={() => setShowCreateTestCase(false)}
                >
                  Cancel
                </Button>
                <Button
                  className="bg-blue-600 hover:bg-blue-700 text-white"
                  onClick={() => {
                    // Implement test case creation logic
                    setShowCreateTestCase(false);
                  }}
                >
                  Create Test Case
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* Execute Tests Dialog */}
        <Dialog open={showExecuteTests} onOpenChange={setShowExecuteTests}>
          <DialogContent className="bg-gray-800 border-gray-700">
            <DialogHeader>
              <DialogTitle className="text-white">Execute Tests</DialogTitle>
              <DialogDescription className="text-gray-400">
                Execute test case for ticket: {selectedTicket?.key}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="p-4 bg-gray-700 rounded-lg">
                <h4 className="text-white font-medium mb-2">Test Case: {selectedTicket?.testCaseId}</h4>
                <p className="text-gray-300 text-sm">Summary: {selectedTicket?.summary}</p>
              </div>
              <div className="flex justify-end gap-2">
                <Button
                  variant="outline"
                  className="bg-gray-700 text-white hover:bg-gray-600"
                  onClick={() => setShowExecuteTests(false)}
                >
                  Cancel
                </Button>
                <Button
                  className="bg-green-600 hover:bg-green-700 text-white"
                  onClick={() => {
                    // Implement test execution logic
                    setShowExecuteTests(false);
                  }}
                >
                  <Play className="h-4 w-4 mr-2" />
                  Execute Tests
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </main>
    </div>
  );
};

export default PlanningScreen;
