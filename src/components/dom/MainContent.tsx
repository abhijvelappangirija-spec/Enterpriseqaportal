import React, { useState } from "react";
import { Search } from "lucide-react";

export const MainContent = () => {
  const [orderNumber, setOrderNumber] = useState("");
  const [searchField, setSearchField] = useState("");

  return (
    <div className="flex-1 p-8 bg-gray-50">
      <div className="max-w-md mx-auto">
        <div className="bg-white border-2 border-gray-300 rounded-lg p-6 shadow-sm">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-3xl font-bold text-gray-800">ORD</h1>
            <div className="w-8 h-8 bg-gray-800 rounded flex items-center justify-center">
              <div className="w-4 h-2 bg-white rounded-sm"></div>
            </div>
          </div>

          {/* Form Fields */}
          <div className="space-y-4">
            <div className="relative">
              <input
                data-test-id="order-number-input"
                type="text"
                placeholder="order number"
                value={orderNumber}
                onChange={(e) => {
                  setOrderNumber(e.target.value);
                }}
                className="w-full px-3 py-2 border border-gray-300 rounded text-sm placeholder-gray-500 focus:outline-none focus:border-blue-500"
              />
              <button className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600">
                <Search
                  className="w-4 h-4"
                  onClick={() => {
                    sessionStorage.setItem("orderNumber", orderNumber);
                    window.location.href = `/dom/order-details?orderNumber=${orderNumber}`;
                  }}
                />
              </button>
            </div>

            <div className="relative">
              <input
                type="text"
                placeholder="name, email, phone"
                value={searchField}
                onChange={(e) => setSearchField(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded text-sm placeholder-gray-500 focus:outline-none focus:border-blue-500"
              />
              <button className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600">
                <Search className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
