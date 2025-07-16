import React, { useEffect, useState } from "react";
import { DomHeader } from "@/components/dom/DomHeader";
import { DomOrderDetails } from "@/components/dom/DomOrderDetails";
import CenteredLoader from "@/components/CenteredLoader";

const DomOrderDetailsPage = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [orderData, setOrderData] = useState(null);
  const [allocateOrderData, setAllocateOrderData] = useState(null);
  const searchParams = new URLSearchParams(window.location.search);
  const orderNumber =
    searchParams?.get("orderNumber") ?? sessionStorage.getItem("orderNumber");

  useEffect(() => {
    if (!orderNumber) {
      window.location.href = "/dom/dashboard";
      return;
    }

    const allocateOrder = async (orderId) => {
      try {
        setIsLoading(true);
        const response = await fetch(
          `${import.meta.env.VITE_END_TO_END_API_BASE_URL}/allocateOrder`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              orderId,
            }),
          }
        );

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const result = await response.json();
        // console.log("Order allocation response:", result);
        setAllocateOrderData(result);
      } catch (error) {
        // console.error("Failed to allocate order:", error);
      } finally {
        setIsLoading(false);
      }
    };

    const fetchOrderDetails = async () => {
      try {
        setIsLoading(true);

        const response = await fetch(
          `${import.meta.env.VITE_END_TO_END_API_BASE_URL}/fetchOrderDetails?orderNumber=${orderNumber}`
        );

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        // console.log("Fetched Order Data:", data);
        setOrderData(data);
      } catch (error) {
        console.error("Failed to fetch order details:", error);
      } finally {
        setIsLoading(false);
      }
    };

    if (!orderData) fetchOrderDetails();
    if (orderData && orderData?.orderId) {
      allocateOrder(orderData?.orderId ?? "");
    }
  }, [orderData, orderNumber]);

  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      <DomHeader />
      <DomOrderDetails
        domOrderData={orderData}
        allocateOrderData={allocateOrderData}
      />
      {isLoading && <CenteredLoader />}
    </div>
  );
};

export default DomOrderDetailsPage;
