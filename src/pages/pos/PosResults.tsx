/* eslint-disable @typescript-eslint/no-explicit-any */

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { RefreshCw, Minimize2, Maximize2, X, ArrowLeft } from "lucide-react";
import { InvoiceModal } from "@/components/InvoiceModal";
import CenteredLoader from "@/components/CenteredLoader";

const PosResults = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [storeData, setStoreData] = useState<any>(null);
  const [transactionData, setTransactionData] = useState<any>(null);

  const [invoiceData, setInvoiceData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [open, setOpen] = useState(false);

  const handleRowClick = () => {
    setOpen(true);
  };

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const orderId = params.get("orderId");

    if (!orderId) {
      setError("No orderId found in search params");
      setLoading(false);
      return;
    }

    fetch(`${import.meta.env.VITE_END_TO_END_API_BASE_URL}/invoiceQuery`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ orderId }),
    })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        return res.json();
      })
      .then((data) => {
        setInvoiceData(data?.invoices?.[0]);
        console.log("Fetched Invoice Data:", data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const tasks = [
    {
      code: "1001",
      task: "Check for Duplicate Transaction Numbers",
      status: "4 - Completed",
    },
    {
      code: "1002",
      task: "Check for Receipt Numbers Without Corresponding Transactions",
      status: "4 - Completed",
    },
    {
      code: "ZBAL",
      task: "Balancing of Sale Transaction",
      status: "4 - Completed",
    },
    { code: "0010", task: "Generate IDoc WPUBON", status: "4 - Completed" },
    {
      code: "0001",
      task: "Supply BW Immediately, Non-Aggregated",
      status: "4 - Completed",
    },
  ];

  useEffect(() => {
    const storedStoreData = sessionStorage.getItem("storeData");
    const storedTransactionData = sessionStorage.getItem("transactionData");

    if (!storedStoreData || !storedTransactionData) {
      toast({
        title: "Missing Configuration Data",
        description: "Please complete the setup process",
        variant: "destructive",
      });
      navigate("/pos/dashboard/stores");
      return;
    }

    setStoreData(JSON.parse(storedStoreData));
    setTransactionData(JSON.parse(storedTransactionData));
  }, [navigate, toast]);

  const handleExecute = () => {
    toast({
      title: "Executing Tasks",
      description: "Processing sales movement data...",
    });
  };

  const handleBackToTransactions = () => {
    navigate("/pos/dashboard/transactions");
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
            onClick={handleBackToTransactions}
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
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Left Panel - Task Processing */}
          <div className="lg:col-span-2">
            <div className="bg-white border-2 border-gray-400 shadow-sm">
              <div className="bg-gradient-to-r from-blue-100 to-blue-200 border-b-2 border-gray-400 px-3 py-2">
                <h3 className="text-sm font-bold text-gray-800">
                  Sales Movement 831 07/03/2025
                </h3>
                <p className="text-xs text-gray-600">
                  Task Status Overview: 1323125149
                </p>
              </div>

              <div className="p-0">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-gray-100 border-b border-gray-300">
                      <th className="px-3 py-2 text-left text-xs font-medium text-gray-700 border-r border-gray-300">
                        Code
                      </th>
                      <th className="px-3 py-2 text-left text-xs font-medium text-gray-700 border-r border-gray-300">
                        Task
                      </th>
                      <th className="px-3 py-2 text-left text-xs font-medium text-gray-700 border-r border-gray-300">
                        M...R...
                      </th>
                      <th className="px-3 py-2 text-left text-xs font-medium text-gray-700">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {tasks.map((task, index) => (
                      <tr
                        key={index}
                        className="border-b border-gray-200 hover:bg-blue-50"
                      >
                        <td className="px-3 py-2 text-xs border-r border-gray-200">
                          {task.code}
                        </td>
                        <td className="px-3 py-2 text-xs border-r border-gray-200">
                          {task.task}
                        </td>
                        <td className="px-3 py-2 border-r border-gray-200">
                          <div className="flex gap-1">
                            <button className="w-5 h-5 bg-gray-200 border border-gray-400 hover:bg-gray-300 flex items-center justify-center text-xs">
                              ⚙
                            </button>
                            <button className="w-5 h-5 bg-green-200 border border-green-400 hover:bg-green-300 flex items-center justify-center text-xs">
                              ✓
                            </button>
                            <button className="w-5 h-5 bg-green-500 border border-green-600 text-white flex items-center justify-center text-xs">
                              ■
                            </button>
                          </div>
                        </td>
                        <td className="px-3 py-2 text-xs">
                          <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs border border-green-300">
                            {task.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mt-2 flex gap-1">
              <Button
                variant="outline"
                size="sm"
                className="h-7 w-8 bg-white border-gray-400 text-xs"
              >
                📄
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="h-7 w-8 bg-white border-gray-400 text-xs"
              >
                📋
              </Button>
            </div>
          </div>

          {/* Right Panel - Overview */}
          <div>
            <div className="bg-white border-2 border-gray-400 shadow-sm">
              <div className="bg-gray-100 border-b border-gray-300 px-3 py-2">
                <div className="flex gap-1">
                  <button className="bg-blue-500 text-white px-3 py-1 text-xs border border-blue-600">
                    Overview
                  </button>
                  <button className="bg-gray-200 text-gray-700 px-3 py-1 text-xs border border-gray-400 hover:bg-gray-300">
                    Document Flow
                  </button>
                  <button className="bg-gray-200 text-gray-700 px-3 py-1 text-xs border border-gray-400 hover:bg-gray-300">
                    Messages
                  </button>
                </div>
              </div>

              <div className="p-3 space-y-3">
                <div className="space-y-1 text-xs">
                  <div>
                    <strong>Overview:</strong> Sales Movement
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-500 border border-green-600"></div>
                    <span>1 | {invoiceData?.invoiceTotal} USD</span>
                  </div>
                  <div>
                    <strong>Posting Date:</strong>{" "}
                    {new Date(
                      invoiceData?.invoiceDate?.toLocaleString()
                    ).toLocaleDateString("en-US")}
                  </div>
                  <div>
                    <strong>Store:</strong>{" "}
                    {invoiceData?.retail?.locationNum ??
                      invoiceData?.locationNum}
                  </div>
                </div>

                <div className="border-t border-gray-300 pt-3">
                  <div className="flex gap-1 mb-3">
                    <button className="w-6 h-6 bg-gray-200 border border-gray-400 hover:bg-gray-300 flex items-center justify-center text-xs">
                      📊
                    </button>
                    <button className="w-6 h-6 bg-gray-200 border border-gray-400 hover:bg-gray-300 flex items-center justify-center text-xs">
                      📋
                    </button>
                    <button className="w-6 h-6 bg-gray-200 border border-gray-400 hover:bg-gray-300 flex items-center justify-center text-xs">
                      🔍
                    </button>
                    <button className="w-6 h-6 bg-gray-200 border border-gray-400 hover:bg-gray-300 flex items-center justify-center text-xs">
                      📄
                    </button>
                    <button className="w-6 h-6 bg-gray-200 border border-gray-400 hover:bg-gray-300 flex items-center justify-center text-xs">
                      🖨️
                    </button>
                    <button className="w-6 h-6 bg-gray-200 border border-gray-400 hover:bg-gray-300 flex items-center justify-center text-xs">
                      📧
                    </button>
                  </div>

                  <div className="border border-gray-300">
                    <table className="w-full text-xs">
                      <thead>
                        <tr className="bg-gray-100 border-b border-gray-300">
                          <th className="px-2 py-1 text-left border-r border-gray-300">
                            St...
                          </th>
                          <th className="px-2 py-1 text-left border-r border-gray-300">
                            Trans Ind.
                          </th>
                          <th className="px-2 py-1 text-left border-r border-gray-300">
                            Sales Totals
                          </th>
                          <th className="px-2 py-1 text-left border-r border-gray-300">
                            Cur.
                          </th>
                          <th className="px-2 py-1 text-left border-r border-gray-300">
                            Type
                          </th>
                          <th className="px-2 py-1 text-left border-r border-gray-300">
                            POS Number
                          </th>
                          <th className="px-2 py-1 text-left">Tran</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr
                          className="border-b border-gray-200 cursor-pointer hover:bg-gray-100"
                          onClick={handleRowClick}
                        >
                          <td className="px-2 py-1 border-r border-gray-200">
                            <div className="flex items-center gap-1">
                              <div className="w-2 h-2 bg-green-500 border border-green-600"></div>
                              <div className="w-2 h-2 bg-blue-500 border border-blue-600"></div>
                              <div className="w-2 h-2 bg-green-500 border border-green-600"></div>
                            </div>
                          </td>
                          <td className="px-2 py-1 border-r border-gray-200">
                            6
                          </td>
                          <td className="px-2 py-1 border-r border-gray-200">
                            {invoiceData?.invoiceTotal}
                          </td>
                          <td className="px-2 py-1 border-r border-gray-200">
                            USD
                          </td>
                          <td className="px-2 py-1 border-r border-gray-200">
                            T001
                          </td>
                          <td className="px-2 py-1 border-r border-gray-200">
                            2
                          </td>
                          <td className="px-2 py-1">
                            {invoiceData?.invoiceNumber}
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <div className="mt-3">
                    <span className="bg-green-100 text-green-800 px-2 py-1 text-xs border border-green-300">
                      All Tasks Processed Successfully
                    </span>
                  </div>
                </div>

                <div className="flex gap-2 pt-3 border-t border-gray-300">
                  <Button
                    onClick={handleExecute}
                    className="bg-blue-600 hover:bg-blue-700 text-white h-8 px-4 text-xs border-2 border-blue-700"
                  >
                    <RefreshCw className="h-3 w-3 mr-1" />
                    Execute (F8)
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Status Bar */}
        <div className="mt-4 bg-gray-100 border-2 border-gray-400 px-3 py-1 flex justify-between items-center text-xs">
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

        <div className="mt-4 flex justify-center gap-2">
          <Button
            variant="outline"
            data-test-id="back-to-stores-button"
            onClick={handleBackToStores}
            className="bg-white border-2 border-gray-400 hover:bg-gray-100"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Stores
          </Button>
          <Button
            data-test-id="back-to-transactions-button"
            variant="outline"
            onClick={handleBackToTransactions}
            className="bg-white border-2 border-gray-400 hover:bg-gray-100"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Transactions
          </Button>
        </div>
      </div>
      {loading && <CenteredLoader />}
      <InvoiceModal open={open} onOpenChange={setOpen} data={invoiceData} />
    </div>
  );
};

export default PosResults;
