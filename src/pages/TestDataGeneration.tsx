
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
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

interface UploadStatus {
  id: string;
  filename: string;
  status: 'uploading' | 'processing' | 'completed' | 'failed';
  progress: number;
  timestamp: Date;
  error?: string;
}

interface OrderItem {
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

interface ShippingAddress {
  firstName: string;
  lastName: string;
  address1: string;
  address2?: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

interface TestOrder {
  orderNumber: string;
  orderDate: string;
  customerType: string;
  shipmentType: string;
  items: OrderItem[];
  productSubtotal: number;
  shippingHandlingFee: number;
  discount: number;
  tax: number;
  totalAmount: number;
  shippingAddress: ShippingAddress;
  billingAddress: ShippingAddress;
  paymentMethod: string;
  orderStatus: string;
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

  // Sample product data for generating test orders
  const sampleProducts = [
    { id: 'PROD001', name: 'Classic Cotton T-Shirt', price: 29.99 },
    { id: 'PROD002', name: 'Premium Denim Jeans', price: 89.99 },
    { id: 'PROD003', name: 'Elegant Blouse', price: 59.99 },
    { id: 'PROD004', name: 'Comfortable Sneakers', price: 79.99 },
    { id: 'PROD005', name: 'Designer Handbag', price: 149.99 },
    { id: 'PROD006', name: 'Wool Sweater', price: 99.99 },
    { id: 'PROD007', name: 'Silk Scarf', price: 39.99 },
    { id: 'PROD008', name: 'Leather Jacket', price: 199.99 },
  ];

  const sampleAddresses = [
    {
      firstName: 'John',
      lastName: 'Smith',
      address1: '123 Main Street',
      address2: 'Apt 4B',
      city: 'New York',
      state: 'NY',
      zipCode: '10001',
      country: 'USA'
    },
    {
      firstName: 'Sarah',
      lastName: 'Johnson',
      address1: '456 Oak Avenue',
      address2: '',
      city: 'Los Angeles',
      state: 'CA',
      zipCode: '90210',
      country: 'USA'
    },
    {
      firstName: 'Michael',
      lastName: 'Brown',
      address1: '789 Pine Road',
      address2: 'Unit 12',
      city: 'Chicago',
      state: 'IL',
      zipCode: '60601',
      country: 'USA'
    }
  ];

  // Generate sample test orders
  const generateSampleOrders = (count: number): TestOrder[] => {
    const orders: TestOrder[] = [];
    
    for (let i = 0; i < count; i++) {
      const orderNumber = `ORD-${Date.now()}-${String(i + 1).padStart(3, '0')}`;
      const orderDate = new Date().toISOString().split('T')[0];
      
      // Generate random items (1-4 items per order)
      const itemCount = Math.floor(Math.random() * 4) + 1;
      const selectedProducts = sampleProducts
        .sort(() => 0.5 - Math.random())
        .slice(0, itemCount);
      
      const items: OrderItem[] = selectedProducts.map(product => {
        const quantity = Math.floor(Math.random() * 3) + 1;
        return {
          productId: product.id,
          productName: product.name,
          quantity,
          unitPrice: product.price,
          totalPrice: product.price * quantity
        };
      });
      
      const productSubtotal = items.reduce((sum, item) => sum + item.totalPrice, 0);
      const shippingHandlingFee = shipmentType === 'BOPIS' ? 0 : 9.99;
      const discount = Math.random() > 0.7 ? productSubtotal * 0.1 : 0; // 10% discount 30% of the time
      const tax = (productSubtotal - discount + shippingHandlingFee) * 0.08; // 8% tax
      const totalAmount = productSubtotal - discount + shippingHandlingFee + tax;
      
      const shippingAddress = sampleAddresses[Math.floor(Math.random() * sampleAddresses.length)];
      
      orders.push({
        orderNumber,
        orderDate,
        customerType,
        shipmentType,
        items,
        productSubtotal,
        shippingHandlingFee,
        discount,
        tax,
        totalAmount,
        shippingAddress,
        billingAddress: shippingAddress, // Same as shipping for simplicity
        paymentMethod: Math.random() > 0.5 ? 'Credit Card' : 'PayPal',
        orderStatus: 'Pending'
      });
    }
    
    return orders;
  };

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

  // Generate CSV content from orders
  const generateCSV = (orders: TestOrder[]): string => {
    const headers = [
      'Order Number',
      'Order Date',
      'Customer Type',
      'Shipment Type',
      'Product Subtotal',
      'Shipping & Handling Fee',
      'Discount',
      'Tax',
      'Total Amount',
      'Payment Method',
      'Order Status',
      'Shipping Address',
      'Billing Address',
      'Items (Product ID, Name, Quantity, Unit Price, Total Price)'
    ];

    const rows = orders.map(order => {
      const itemsString = order.items
        .map(item => `${item.productId}|${item.productName}|${item.quantity}|${item.unitPrice}|${item.totalPrice}`)
        .join(';');
      
      const shippingAddress = `${order.shippingAddress.firstName} ${order.shippingAddress.lastName}, ${order.shippingAddress.address1}, ${order.shippingAddress.city}, ${order.shippingAddress.state} ${order.shippingAddress.zipCode}`;
      const billingAddress = `${order.billingAddress.firstName} ${order.billingAddress.lastName}, ${order.billingAddress.address1}, ${order.billingAddress.city}, ${order.billingAddress.state} ${order.billingAddress.zipCode}`;

      return [
        order.orderNumber,
        order.orderDate,
        order.customerType,
        order.shipmentType,
        order.productSubtotal.toFixed(2),
        order.shippingHandlingFee.toFixed(2),
        order.discount.toFixed(2),
        order.tax.toFixed(2),
        order.totalAmount.toFixed(2),
        order.paymentMethod,
        order.orderStatus,
        shippingAddress,
        billingAddress,
        itemsString
      ];
    });

    return [headers, ...rows].map(row => 
      row.map(field => `"${field}"`).join(',')
    ).join('\n');
  };

  // Generate PDF from orders
  const generatePDF = (orders: TestOrder[]): void => {
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    let yPosition = 20;

    // Add title
    doc.setFontSize(20);
    doc.setFont('helvetica', 'bold');
    doc.text('Test Order Report', pageWidth / 2, yPosition, { align: 'center' });
    yPosition += 15;

    // Add generation info
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text(`Generated on: ${new Date().toLocaleString()}`, 20, yPosition);
    doc.text(`Total Orders: ${orders.length}`, pageWidth - 60, yPosition);
    yPosition += 20;

    // Add summary table
    const summaryData = [
      ['Order Number', 'Date', 'Customer Type', 'Shipment Type', 'Total Amount', 'Status']
    ];

    orders.forEach(order => {
      summaryData.push([
        order.orderNumber,
        order.orderDate,
        order.customerType,
        order.shipmentType,
        `$${order.totalAmount.toFixed(2)}`,
        order.orderStatus
      ]);
    });

    autoTable(doc, {
      head: [summaryData[0]],
      body: summaryData.slice(1),
      startY: yPosition,
      styles: { fontSize: 8 },
      headStyles: { fillColor: [66, 139, 202] },
      margin: { left: 20, right: 20 }
    });

    yPosition = (doc as any).lastAutoTable.finalY + 20;

    // Add detailed order information
    orders.forEach((order, index) => {
      if (yPosition > pageHeight - 100) {
        doc.addPage();
        yPosition = 20;
      }

      // Order header
      doc.setFontSize(14);
      doc.setFont('helvetica', 'bold');
      doc.text(`Order Details - ${order.orderNumber}`, 20, yPosition);
      yPosition += 10;

      // Order info
      doc.setFontSize(10);
      doc.setFont('helvetica', 'normal');
      doc.text(`Date: ${order.orderDate}`, 20, yPosition);
      doc.text(`Customer Type: ${order.customerType}`, 20, yPosition + 5);
      doc.text(`Shipment Type: ${order.shipmentType}`, 20, yPosition + 10);
      doc.text(`Payment Method: ${order.paymentMethod}`, 20, yPosition + 15);
      yPosition += 25;

      // Items table
      const itemsData = [
        ['Product ID', 'Product Name', 'Quantity', 'Unit Price', 'Total Price']
      ];

      order.items.forEach(item => {
        itemsData.push([
          item.productId,
          item.productName,
          item.quantity.toString(),
          `$${item.unitPrice.toFixed(2)}`,
          `$${item.totalPrice.toFixed(2)}`
        ]);
      });

      autoTable(doc, {
        head: [itemsData[0]],
        body: itemsData.slice(1),
        startY: yPosition,
        styles: { fontSize: 8 },
        headStyles: { fillColor: [52, 152, 219] },
        margin: { left: 20, right: 20 }
      });

      yPosition = (doc as any).lastAutoTable.finalY + 10;

      // Order summary
      doc.setFontSize(10);
      doc.setFont('helvetica', 'bold');
      doc.text('Order Summary:', 20, yPosition);
      yPosition += 8;

      doc.setFont('helvetica', 'normal');
      doc.text(`Product Subtotal: $${order.productSubtotal.toFixed(2)}`, 20, yPosition);
      doc.text(`Shipping & Handling: $${order.shippingHandlingFee.toFixed(2)}`, 20, yPosition + 5);
      doc.text(`Discount: -$${order.discount.toFixed(2)}`, 20, yPosition + 10);
      doc.text(`Tax: $${order.tax.toFixed(2)}`, 20, yPosition + 15);
      doc.setFont('helvetica', 'bold');
      doc.text(`Total Amount: $${order.totalAmount.toFixed(2)}`, 20, yPosition + 20);
      yPosition += 35;

      // Shipping address
      doc.setFont('helvetica', 'bold');
      doc.text('Shipping Address:', 20, yPosition);
      yPosition += 8;

      doc.setFont('helvetica', 'normal');
      doc.text(`${order.shippingAddress.firstName} ${order.shippingAddress.lastName}`, 20, yPosition);
      doc.text(order.shippingAddress.address1, 20, yPosition + 5);
      if (order.shippingAddress.address2) {
        doc.text(order.shippingAddress.address2, 20, yPosition + 10);
        yPosition += 5;
      }
      doc.text(`${order.shippingAddress.city}, ${order.shippingAddress.state} ${order.shippingAddress.zipCode}`, 20, yPosition + 10);
      doc.text(order.shippingAddress.country, 20, yPosition + 15);
      yPosition += 30;

      // Add separator between orders
      if (index < orders.length - 1) {
        doc.setDrawColor(200, 200, 200);
        doc.line(20, yPosition, pageWidth - 20, yPosition);
        yPosition += 10;
      }
    });

    // Save the PDF
    doc.save(`test-orders-${new Date().toISOString().split('T')[0]}.pdf`);
  };

  const handleDownloadOrders = (format: 'CSV' | 'PDF') => {
    const orders = generateSampleOrders(generatedOrdersCount);
    
    if (format === 'CSV') {
      const csvContent = generateCSV(orders);
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement('a');
      const url = URL.createObjectURL(blob);
      link.setAttribute('href', url);
      link.setAttribute('download', `test-orders-${new Date().toISOString().split('T')[0]}.csv`);
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      toast({
        title: "CSV Download Complete",
        description: `${generatedOrdersCount} orders downloaded as CSV.`,
      });
    } else if (format === 'PDF') {
      generatePDF(orders);
      
      toast({
        title: "PDF Download Complete",
        description: `${generatedOrdersCount} orders downloaded as PDF.`,
      });
    }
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
            Test Data Generators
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
                          <Badge variant="outline" className={`${getStatusColor(upload.status)} text-white text-xs`}>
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
