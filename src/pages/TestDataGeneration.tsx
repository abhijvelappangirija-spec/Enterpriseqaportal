
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Package,
  Play,
  Upload,
  RefreshCcw,
  Loader2,
  CheckCircle,
  AlertCircle,
  FileText,
  Clock,
  X,
  ShoppingCart,
  Download,
} from "lucide-react";
import { useState, useEffect } from "react";
import { Header } from "@/components/Header";
import { useToast } from "@/hooks/use-toast";
import AIChatSidebar from "@/components/AIChatSidebar";

interface UploadStatus {
  id: string;
  filename: string;
  status: 'uploading' | 'processing' | 'completed' | 'failed';
  progress: number;
  timestamp: Date;
  error?: string;
}

const TestDataGeneration = () => {
  const [selectedBrand, setSelectedBrand] = useState("whbm");
  const [selectedEnvironment, setSelectedEnvironment] = useState("qa-2");
  const [inventoryFile, setInventoryFile] = useState<File | null>(null);
  const [uploadStatuses, setUploadStatuses] = useState<UploadStatus[]>([]);
  const [dragActive, setDragActive] = useState(false);
  const { toast } = useToast();

  // Test Order Generation state
  const [numberOfOrders, setNumberOfOrders] = useState<number>(1);
  const [shipmentType, setShipmentType] = useState<"BOPIS" | "ship-to-home">("BOPIS");
  const [customerType, setCustomerType] = useState<"Guest" | "registered">("Guest");
  const [isGeneratingOrders, setIsGeneratingOrders] = useState(false);
  const [showSuccessDialog, setShowSuccessDialog] = useState(false);
  const [generatedOrdersCount, setGeneratedOrdersCount] = useState(0);
  const [isChatOpen, setIsChatOpen] = useState(false);

  const acceptedFileTypes = ['.csv', '.xlsx', '.json'];
  const maxFileSize = 10 * 1024 * 1024; // 10MB

  const validateFile = (file: File): string | null => {
    const fileExtension = '.' + file.name.split('.').pop()?.toLowerCase();
    
    if (!acceptedFileTypes.includes(fileExtension)) {
      return `File type not supported. Please upload ${acceptedFileTypes.join(', ')} files only.`;
    }
    
    if (file.size > maxFileSize) {
      return `File size too large. Maximum size is ${maxFileSize / (1024 * 1024)}MB.`;
    }
    
    return null;
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    if (file) {
      const validationError = validateFile(file);
      if (validationError) {
        toast({
          title: "Invalid File",
          description: validationError,
          variant: "destructive",
        });
        return;
      }
    }
    setInventoryFile(file);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    const files = e.dataTransfer.files;
    if (files && files[0]) {
      const file = files[0];
      const validationError = validateFile(file);
      if (validationError) {
        toast({
          title: "Invalid File",
          description: validationError,
          variant: "destructive",
        });
        return;
      }
      setInventoryFile(file);
    }
  };

  const simulateProgress = (uploadId: string) => {
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 15;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        setUploadStatuses(prev => prev.map(status => 
          status.id === uploadId 
            ? { ...status, status: 'processing', progress: 100 }
            : status
        ));
      } else {
        setUploadStatuses(prev => prev.map(status => 
          status.id === uploadId 
            ? { ...status, progress }
            : status
        ));
      }
    }, 200);
  };

  const handleGenerateData = async () => {
    if (!inventoryFile) {
      toast({
        title: "No File Selected",
        description: "Please select a file to upload.",
        variant: "destructive",
      });
      return;
    }

    const uploadId = Date.now().toString();
    const newUpload: UploadStatus = {
      id: uploadId,
      filename: inventoryFile.name,
      status: 'uploading',
      progress: 0,
      timestamp: new Date(),
    };

    setUploadStatuses(prev => [newUpload, ...prev]);
    simulateProgress(uploadId);

    try {
      const originalName = inventoryFile.name;
      const ext = originalName.substring(originalName.lastIndexOf("."));
      const base = originalName.substring(0, originalName.lastIndexOf("."));
      const filenameWithTimestamp = `${base}_${Date.now()}${ext}`;

      const response = await fetch(
        `${
          import.meta.env.VITE_API_BASE_URL
        }/fileUpload?brand=${selectedBrand}&environment=${selectedEnvironment}`,
        {
          method: "POST",
          headers: {
            "Content-Type": inventoryFile.type,
            "X-Filename": filenameWithTimestamp,
          },
          body: inventoryFile,
        }
      );

      const result = await response.json();

      if (!response.ok) {
        setUploadStatuses(prev => prev.map(status => 
          status.id === uploadId 
            ? { ...status, status: 'failed', error: result.error || 'Upload failed' }
            : status
        ));
        toast({
          title: "Upload Failed",
          description: result.error || "Something went wrong during upload.",
          variant: "destructive",
        });
      } else {
        // Simulate processing delay
        setTimeout(() => {
          setUploadStatuses(prev => prev.map(status => 
            status.id === uploadId 
              ? { ...status, status: 'completed' }
              : status
          ));
          toast({
            title: "Upload Successful",
            description: "Your inventory file has been processed successfully.",
          });
        }, 2000);
      }
    } catch (err) {
      setUploadStatuses(prev => prev.map(status => 
        status.id === uploadId 
          ? { ...status, status: 'failed', error: 'Network error occurred' }
          : status
      ));
      toast({
        title: "Upload Failed",
        description: "Something went wrong during upload.",
        variant: "destructive",
      });
    }
  };

  const removeUploadStatus = (id: string) => {
    setUploadStatuses(prev => prev.filter(status => status.id !== id));
  };

  const handleGenerateOrders = async () => {
    if (numberOfOrders < 1 || numberOfOrders > 100) {
      toast({
        title: "Invalid Number",
        description: "Please enter a number between 1 and 100.",
        variant: "destructive",
      });
      return;
    }

    setIsGeneratingOrders(true);
    setGeneratedOrdersCount(numberOfOrders);

    // Simulate order generation with progress
    setTimeout(() => {
      setIsGeneratingOrders(false);
      setShowSuccessDialog(true);
      toast({
        title: "Orders Generated Successfully",
        description: `${numberOfOrders} test orders have been created.`,
      });
    }, 3000); // 3 second timeout as requested
  };

  const handleDownloadOrders = (format: 'CSV' | 'PDF') => {
    // Simulate download functionality
    toast({
      title: "Download Started",
      description: `Downloading orders as ${format} format.`,
    });
    
    // In a real implementation, this would trigger an actual download
    console.log(`Downloading ${generatedOrdersCount} orders as ${format}`);
  };

  const getStatusIcon = (status: UploadStatus['status']) => {
    switch (status) {
      case 'uploading':
      case 'processing':
        return <Loader2 className="h-4 w-4 animate-spin text-blue-400" />;
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-green-400" />;
      case 'failed':
        return <AlertCircle className="h-4 w-4 text-red-400" />;
    }
  };

  const getStatusColor = (status: UploadStatus['status']) => {
    switch (status) {
      case 'uploading':
      case 'processing':
        return 'bg-blue-600';
      case 'completed':
        return 'bg-green-600';
      case 'failed':
        return 'bg-red-600';
    }
  };

  const formatTime = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    }).format(date);
  };

  return (
    <div className="min-h-screen bg-gray-950">
      <Header selectedBrand={selectedBrand} onToggleChat={() => setIsChatOpen(true)} />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">
            Data Generators
          </h2>
          <p className="text-gray-400">
            Create test data for various testing scenarios
          </p>
        </div>

        {/* Filters */}
        <div className="mb-6 flex gap-4">
          <div className="w-48">
            <Select value={selectedBrand} onValueChange={setSelectedBrand}>
              <SelectTrigger className="bg-gray-800 border-gray-700 text-white hover:bg-gray-700 transition-colors">
                <SelectValue placeholder="Select Brand" />
              </SelectTrigger>
              <SelectContent className="bg-gray-800 border-gray-700 text-white">
                <SelectItem value="chicos" className="hover:bg-gray-700">Chicos</SelectItem>
                <SelectItem value="whbm" className="hover:bg-gray-700">WHBM</SelectItem>
                <SelectItem value="soma" className="hover:bg-gray-700">Soma</SelectItem>
                <SelectItem value="lb" className="hover:bg-gray-700">Lane Bryant</SelectItem>
                <SelectItem value="haven" className="hover:bg-gray-700">Haven</SelectItem>
                <SelectItem value="talbots" className="hover:bg-gray-700">Talbots</SelectItem>
                <SelectItem value="loft" className="hover:bg-gray-700">Loft</SelectItem>
                <SelectItem value="anntaylor" className="hover:bg-gray-700">Ann Taylor</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="w-48">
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

        {/* Data Generation Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 mb-8">
          <Card className="bg-gray-800 border-gray-700 hover:bg-gray-750 hover:shadow-xl transition-all duration-300">
            <CardHeader>
              <div className="flex items-center justify-between mb-2">
                <Package className="h-8 w-8 text-blue-400" />
                <Badge variant="secondary" className="bg-gray-600 text-gray-100 hover:bg-gray-700">
                  Inventory
                </Badge>
              </div>
              <CardTitle className="text-xl text-white">Inventory Update</CardTitle>
              <CardDescription className="text-gray-400">
                Ensure up-to-date inventory before test-suite execution
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Separator className="bg-gray-700" />

              {/* Enhanced File Upload Area */}
              <div className="space-y-2">
                <Label htmlFor="inventory-file" className="text-gray-300">Upload File</Label>
                <div
                  className={`relative border-2 border-dashed rounded-lg p-6 transition-all duration-200 ${
                    dragActive 
                      ? 'border-blue-400 bg-blue-400/10' 
                      : inventoryFile 
                        ? 'border-green-400 bg-green-400/10' 
                        : 'border-gray-600 hover:border-gray-500'
                  }`}
                  onDragEnter={handleDrag}
                  onDragLeave={handleDrag}
                  onDragOver={handleDrag}
                  onDrop={handleDrop}
                >
                  <input
                    id="inventory-file"
                    type="file"
                    onChange={handleFileChange}
                    accept={acceptedFileTypes.join(',')}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                  <div className="text-center">
                    {inventoryFile ? (
                      <div className="flex items-center justify-center space-x-2">
                        <FileText className="h-8 w-8 text-green-400" />
                        <div>
                          <p className="text-sm font-medium text-green-400">{inventoryFile.name}</p>
                          <p className="text-xs text-gray-400">
                            {(inventoryFile.size / 1024).toFixed(1)} KB
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div>
                        <Upload className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                        <p className="text-sm text-gray-300 mb-1">
                          Drop your file here or <span className="text-blue-400">browse</span>
                        </p>
                        <p className="text-xs text-gray-500">
                          Supports {acceptedFileTypes.join(', ')} up to {maxFileSize / (1024 * 1024)}MB
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <Button
                className="w-full bg-blue-600 hover:bg-blue-700 text-white transition-colors duration-200"
                onClick={handleGenerateData}
                disabled={!inventoryFile}
              >
                <Play className="h-4 w-4 mr-2" />
                Upload & Process
              </Button>
            </CardContent>
          </Card>

          {/* Test Order Generation Card */}
          <Card className="bg-gray-800 border-gray-700 hover:bg-gray-750 hover:shadow-xl transition-all duration-300">
            <CardHeader>
              <div className="flex items-center justify-between mb-2">
                <ShoppingCart className="h-8 w-8 text-green-400" />
                <Badge variant="secondary" className="bg-gray-600 text-gray-100 hover:bg-gray-700">
                  Orders
                </Badge>
              </div>
              <CardTitle className="text-xl text-white">Order Creation Script</CardTitle>
              <CardDescription className="text-gray-400">
                Generate test orders for BOPIS and ship-to-home scenarios
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Separator className="bg-gray-700" />

              {/* Number of Orders Input */}
              <div className="space-y-2">
                <Label htmlFor="number-of-orders" className="text-gray-300">
                  Number of Orders
                </Label>
                <Input
                  id="number-of-orders"
                  type="number"
                  min="1"
                  max="100"
                  value={numberOfOrders}
                  onChange={(e) => setNumberOfOrders(parseInt(e.target.value) || 1)}
                  className="bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-blue-500"
                  placeholder="Enter number of orders"
                />
              </div>

              {/* Shipment Type Selection */}
              <div className="space-y-2">
                <Label className="text-gray-300">Shipment Type</Label>
                <Select value={shipmentType} onValueChange={(value: "BOPIS" | "ship-to-home") => setShipmentType(value)}>
                  <SelectTrigger className="bg-gray-700 border-gray-600 text-white hover:bg-gray-600 transition-colors">
                    <SelectValue placeholder="Select shipment type" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-800 border-gray-700 text-white">
                    <SelectItem value="BOPIS" className="hover:bg-gray-700">BOPIS</SelectItem>
                    <SelectItem value="ship-to-home" className="hover:bg-gray-700">Ship to Home</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Customer Type Selection */}
              <div className="space-y-2">
                <Label className="text-gray-300">Customer Type</Label>
                <Select value={customerType} onValueChange={(value: "Guest" | "registered") => setCustomerType(value)}>
                  <SelectTrigger className="bg-gray-700 border-gray-600 text-white hover:bg-gray-600 transition-colors">
                    <SelectValue placeholder="Select customer type" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-800 border-gray-700 text-white">
                    <SelectItem value="Guest" className="hover:bg-gray-700">Guest</SelectItem>
                    <SelectItem value="registered" className="hover:bg-gray-700">Registered</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Generate Button */}
              <Button
                className="w-full bg-green-600 hover:bg-green-700 text-white transition-colors duration-200"
                onClick={handleGenerateOrders}
                disabled={isGeneratingOrders}
              >
                {isGeneratingOrders ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Generating Data...
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4 mr-2" />
                    Generate Data
                  </>
                )}
              </Button>

              {/* Progress indicator when generating */}
              {isGeneratingOrders && (
                <div className="space-y-2">
                  <Progress value={66} className="h-2" />
                  <p className="text-xs text-gray-400 text-center">
                    Creating test orders... Please wait
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Upload Status Card */}
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle className="text-white">Upload Activity</CardTitle>
                  <CardDescription className="text-gray-400">
                    Real-time status of your uploads
                  </CardDescription>
                </div>
                {uploadStatuses.length > 0 && (
                  <Badge variant="outline" className="bg-gray-700 border-gray-600 text-gray-200">
                    {uploadStatuses.length} {uploadStatuses.length === 1 ? 'upload' : 'uploads'}
                  </Badge>
                )}
              </div>
            </CardHeader>
            <CardContent>
              {uploadStatuses.length === 0 ? (
                <div className="text-center py-8">
                  <Clock className="h-12 w-12 text-gray-600 mx-auto mb-2" />
                  <p className="text-gray-400">No recent uploads</p>
                </div>
              ) : (
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {uploadStatuses.map((upload) => (
                    <div
                      key={upload.id}
                      className="p-4 bg-gray-700/50 rounded-lg border border-gray-600"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center space-x-2 flex-1 min-w-0">
                          {getStatusIcon(upload.status)}
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-white truncate">
                              {upload.filename}
                            </p>
                            <p className="text-xs text-gray-400">
                              {formatTime(upload.timestamp)}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge className={`${getStatusColor(upload.status)} text-white text-xs`}>
                            {upload.status.toUpperCase()}
                          </Badge>
                          <button
                            onClick={() => removeUploadStatus(upload.id)}
                            className="text-gray-400 hover:text-white transition-colors"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                      
                      {(upload.status === 'uploading' || upload.status === 'processing') && (
                        <div className="space-y-1">
                          <Progress value={upload.progress} className="h-2" />
                          <p className="text-xs text-gray-400">
                            {upload.status === 'uploading' ? 'Uploading...' : 'Processing...'} {Math.round(upload.progress)}%
                          </p>
                        </div>
                      )}
                      
                      {upload.status === 'failed' && upload.error && (
                        <Alert className="mt-2 border-red-600 bg-red-950/50">
                          <AlertCircle className="h-4 w-4" />
                          <AlertDescription className="text-red-300">
                            {upload.error}
                          </AlertDescription>
                        </Alert>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Success Dialog */}
        <Dialog open={showSuccessDialog} onOpenChange={setShowSuccessDialog}>
          <DialogContent className="bg-gray-800 border-gray-700 text-white">
            <DialogHeader>
              <DialogTitle className="text-xl text-white flex items-center">
                <CheckCircle className="h-6 w-6 text-green-400 mr-2" />
                Test Orders Created Successfully
              </DialogTitle>
              <DialogDescription className="text-gray-400">
                {generatedOrdersCount} test orders have been generated with the following configuration:
                <br />
                • Shipment Type: {shipmentType}
                <br />
                • Customer Type: {customerType}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <p className="text-gray-300">
                You can now download the generated orders in your preferred format:
              </p>
              <div className="flex gap-3">
                <Button
                  onClick={() => handleDownloadOrders('CSV')}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                >
                  <Download className="h-4 w-4 mr-2" />
                  Download as CSV
                </Button>
                <Button
                  onClick={() => handleDownloadOrders('PDF')}
                  className="flex-1 bg-red-600 hover:bg-red-700 text-white"
                >
                  <Download className="h-4 w-4 mr-2" />
                  Download as PDF
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </main>

      {/* AI Chat Sidebar */}
      <AIChatSidebar
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
      />
    </div>
  );
};

export default TestDataGeneration;
