import React, { useEffect, useState } from "react";
import {
  ChevronDown,
  Search,
  AlertTriangle,
  User,
  Truck,
  ArrowRightLeft,
  Bell,
  ChevronRight,
} from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import orderUpdateData from "./orderUpdateData.json";
import { buildPayload } from "./helper";

export const DomOrderUpdate = (props) => {
  const searchParams = new URLSearchParams(window.location.search);
  const orderNumber =
    searchParams?.get("orderNumber") ?? sessionStorage.getItem("orderNumber");
  const [showModal, setShowModal] = useState(false);
  const [displayButton, setDisplayButton] = useState(true);

  const ordersCount = orderUpdateData.ordersList.orders.length + 1;

  const placedOrder = React.useMemo(
    () => ({
      priority: 1,
      orderNumber: orderNumber,
      referenceOrder: "75000132323",
      status: "Accepted",
      orderType: "Customer Order",
      deliveryType: "Ship from store",
      numberOfLines: 1,
      customerName:
        props?.orderData?.customer?.name?.first &&
        props?.orderData?.customer?.name?.last
          ? props.orderData.customer.name.first +
            " " +
            props.orderData.customer.name.last
          : "John Doe",
      created: props?.orderData?.orderDate ?? new Date().toLocaleDateString(),
      designatedServiceLevel: "Priority",
      hasWarning: true,
    }),
    [
      orderNumber,
      props?.orderData?.customer?.name?.first,
      props?.orderData?.customer?.name?.last,
      props?.orderData?.orderDate,
    ]
  );

  const [data, setData] = useState({
    ...orderUpdateData,
    ordersList: {
      ...orderUpdateData.ordersList,
      orders: [placedOrder, ...orderUpdateData.ordersList.orders],
    },
  });

  useEffect(() => {
    setData({
      ...orderUpdateData,
      ordersList: {
        ...orderUpdateData.ordersList,
        orders: [placedOrder, ...orderUpdateData.ordersList.orders],
      },
    });
  }, [placedOrder]);

  const getSectionIcon = (title: string) => {
    switch (title) {
      case "Customer Pick-Up":
        return <User className="w-4 h-4" />;
      case "Customer Shipments":
        return <Truck className="w-4 h-4" />;
      case "Transfers":
        return <ArrowRightLeft className="w-4 h-4" />;
      case "Alerts":
        return <Bell className="w-4 h-4" />;
      default:
        return null;
    }
  };

  const handleSubmit = async () => {
    // console.log("Submitting payload:", payload);
    const allocationLength = props.allocateOrderData?.allocations?.length ?? 0;
    const results = [];
    try {
      for (let i = 0; i < allocationLength; i++) {
        const isBopis =
          props.allocateOrderData?.allocations?.[i]?.shipMethod === "BOPIS";
        const payload = buildPayload(
          props.orderData,
          props.allocateOrderData?.allocations?.[i],
          isBopis
        );
        const bopisPayloadRemove = [
          "shipToAddress",
          "totalCartons",
          "shipDate",
        ];
        const bopisPayload = isBopis
          ? Object.fromEntries(
              Object.entries(payload).filter(
                ([key]) => !bopisPayloadRemove.includes(key)
              )
            )
          : null;
        // console.log("### BOPIS Payload:", bopisPayload);
        try {
          const now = new Date();
          const isoString = now.toISOString().split("Z")[0];
          const response = await fetch(
            `${import.meta.env.VITE_END_TO_END_API_BASE_URL}/CreateStoreOrDCShipment`,
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: !isBopis
                ? JSON.stringify(payload)
                : JSON.stringify(bopisPayload),
            }
          );

          if (!response.ok) {
            console.error(`HTTP error! status: ${response.status}`);
          }

          const data = await response.json();
          if (isBopis) {
            const responsePickedUp = await fetch(
              `${import.meta.env.VITE_END_TO_END_API_BASE_URL}/shipmentPickedUp`,
              {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify({
                  allocationId: data?.shipmentNum ?? "",
                  shipmentNum: data?.shipmentNum ?? "",
                  trackingDetails: [
                    {
                      event: "Picked Up",
                      eventId: null,
                      timestamp: isoString,
                      shipmentCarrier: null,
                      location: "3173",
                    },
                  ],
                }),
              }
            );

            if (!responsePickedUp.ok) {
              console.error(`HTTP error! status: ${responsePickedUp.status}`);
            }

            const pickedUpData = await responsePickedUp.json();
            results.push(pickedUpData);
          } else {
            results.push(data);
          }
        } catch (error) {
          console.error("Error creating shipment:", error);
          console.error("Shipment might have already shipped");
        } finally {
          setShowModal(false);
        }
      }
      return results;
    } catch (error) {
      console.error("Error in handleSubmit:", error);
      setShowModal(false);
      return;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Pick Queue Sidebar */}
      <div className="w-8 bg-blue-500 flex flex-col items-center justify-center relative flex-shrink-0">
        <div className="transform -rotate-90 text-white text-xs font-medium whitespace-nowrap origin-center">
          Pick Queue
        </div>
        <div className="absolute bottom-4">
          <ChevronRight className="w-4 h-4 text-white" />
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 bg-white flex flex-col min-w-0">
        {/* Blue Header */}
        <div className="bg-blue-500 text-white p-3 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center">
              <span className="text-xs">📋</span>
            </div>
            <span className="font-medium">{data.storeOrders.title}</span>
          </div>
          <div className="text-right text-sm">3259</div>
        </div>

        {/* Header with Actions and Tools */}
        <div className="bg-blue-400 px-3 py-1 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center space-x-4">
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center space-x-1 text-white text-sm hover:bg-blue-500 px-2 py-1 rounded">
                <span>Actions</span>
                <ChevronDown className="w-3 h-3" />
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-white">
                <DropdownMenuItem>Accept Orders</DropdownMenuItem>
                <DropdownMenuItem>Print Pick Lists</DropdownMenuItem>
                <DropdownMenuItem>Update Status</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center space-x-1 text-white text-sm hover:bg-blue-500 px-2 py-1 rounded">
                <span>Tools</span>
                <ChevronDown className="w-3 h-3" />
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-white">
                <DropdownMenuItem>Export Data</DropdownMenuItem>
                <DropdownMenuItem>Import Orders</DropdownMenuItem>
                <DropdownMenuItem>Bulk Update</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          <div className="text-white text-sm">3259</div>
        </div>

        {/* Tabs */}
        <div className="bg-blue-400 px-3 flex-shrink-0">
          <div className="flex">
            <div className="bg-blue-500 text-white px-4 py-2 text-sm font-medium">
              Orders
            </div>
            <div className="bg-blue-300 text-blue-800 px-4 py-2 text-sm font-medium">
              Alerts
            </div>
          </div>
        </div>

        {/* Content Container - No horizontal scroll here */}
        <div className="flex-1 p-4 bg-gray-100 space-y-4">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {Object.entries(data.storeOrders.sections).map(([key, section]) => (
              <div
                key={key}
                className="bg-white border border-gray-300 rounded"
              >
                {/* Card Header */}
                <div className="bg-gray-200 px-3 py-2 border-b flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    {getSectionIcon(section.title)}
                    <span className="font-medium text-sm">{section.title}</span>
                  </div>
                  <span className="text-blue-600 text-sm font-medium">
                    {section.status}
                  </span>
                </div>

                {/* Card Content */}
                <div className="p-3 space-y-1">
                  {section.items.map((item, index) => (
                    <div
                      key={index}
                      className="flex justify-between items-center text-sm"
                    >
                      <span className="text-gray-700">{item.label}</span>
                      <span
                        className={`font-medium ${
                          item.color === "blue"
                            ? "text-blue-600"
                            : "text-gray-900"
                        }`}
                      >
                        {item.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Filter Section */}
          <div className="bg-white border border-gray-300 rounded">
            <div className="bg-gray-200 px-3 py-2 border-b flex items-center">
              <ChevronDown className="w-4 h-4 mr-2" />
              <span className="font-medium text-sm">Quick filter</span>
            </div>
            <div className="p-3">
              <div className="flex flex-wrap gap-4 items-center">
                <div className="flex items-center space-x-2">
                  <label className="text-sm font-medium">Order Number:</label>
                  <Input
                    className="w-32 h-8 text-sm"
                    value={data.quickFilter.orderNumber}
                  />
                  <Search className="w-4 h-4 text-gray-500" />
                </div>
                <div className="flex items-center space-x-2">
                  <label className="text-sm font-medium">
                    Reference order:
                  </label>
                  <Input
                    className="w-32 h-8 text-sm"
                    value={data.quickFilter.referenceOrder}
                  />
                  <Search className="w-4 h-4 text-gray-500" />
                </div>
                <div className="flex items-center space-x-2">
                  <label className="text-sm font-medium">First name:</label>
                  <select className="w-32 h-8 text-sm border border-gray-300 rounded px-2">
                    <option></option>
                  </select>
                </div>
                <Button className="bg-blue-500 hover:bg-blue-600 text-white h-8 px-4 text-sm">
                  Apply
                  <ChevronDown className="w-3 h-3 ml-1" />
                </Button>
              </div>
            </div>
          </div>

          {/* Table Section - Only this scrolls horizontally */}
          <div className="bg-white border border-gray-300 rounded">
            {/* Table Navigation */}
            <div className="bg-gray-100 px-3 py-2 border-b flex items-center justify-between text-sm">
              <div className="flex items-center space-x-2">
                <span>1</span>
                <ChevronDown className="w-3 h-3" />
                <span>◀ ▶</span>
                <span>⏮ ⏭</span>
              </div>
              <span>
                Displaying 1 - {ordersCount} of {ordersCount}
              </span>
            </div>

            {/* Table Container - ONLY the table content scrolls horizontally */}
            <div className="overflow-x-auto">
              <table className="w-full text-sm" style={{ minWidth: "1400px" }}>
                <thead className="bg-gray-50">
                  <tr className="border-b border-gray-200">
                    <th className="px-3 py-3 text-left w-12">
                      <div className="flex items-center space-x-1">
                        <input type="checkbox" className="w-3 h-3" />
                        <AlertTriangle className="w-4 h-4 text-yellow-500" />
                      </div>
                    </th>
                    <th
                      className="px-3 py-3 text-left text-xs font-medium text-gray-600"
                      style={{ minWidth: "80px" }}
                    >
                      Priority
                    </th>
                    <th
                      className="px-3 py-3 text-left text-xs font-medium text-gray-600"
                      style={{ minWidth: "140px" }}
                    >
                      Order Number
                    </th>
                    <th
                      className="px-3 py-3 text-left text-xs font-medium text-gray-600"
                      style={{ minWidth: "140px" }}
                    >
                      Reference Order
                    </th>
                    <th
                      className="px-3 py-3 text-left text-xs font-medium text-gray-600"
                      style={{ minWidth: "100px" }}
                    >
                      Status
                    </th>
                    <th
                      className="px-3 py-3 text-left text-xs font-medium text-gray-600"
                      style={{ minWidth: "80px" }}
                    >
                      Priority
                    </th>
                    <th
                      className="px-3 py-3 text-left text-xs font-medium text-gray-600"
                      style={{ minWidth: "140px" }}
                    >
                      Order Type
                    </th>
                    <th
                      className="px-3 py-3 text-left text-xs font-medium text-gray-600"
                      style={{ minWidth: "140px" }}
                    >
                      Delivery Type
                    </th>
                    <th
                      className="px-3 py-3 text-left text-xs font-medium text-gray-600"
                      style={{ minWidth: "100px" }}
                    >
                      No. of Lines
                    </th>
                    <th
                      className="px-3 py-3 text-left text-xs font-medium text-gray-600"
                      style={{ minWidth: "160px" }}
                    >
                      Customer Name
                    </th>
                    <th
                      className="px-3 py-3 text-left text-xs font-medium text-gray-600"
                      style={{ minWidth: "160px" }}
                    >
                      Created
                    </th>
                    <th
                      className="px-3 py-3 text-left text-xs font-medium text-gray-600"
                      style={{ minWidth: "180px" }}
                    >
                      Designated Service Level
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {data.ordersList.orders.map((order, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-3 py-3">
                        <div className="flex items-center space-x-1">
                          <input type="checkbox" className="w-3 h-3" />
                          {order.hasWarning && (
                            <AlertTriangle className="w-4 h-4 text-yellow-500" />
                          )}
                        </div>
                      </td>
                      <td className="px-3 py-3 text-sm text-gray-900">
                        {order.priority}
                      </td>
                      <td className="px-3 py-3">
                        <span className="text-sm text-blue-600 underline cursor-pointer">
                          {order.orderNumber}
                        </span>
                      </td>
                      <td className="px-3 py-3 text-sm text-gray-900">
                        {order.referenceOrder}
                      </td>
                      <td className="px-3 py-3 text-sm text-gray-900">
                        {order.status}
                      </td>
                      <td className="px-3 py-3">
                        <span className="text-xs text-gray-500">
                          Click to sort
                        </span>
                      </td>
                      <td className="px-3 py-3 text-sm text-gray-900">
                        {order.orderType}
                      </td>
                      <td className="px-3 py-3 text-sm text-gray-900">
                        {order.deliveryType}
                      </td>
                      <td className="px-3 py-3 text-sm text-gray-900">
                        {order.numberOfLines}
                      </td>
                      <td
                        className="px-3 py-3 text-sm text-gray-900"
                        style={{ maxWidth: "160px" }}
                        title={order.customerName}
                      >
                        <div className="truncate">{order.customerName}</div>
                      </td>
                      <td className="px-3 py-3 text-sm text-gray-900">
                        {order.created}
                      </td>
                      <td className="px-3 py-3 text-sm text-gray-900">
                        {order.designatedServiceLevel}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Action Buttons - Fixed at bottom, no horizontal scroll */}
        <div className="bg-gray-100 px-4 py-4 border-t border-gray-200 flex-shrink-0">
          {displayButton && (
            <div>
              <a
                data-test-id="order-details-link"
                href={`/dom/order-details?orderNumber=${orderNumber}`}
                className="inline-block px-4 py-2 my-4 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
              >
                Go to Order Details
              </a>
            </div>
          )}
          <div className="flex flex-wrap gap-2">
            {data.actionButtons.map((buttonText, index) => (
              <Button
                key={index}
                onClick={() => {
                  if (buttonText === "Accept / Print Pick List") {
                    setShowModal(true);
                  }
                }}
                className="text-sm px-3 py-1 h-8 bg-blue-500 hover:bg-blue-600 text-white"
              >
                {buttonText}
                {buttonText === "More" && (
                  <ChevronDown className="w-3 h-3 ml-1" />
                )}
              </Button>
            ))}
          </div>
        </div>

        {/* Modal */}
        <Dialog open={showModal} onOpenChange={setShowModal}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle className="text-lg font-medium">
                Accept / Print Pick List
              </DialogTitle>
            </DialogHeader>
            <div className="py-4">
              <p className="text-sm text-gray-600 mb-4">
                Are you sure you want to accept and print the pick list for the
                selected order?
              </p>
              <div className="flex justify-end space-x-2">
                <Button
                  variant="outline"
                  onClick={() => setShowModal(false)}
                  className="text-sm"
                >
                  Cancel
                </Button>
                <Button
                  data-test-id="confirm-order-update-button"
                  onClick={() => {
                    setShowModal(false);
                    handleSubmit();
                  }}
                  className="bg-blue-500 hover:bg-blue-600 text-white text-sm"
                >
                  Confirm
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
};
