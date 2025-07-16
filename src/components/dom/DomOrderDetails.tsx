import React from "react";
import { X } from "lucide-react";
import { getOrderDetails } from "./helper";

export const DomOrderDetails = (props) => {
  const orderData = getOrderDetails(
    props.domOrderData,
    props.allocateOrderData
  );
  const searchParams = new URLSearchParams(window.location.search);
  const orderNumber =
    searchParams?.get("orderNumber") ?? sessionStorage.getItem("orderNumber");
  const {
    orderStatus,
    promotions,
    orderedItems,
    orderSummary,
    orderProgress,
    shipments,
    payments,
  } = orderData;

  return (
    <div className="flex-1 p-4 bg-gray-100 overflow-auto">
      {/* Customer Transaction Header */}
      <div className="bg-gray-200 p-3 mb-4 rounded flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <span className="text-gray-600 text-sm">CUSTOMER TRANSACTION</span>
          <span className="text-gray-600 text-sm">TEST STH</span>
          <span className="text-gray-600 text-sm">✉ testcart@ecommag.com</span>
          <span className="text-gray-600 text-sm">📞 (916) 728-3938</span>
          <span className="text-gray-600 text-sm">👤 700677723</span>
        </div>
        <X className="w-5 h-5 text-gray-600 cursor-pointer" />
      </div>

      <div className="flex gap-4">
        {/* Left Column - Main Content */}
        <div className="flex-1 space-y-4">
          {/* Order Status */}
          <div className="bg-green-200 p-4 rounded relative">
            {/* <X className="absolute top-2 right-2 w-4 h-4 text-gray-600 cursor-pointer" /> */}
            <div className="flex justify-between items-start">
              <div>
                <h2 className="text-lg font-semibold text-gray-700 mb-2">
                  ORDER STATUS
                </h2>
                <div className="text-sm text-gray-600 space-y-1">
                  <div>Order No. {orderStatus.orderNo} ▼</div>
                  <div>Payment status: {orderStatus.paymentStatus}</div>
                  <div>Created: {orderStatus.created}</div>
                  <div>Order type: {orderStatus.orderType}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm text-gray-600 space-y-1">
                  <div>Store No. {orderStatus.storeNo}</div>
                  <div className="mt-4">
                    <div className="font-semibold">PAYMENT INFO.</div>
                    <div>CREDIT CARD: {orderStatus.paymentInfo.creditCard}</div>
                    <div>Expiry date: {orderStatus.paymentInfo.expiryDate}</div>
                    <div>
                      Amount to be charged:{" "}
                      {orderStatus.paymentInfo.amountToBeCharged}
                    </div>
                    <div>
                      Amount charged: {orderStatus.paymentInfo.amountCharged}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Order Promotions */}
          <div className="bg-gray-200 p-3 rounded">
            <span className="text-sm text-gray-600">
              {promotions.orderPromotions} ORDER PROMOTIONS &{" "}
              {promotions.orderCoupons} ORDER COUPONS APPLIED
            </span>
          </div>

          {/* Ordered Items */}
          <div className="bg-white border rounded">
            <div className="bg-gray-200 p-3 flex justify-between items-center">
              <span className="font-semibold text-gray-700">ORDERED ITEMS</span>
              <span className="bg-gray-400 text-white px-2 py-1 rounded text-xs">
                ({props?.domOrderData?.items?.length ?? "0"})
              </span>
            </div>
            <div className="p-4">
              {orderedItems.map((item, index) => (
                <div
                  key={index}
                  className="space-y-4 mb-6 border-t-2 border-gray-200 pt-4"
                >
                  <div className="flex justify-between items-center">
                    <div className="flex justify-between flex-col">
                      <div className="font-semibold">{item.name}</div>
                      <div className="text-sm"><span className="font-bold">SKU:</span> {item.sku}</div>
                      <div className="text-sm"><span className="font-bold">ETA:</span> {item.eta}</div>
                    </div>
                    <div className="bg-gray-400 text-white px-2 py-1 rounded text-xs">
                      ({item?.quantity ?? "1"})
                    </div>
                  </div>
                  <div className="text-sm text-gray-600">
                    <span className="font-bold">Style:</span> {item.style}{" "}
                    <span className="font-bold">Color: </span>
                    {item.color}{" "} <span className="font-bold">Size: </span>
                    {item.size} <br />
                    {item.promotions} Promotions & {item.coupons} Coupons <br />{" "}
                    <span className="font-bold">Price:</span> {item.price} <br />
                    <span className="font-bold">Order Status:</span> {item.orderStatus}
                  </div>

                  {/* Progress Indicators */}
                  <div className="flex items-center space-x-4 my-4">
                    <span className="text-sm font-semibold">DO CREATED</span>
                    <div className="flex space-x-2">
                      <div
                        className={`w-8 h-8 rounded-full border-2 flex items-center justify-center ${
                          orderProgress.ordered
                            ? "bg-green-500 border-green-500"
                            : "border-gray-300"
                        }`}
                      >
                        {orderProgress.ordered && (
                          <div className="w-3 h-3 bg-white rounded-full"></div>
                        )}
                      </div>
                      <div
                        className={`w-8 h-8 rounded-full border-2 flex items-center justify-center ${
                          orderProgress.allocated
                            ? "bg-green-500 border-green-500"
                            : "border-gray-300"
                        }`}
                      >
                        {orderProgress.allocated && (
                          <div className="w-3 h-3 bg-white rounded-full"></div>
                        )}
                      </div>
                      <div
                        className={`w-8 h-8 rounded-full border-2 flex items-center justify-center ${
                          orderProgress.released && (item.orderStatus === "SHIPPED" || item.orderStatus === "PICKED_UP")
                            ? "bg-green-500 border-green-500"
                            : "border-gray-300"
                        }`}
                      >
                        {orderProgress.released && (
                          <div className="w-3 h-3 bg-white rounded-full"></div>
                        )}
                      </div>
                      <div
                        className={`w-8 h-8 rounded-full border-2 flex items-center justify-center ${
                          orderProgress.shipped && (item.orderStatus === "SHIPPED" || item.orderStatus === "PICKED_UP")
                            ? "bg-green-500 border-green-500"
                            : "border-gray-300"
                        }`}
                      >
                        {orderProgress.shipped && (
                          <div className="w-3 h-3 bg-white rounded-full"></div>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-start gap-4 text-xs text-gray-500">
                    <span>ORDERED</span>
                    <span>ALLOCATED</span>
                    <span>RELEASED</span>
                    <span>
                      {props?.domOrderData?.statusCode === "ORDER_PICKED_UP"
                        ? item.orderStatus === "SHIPPED" ? "SHIPPED" :"PICKED-UP"
                        : "SHIPPED"}
                    </span>
                  </div>
                </div>
              ))}
              {/* Order Summary */}
              <div className="text-right text-sm space-y-1 mt-4">
                <div className="flex justify-end space-x-8">
                  <span>Subtotal</span>
                  <span>-</span>
                  <span>{orderSummary.subtotal}</span>
                </div>
                <div className="flex justify-end space-x-8">
                  <span>Discount</span>
                  <span>-</span>
                  <span>{orderSummary.discount}</span>
                </div>
                <div className="flex justify-end space-x-8 font-semibold">
                  <span>Total (with original Fee Total)</span>
                  <span>-</span>
                  <span>{orderSummary.total}</span>
                </div>
              </div>
            </div>
          </div>

          <div>
            <a
              data-test-id="order-update-link"
              href={`/dom/order-update?orderNumber=${orderNumber}&orderId=${
                props?.domOrderData?.orderId ?? ""
              }`}
              className="inline-block px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
            >
              Go to Order Update
            </a>
          </div>
        </div>

        {/* Right Column */}
        <div className="w-80 space-y-4">
          {/* Four Small Icon Sections */}
          <div className="grid grid-cols-2 gap-2 mb-4">
            {/* Customer Section */}
            <div className="bg-blue-100 p-2 rounded text-center">
              <div className="w-8 h-8 bg-blue-500 rounded-full mx-auto mb-1 flex items-center justify-center">
                <span className="text-white text-xs font-bold">👤</span>
              </div>
              <div className="text-xs font-semibold">customer</div>
              <div className="text-xs text-gray-600">Keyword Search 🔍</div>
            </div>

            {/* Order Section */}
            <div className="bg-green-100 p-2 rounded text-center">
              <div className="w-8 h-8 bg-green-500 rounded-full mx-auto mb-1 flex items-center justify-center">
                <span className="text-white text-xs font-bold">📋</span>
              </div>
              <div className="text-xs font-semibold">order</div>
              <div className="text-xs text-gray-600">Keyword Search 🔍</div>
            </div>

            {/* Return Section */}
            <div className="bg-blue-100 p-2 rounded text-center">
              <div className="w-8 h-8 bg-blue-500 rounded-full mx-auto mb-1 flex items-center justify-center">
                <span className="text-white text-xs font-bold">↩</span>
              </div>
              <div className="text-xs font-semibold">return</div>
              <div className="text-xs text-gray-600">Keyword Search 🔍</div>
            </div>

            {/* Item Section */}
            <div className="bg-orange-100 p-2 rounded text-center">
              <div className="w-8 h-8 bg-orange-500 rounded-full mx-auto mb-1 flex items-center justify-center">
                <span className="text-white text-xs font-bold">🏷</span>
              </div>
              <div className="text-xs font-semibold">item</div>
              <div className="text-xs text-gray-600">Keyword Search 🔍</div>
            </div>
          </div>

          {/* Status Summary */}
          <div className="bg-white border rounded">
            <div className="bg-gray-200 p-3 font-semibold text-gray-700">
              STATUS SUMMARY
            </div>

            {/* Completed Shipments */}
            <div className="border-b">
              <div className="bg-black text-white p-2 flex justify-between items-center">
                <span className="text-sm">
                  ▼ COMPLETED SHIPMENTS ({shipments.completed.count})
                </span>
              </div>
              <div className="p-3 text-sm text-gray-600">
                {shipments.completed.message}
              </div>
            </div>

            {/* In Process Shipments */}
            <div className="border-b">
              <div className="bg-black text-white p-2 flex justify-between items-center">
                <span className="text-sm">
                  ▼ IN PROCESS SHIPMENTS ({shipments.inProcess.count})
                </span>
              </div>
              <div className="p-3 text-sm space-y-2">
                <div className="flex justify-between">
                  <div>
                    <div>
                      Status:{" "}
                      <span className="text-orange-600 font-semibold">
                        {shipments.inProcess.details.status}
                      </span>
                    </div>
                    <div>Facility: {shipments.inProcess.details.facility}</div>
                    <div>
                      Projected Shipment:{" "}
                      {shipments.inProcess.details.projectedShipment}
                    </div>
                    <div>ETA: {shipments.inProcess.details.eta}</div>
                    <div>DO No: {shipments.inProcess.details.doNo}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold">SHIP TO ADDRESS</div>
                    <div>{shipments.inProcess.details.shipToAddress.line1}</div>
                    <div>{shipments.inProcess.details.shipToAddress.line2}</div>
                    <div>{shipments.inProcess.details.shipToAddress.line3}</div>
                  </div>
                </div>
                {shipments.inProcess.details.items.map((item, index) => (
                  <div className="border-t pt-2">
                    <div className="flex justify-between">
                      <span>{item.title}</span>
                      <span>{item.sku}</span>
                    </div>
                    <div className="text-xs text-gray-500">
                      Ordered Qty: {item.orderedQty}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Planned Shipments */}
            <div className="border-b">
              <div className="bg-black text-white p-2 flex justify-between items-center">
                <span className="text-sm">
                  ▼ PLANNED SHIPMENTS ({shipments.planned.count})
                </span>
              </div>
              <div className="p-3 text-sm text-gray-600">
                {shipments.planned.message}
              </div>
            </div>

            {/* Payments & Settlements */}
            <div>
              <div className="bg-black text-white p-2 flex justify-between items-center">
                <span className="text-sm">
                  ▼ PAYMENTS & SETTLEMENTS ({payments.count})
                </span>
              </div>
              <div className="p-3 text-sm text-gray-600">
                {payments.message}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
