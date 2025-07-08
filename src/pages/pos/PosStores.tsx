import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Minimize2, Maximize2, X, ArrowRight } from "lucide-react";

const PosStores = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    store: "",
    storeFrom: "",
    storeTo: "",
    salesOrganization: "",
    salesOrgFrom: "",
    salesOrgTo: "",
    distributionChannel: "",
    distChannelFrom: "",
    distChannelTo: "",
    storeGroup: "",
    storeGroupFrom: "",
    storeGroupTo: "",
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleNext = () => {
    sessionStorage.setItem("storeData", JSON.stringify(formData));
    toast({
      title: "Store Configuration Saved",
      description: "Proceeding to POS Transactions setup",
    });
    navigate("/pos/dashboard/transactions");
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
          >
            🔙 Back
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
        <div className="bg-white border-2 border-gray-400 shadow-sm max-w-5xl mx-auto">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-100 to-blue-200 border-b-2 border-gray-400 px-4 py-2">
            <h2 className="text-sm font-bold text-gray-800">
              POS Workbench - Store Configuration
            </h2>
          </div>

          {/* Content */}
          <div className="p-6 space-y-8">
            {/* Store Section */}
            <div className="grid grid-cols-12 gap-4 items-center">
              <div className="col-span-2">
                <Label
                  htmlFor="store"
                  className="text-sm text-gray-700 font-medium"
                >
                  Store
                </Label>
              </div>
              <div className="col-span-3">
                <Input
                  id="store"
                  value={formData.store}
                  onChange={(e) => handleInputChange("store", e.target.value)}
                  className="h-8 text-sm border-2 border-gray-400 bg-white"
                />
              </div>
              <div className="col-span-1 text-center text-sm text-gray-500">
                to
              </div>
              <div className="col-span-3">
                <div className="flex gap-2">
                  <Input
                    value={formData.storeFrom}
                    onChange={(e) =>
                      handleInputChange("storeFrom", e.target.value)
                    }
                    className="h-8 text-sm border-2 border-gray-400 bg-white"
                  />
                  <Input
                    value={formData.storeTo}
                    onChange={(e) =>
                      handleInputChange("storeTo", e.target.value)
                    }
                    className="h-8 text-sm border-2 border-gray-400 bg-white"
                  />
                </div>
              </div>
              <div className="col-span-3 flex justify-end">
                <Button
                  variant="outline"
                  size="sm"
                  className="h-8 px-3 text-xs bg-white border-2 border-gray-400"
                >
                  📋
                </Button>
              </div>
            </div>

            {/* Sales Organization Section */}
            <div className="grid grid-cols-12 gap-4 items-center">
              <div className="col-span-2">
                <Label
                  htmlFor="salesOrg"
                  className="text-sm text-gray-700 font-medium"
                >
                  Sales Organization
                </Label>
              </div>
              <div className="col-span-3">
                <Input
                  id="salesOrg"
                  value={formData.salesOrganization}
                  onChange={(e) =>
                    handleInputChange("salesOrganization", e.target.value)
                  }
                  className="h-8 text-sm border-2 border-gray-400 bg-white"
                />
              </div>
              <div className="col-span-1 text-center text-sm text-gray-500">
                to
              </div>
              <div className="col-span-3">
                <div className="flex gap-2">
                  <Input
                    value={formData.salesOrgFrom}
                    onChange={(e) =>
                      handleInputChange("salesOrgFrom", e.target.value)
                    }
                    className="h-8 text-sm border-2 border-gray-400 bg-white"
                  />
                  <Input
                    value={formData.salesOrgTo}
                    onChange={(e) =>
                      handleInputChange("salesOrgTo", e.target.value)
                    }
                    className="h-8 text-sm border-2 border-gray-400 bg-white"
                  />
                </div>
              </div>
              <div className="col-span-3 flex justify-end">
                <Button
                  variant="outline"
                  size="sm"
                  className="h-8 px-3 text-xs bg-white border-2 border-gray-400"
                >
                  📋
                </Button>
              </div>
            </div>

            {/* Distribution Channel Section */}
            <div className="grid grid-cols-12 gap-4 items-center">
              <div className="col-span-2">
                <Label
                  htmlFor="distChannel"
                  className="text-sm text-gray-700 font-medium"
                >
                  Distribution Channel
                </Label>
              </div>
              <div className="col-span-3">
                <Input
                  id="distChannel"
                  value={formData.distributionChannel}
                  onChange={(e) =>
                    handleInputChange("distributionChannel", e.target.value)
                  }
                  className="h-8 text-sm border-2 border-gray-400 bg-white"
                />
              </div>
              <div className="col-span-1 text-center text-sm text-gray-500">
                to
              </div>
              <div className="col-span-3">
                <div className="flex gap-2">
                  <Input
                    value={formData.distChannelFrom}
                    onChange={(e) =>
                      handleInputChange("distChannelFrom", e.target.value)
                    }
                    className="h-8 text-sm border-2 border-gray-400 bg-white"
                  />
                  <Input
                    value={formData.distChannelTo}
                    onChange={(e) =>
                      handleInputChange("distChannelTo", e.target.value)
                    }
                    className="h-8 text-sm border-2 border-gray-400 bg-white"
                  />
                </div>
              </div>
              <div className="col-span-3 flex justify-end">
                <Button
                  variant="outline"
                  size="sm"
                  className="h-8 px-3 text-xs bg-white border-2 border-gray-400"
                >
                  📋
                </Button>
              </div>
            </div>

            {/* Store Group Section */}
            <div className="grid grid-cols-12 gap-4 items-center">
              <div className="col-span-2">
                <Label
                  htmlFor="storeGroup"
                  className="text-sm text-gray-700 font-medium"
                >
                  Store Group
                </Label>
              </div>
              <div className="col-span-3">
                <Input
                  id="storeGroup"
                  value={formData.storeGroup}
                  onChange={(e) =>
                    handleInputChange("storeGroup", e.target.value)
                  }
                  className="h-8 text-sm border-2 border-gray-400 bg-white"
                />
              </div>
              <div className="col-span-1 text-center text-sm text-gray-500">
                to
              </div>
              <div className="col-span-3">
                <div className="flex gap-2">
                  <Input
                    value={formData.storeGroupFrom}
                    onChange={(e) =>
                      handleInputChange("storeGroupFrom", e.target.value)
                    }
                    className="h-8 text-sm border-2 border-gray-400 bg-white"
                  />
                  <Input
                    value={formData.storeGroupTo}
                    onChange={(e) =>
                      handleInputChange("storeGroupTo", e.target.value)
                    }
                    className="h-8 text-sm border-2 border-gray-400 bg-white"
                  />
                </div>
              </div>
              <div className="col-span-3 flex justify-end">
                <Button
                  variant="outline"
                  size="sm"
                  className="h-8 px-3 text-xs bg-white border-2 border-gray-400"
                >
                  📋
                </Button>
              </div>
            </div>
          </div>

          {/* Footer with Next Button */}
          <div className="border-t-2 border-gray-400 bg-gray-50 px-6 py-3 flex justify-end">
            <Button
              data-test-id="next-button"
              onClick={handleNext}
              className="bg-blue-600 hover:bg-blue-700 text-white h-8 px-4 text-sm border-2 border-blue-700"
            >
              <ArrowRight className="h-4 w-4 mr-2" />
              Next: Configure Transactions
            </Button>
          </div>
        </div>

        {/* Status Bar */}
        <div className="mt-4 bg-gray-100 border-2 border-gray-400 px-3 py-1 flex justify-between items-center text-xs max-w-5xl mx-auto">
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

export default PosStores;
