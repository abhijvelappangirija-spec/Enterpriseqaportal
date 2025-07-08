import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { Minimize2, Maximize2, X, ArrowLeft, ArrowRight } from "lucide-react";

const PosTransactions = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    postingDate: "",
    postingDateTo: "",
    transactionIndex: "",
    transactionIndexTo: "",
    posNumber: "",
    posNumberTo: "",
    transactionNumber: "",
    transactionNumberTo: "",
    transactionType: "",
    transactionTypeTo: "",
    startOfTransaction: "",
    startOfTransactionTo: "",
    tasksWithErrors: true,
    tasksWithWarnings: true,
    unprocessedTasks: true,
    allTasksProcessed: true,
  });

  useEffect(() => {
    // Check if store data exists
    const storeData = sessionStorage.getItem("storeData");
    if (!storeData) {
      toast({
        title: "Missing Store Configuration",
        description: "Please complete store setup first",
        variant: "destructive",
      });
      navigate("/pos/dashboard/stores");
    }
  }, [navigate, toast]);

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleProcess = () => {
    // Store transaction data and navigate to results
    sessionStorage.setItem("transactionData", JSON.stringify(formData));
    if (
      formData.transactionNumber &&
      formData.transactionNumber.trim() !== ""
    ) {
      navigate(`/pos/dashboard/results?orderId=${formData.transactionNumber}`);
      toast({
        title: "Processing Transaction Data",
        description: "Generating task overview...",
      });
    }
    toast({
      title: "Enter Transaction Number to view results",
      description:
        "Provide the transaction number in proper format if provided already...",
    });
  };

  const handleBackToStores = () => {
    navigate("/pos/dashboard/stores");
  };

  return (
    <div className="min-h-screen bg-gray-200">
      {/* Window Chrome */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white px-2 py-1 flex items-center justify-between text-sm">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-white/20 rounded-sm flex items-center justify-center">
            <div className="w-2 h-2 bg-white rounded-sm"></div>
          </div>
          <span>SAP Easy Access - [Development] - User DEVELOPER</span>
        </div>
        <div className="flex items-center gap-1">
          <button className="w-6 h-4 bg-white/20 hover:bg-white/30 flex items-center justify-center">
            <Minimize2 className="w-3 h-3" />
          </button>
          <button className="w-6 h-4 bg-white/20 hover:bg-white/30 flex items-center justify-center">
            <Maximize2 className="w-3 h-3" />
          </button>
          <button className="w-6 h-4 bg-red-600 hover:bg-red-700 flex items-center justify-center">
            <X className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Menu Bar */}
      <div className="bg-gray-100 border-b border-gray-300 px-2 py-1">
        <div className="flex gap-4 text-sm">
          <span className="hover:bg-blue-100 px-2 py-1 cursor-pointer">
            System
          </span>
          <span className="hover:bg-blue-100 px-2 py-1 cursor-pointer">
            Edit
          </span>
          <span className="hover:bg-blue-100 px-2 py-1 cursor-pointer">
            Goto
          </span>
          <span className="hover:bg-blue-100 px-2 py-1 cursor-pointer">
            Favorites
          </span>
          <span className="hover:bg-blue-100 px-2 py-1 cursor-pointer">
            Extras
          </span>
          <span className="hover:bg-blue-100 px-2 py-1 cursor-pointer">
            System
          </span>
          <span className="hover:bg-blue-100 px-2 py-1 cursor-pointer">
            Help
          </span>
        </div>
      </div>

      {/* Toolbar */}
      <div className="bg-gray-50 border-b border-gray-300 px-2 py-2">
        <div className="flex gap-1">
          <Button
            variant="outline"
            size="sm"
            className="h-8 px-3 text-xs bg-white border-gray-400"
          >
            💾 Save
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="h-8 px-3 text-xs bg-white border-gray-400"
            onClick={handleBackToStores}
          >
            <ArrowLeft className="w-3 h-3 mr-1" />
            Back
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="h-8 px-3 text-xs bg-white border-gray-400"
          >
            🔄 Refresh
          </Button>
          <div className="w-px bg-gray-400 h-6 mx-1"></div>
          <Button
            variant="outline"
            size="sm"
            className="h-8 px-3 text-xs bg-white border-gray-400"
          >
            📋 List
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="h-8 px-3 text-xs bg-white border-gray-400"
          >
            🖨️ Print
          </Button>
        </div>
      </div>

      <div className="p-4">
        <div className="bg-white border-2 border-gray-400 shadow-sm max-w-4xl mx-auto">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-100 to-blue-200 border-b-2 border-gray-400 px-4 py-2">
            <h2 className="text-sm font-bold text-gray-800">
              POS Workbench - Transaction Configuration
            </h2>
          </div>

          <div className="p-6 space-y-6">
            {/* Display View in Workbench Checkbox */}
            <div className="flex items-center space-x-2">
              <Checkbox id="displayView" defaultChecked />
              <Label htmlFor="displayView" className="text-sm">
                Display View in Workbench
              </Label>
            </div>

            {/* Posting Date */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
              <div>
                <Label
                  htmlFor="postingDate"
                  className="text-sm font-medium text-gray-700"
                >
                  Posting Date
                </Label>
                <Input
                  id="postingDate"
                  type="date"
                  value={formData.postingDate}
                  onChange={(e) =>
                    handleInputChange("postingDate", e.target.value)
                  }
                  className="h-8 text-sm border-2 border-gray-400 bg-white"
                />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-gray-500 text-sm">to</span>
                <Input
                  type="date"
                  value={formData.postingDateTo}
                  onChange={(e) =>
                    handleInputChange("postingDateTo", e.target.value)
                  }
                  className="h-8 text-sm border-2 border-gray-400 bg-white"
                />
              </div>
              <Button
                variant="outline"
                size="sm"
                className="h-8 px-3 text-xs bg-white border-2 border-gray-400"
              >
                📋
              </Button>
            </div>

            {/* Transaction Index */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
              <div>
                <Label
                  htmlFor="transactionIndex"
                  className="text-sm font-medium text-gray-700"
                >
                  Transaction Index
                </Label>
                <Input
                  id="transactionIndex"
                  value={formData.transactionIndex}
                  onChange={(e) =>
                    handleInputChange("transactionIndex", e.target.value)
                  }
                  placeholder="Enter transaction index"
                  className="h-8 text-sm border-2 border-gray-400 bg-white"
                />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-gray-500 text-sm">to</span>
                <Input
                  value={formData.transactionIndexTo}
                  onChange={(e) =>
                    handleInputChange("transactionIndexTo", e.target.value)
                  }
                  placeholder="To"
                  className="h-8 text-sm border-2 border-gray-400 bg-white"
                />
              </div>
              <Button
                variant="outline"
                size="sm"
                className="h-8 px-3 text-xs bg-white border-2 border-gray-400"
              >
                📋
              </Button>
            </div>

            {/* POS Number */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
              <div>
                <Label
                  htmlFor="posNumber"
                  className="text-sm font-medium text-gray-700"
                >
                  POS Number
                </Label>
                <Input
                  id="posNumber"
                  value={formData.posNumber}
                  onChange={(e) =>
                    handleInputChange("posNumber", e.target.value)
                  }
                  placeholder="Enter POS number"
                  className="h-8 text-sm border-2 border-gray-400 bg-white"
                />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-gray-500 text-sm">to</span>
                <Input
                  value={formData.posNumberTo}
                  onChange={(e) =>
                    handleInputChange("posNumberTo", e.target.value)
                  }
                  placeholder="To"
                  className="h-8 text-sm border-2 border-gray-400 bg-white"
                />
              </div>
              <Button
                variant="outline"
                size="sm"
                className="h-8 px-3 text-xs bg-white border-2 border-gray-400"
              >
                📋
              </Button>
            </div>

            {/* Transaction Number */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
              <div>
                <Label
                  htmlFor="transactionNumber"
                  className="text-sm font-medium text-gray-700"
                >
                  Transaction Number
                </Label>
                <Input
                  data-test-id="transaction-number-input"
                  id="transactionNumber"
                  value={formData.transactionNumber}
                  onChange={(e) =>
                    handleInputChange("transactionNumber", e.target.value)
                  }
                  className="h-8 text-sm border-2 border-gray-400 bg-white"
                />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-gray-500 text-sm">to</span>
                <Input
                  value={formData.transactionNumberTo}
                  onChange={(e) =>
                    handleInputChange("transactionNumberTo", e.target.value)
                  }
                  placeholder="To"
                  className="h-8 text-sm border-2 border-gray-400 bg-white"
                />
              </div>
              <Button
                variant="outline"
                size="sm"
                className="h-8 px-3 text-xs bg-white border-2 border-gray-400"
              >
                📋
              </Button>
            </div>

            {/* Transaction Status */}
            <div className="border-2 border-gray-400 rounded-sm p-4 bg-gray-50">
              <Label className="text-sm font-bold mb-3 block text-gray-800">
                Transaction Status
              </Label>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="tasksWithErrors"
                    checked={formData.tasksWithErrors}
                    onCheckedChange={(checked) =>
                      handleInputChange("tasksWithErrors", checked)
                    }
                  />
                  <Label htmlFor="tasksWithErrors" className="text-sm">
                    Tasks with Errors Exist
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="tasksWithWarnings"
                    checked={formData.tasksWithWarnings}
                    onCheckedChange={(checked) =>
                      handleInputChange("tasksWithWarnings", checked)
                    }
                  />
                  <Label htmlFor="tasksWithWarnings" className="text-sm">
                    Tasks with Warnings Exist
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="unprocessedTasks"
                    checked={formData.unprocessedTasks}
                    onCheckedChange={(checked) =>
                      handleInputChange("unprocessedTasks", checked)
                    }
                  />
                  <Label htmlFor="unprocessedTasks" className="text-sm">
                    Unprocessed Tasks Exist
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="allTasksProcessed"
                    checked={formData.allTasksProcessed}
                    onCheckedChange={(checked) =>
                      handleInputChange("allTasksProcessed", checked)
                    }
                  />
                  <Label htmlFor="allTasksProcessed" className="text-sm">
                    All Tasks Processed Successfully
                  </Label>
                </div>
              </div>
            </div>

            <div className="flex justify-between pt-4">
              <Button
                variant="outline"
                onClick={handleBackToStores}
                className="bg-white border-2 border-gray-400 hover:bg-gray-100"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Stores
              </Button>
              <Button
                data-test-id="process-button"
                onClick={handleProcess}
                className="bg-blue-600 hover:bg-blue-700 text-white border-2 border-blue-700"
              >
                <ArrowRight className="h-4 w-4 mr-2" />
                Process & View Results
              </Button>
            </div>
          </div>
        </div>

        {/* Status Bar */}
        <div className="mt-4 bg-gray-100 border-2 border-gray-400 px-3 py-1 flex justify-between items-center text-xs max-w-4xl mx-auto">
          <div className="flex gap-4">
            <span>System: PRD Client: 100</span>
            <span>User: DEVELOPER</span>
            <span>Date: 07.03.2025</span>
            <span>Time: 14:32:15</span>
          </div>
          <div className="flex gap-2">
            <span className="bg-green-200 px-2 py-1 border border-green-400">
              Online
            </span>
            <span>Transaction: SM30</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PosTransactions;
