/* eslint-disable @typescript-eslint/no-explicit-any */

export function getOrderDetails(input: any, allocateOrderData: any) {
    // console.log("Fetching order details for:", input);
    // console.log("# allocateOrderData", allocateOrderData);
    const orderData = allocateOrderData?.allocations[0] ?? {};
    const today = new Date();
    const formattedDate = `${today.getMonth() + 1}/${today.getDate()}/${today.getFullYear().toString().slice(-2)}`;


    return {
        orderStatus: {
            orderNo: input?.orderNumber ?? "123456789",
            storeNo: input?.retail?.locationNum ?? "831",
            paymentStatus: input?.payments[0].paymentStatus ?? "AUTHORIZED",
            created: input?.createdAt ?? formattedDate,
            orderType: input?.payments[0].attributes.orderSource ?? "WEB",
            paymentInfo: {
                creditCard: input?.payments[0].attributes.lastFour ?? input?.payments[0].paymentIdentifier.cardIdentifier ?? "1111",
                expiryDate: (input?.payments[0].attributes.expMonth && input?.payments[0].attributes.expYear
                    ? input?.payments[0].attributes.expMonth + "/" + input?.payments[0].attributes.expYear
                    : (input?.payments[0].paymentIdentifier.expirationMonth && input?.payments[0].paymentIdentifier.expirationYear
                        ? input?.payments[0].paymentIdentifier.expirationMonth + "/" + input?.payments[0].paymentIdentifier.expirationYear
                        : "12/25")),
                amountToBeCharged: input?.payments[0].originalAuthAmount != null ? `$${input?.payments[0].originalAuthAmount}` : "$300.00",
                amountCharged: input?.payments[0].chargedAmount != null ? `$${input?.payments[0].chargedAmount}` : "$0.00",
            },
        },
        promotions: {
            orderPromotions: 0,
            orderCoupons: 0,
        },
        orderedItems: input?.items.map((item) => ({
            name: item?.title ?? "Halter Draped MJ w Slit G",
            sku: item?.sku ?? "196533093647",
            style: item?.attributes.style ?? "Halter Draped MJ w Slit G",
            color: item?.attributes.colorCode ?? "Black",
            size: item?.attributes.size ?? "6",
            eta: input?.shipInfo[0]?.estimatedShipDate ?? formattedDate,
            promotions: 0,
            coupons: 0,
            price: item?.itemSubTotal != null ? `$${item.itemSubTotal}` : "$300.00",
            quantity: item?.quantityInStatus?.created ?? "1",
            orderStatus: item?.lineOrderStatus ?? "CREATED",
        })) ?? [],
        orderSummary: {
            subtotal: input?.orderSubTotal != null ? `$${input.orderSubTotal}` : "$300.00",
            discount: input?.orderDiscount != null ? `$${input.orderDiscount}` : "$0.00",
            total: input?.orderTotal != null ? `$${input.orderTotal}` : "$300.00",
        },
        orderProgress: {
            ordered: true,
            allocated: true,
            released: input?.statusCode === "ORDER_SHIPPED" || input?.statusCode === "ORDER_PICKED_UP" ? true : false,
            shipped: input?.statusCode === "ORDER_SHIPPED" || input?.statusCode === "ORDER_PICKED_UP" ? true : false,
        },
        shipments: {
            completed: {
                count: 0,
                message: input?.statusCode === "ORDER_HOLD_FRAUD" || input?.statusCode === "ORDER_HOLD" ? "NO SHIPMENTS ARE COMPLETED FOR THIS ORDER" : input?.statusCode === "ORDER_ALLOCATED" ? "ORDER ALLOCATED FOR THIS SHIPMENT" : "SHIPMENTS ARE COMPLETED FOR THIS ORDER",
            },
            inProcess: {
                count: 1,
                details: {
                    status: input?.statusCode ?? "CREATED",
                    facility: orderData?.locationNum ?? "3259",
                    projectedShipment: input?.shipInfo[0]?.estimatedShipDate ?? formattedDate,
                    eta: input?.shipInfo[0]?.estimatedShipDate ?? formattedDate,
                    doNo: input?.orderNumber ?? "123456789",
                    items: input?.items?.map((item) => ({
                        title: item?.title ?? "Halter Draped MJ w Slit G",
                        sku: item?.sku ?? "196533093647",
                        orderedQty: item?.quantityInStatus?.created ?? "1",
                    })) ?? [],
                    shipToAddress: {
                        line1: input?.shipInfo[0]?.shipToAddress?.address1 ?? "TEST STH",
                        line2: input?.shipInfo[0]?.shipToAddress?.address2 ?? "1215 metro parkway",
                        line3: input?.shipInfo[0]?.shipToAddress?.address3 ?? "Fort myers FL 33966",
                    },
                },
            },
            planned: {
                count: 0,
                message: input?.statusCode === "ORDER_SHIPPED" ? "SHIPMENTS ARE PLANNED FOR THIS ORDER" : "NO SHIPMENTS ARE PLANNED FOR THIS ORDER",
            },
        },
        payments: {
            count: 0,
            message: "PAYMENTS ARE COMPLETED FOR THIS ORDER",

        },
    };
}


export const buildPayload = (data: any, allocateOrderData: any, isBopis?: boolean) => {
    // console.log("# Building payload with data:", data);
    // console.log("# allocateOrderData", allocateOrderData);

    // const seenSkus = new Set<string>();

    const cartonItems = (allocateOrderData?.items ?? [])
        .filter((item: any) => {
            const sku = item?.sku;
            // if (!sku || seenSkus.has(sku)) return false;
            if (!sku) return false;

            // seenSkus.add(sku);

            const matchedItem = data?.items?.find((dItem: any) => dItem?.sku === sku);
            return matchedItem?.lineOrderStatus !== "CANCELLED";
        })
        .map((item: any, index) => ({
            lineItemId: (index + 1).toString(),
            sku: item?.sku ?? "",
            orderedQuantity: "1",
            shippedQuantity: "1"
        }));

    return {
        shipmentNum: allocateOrderData?.allocationId ?? "", // Shipment #
        allocationId: allocateOrderData?.allocationId ?? "", // allocation #
        locationNum: allocateOrderData?.locationNum ?? "", // Location #
        locationType: allocateOrderData?.locationType ?? "",
        shipDate: allocateOrderData?.allocationDate ?? data?.allocationDate ??  new Date().toISOString().split('.')[0] + 'Z', // Ship Date
        totalCartons: "1",
        shipToAddress: allocateOrderData?.shipToAddress ?? "",
        recipient: allocateOrderData?.recipient ?? "",
        cartons: [
            {
                shipmentMethod: isBopis ? "PICKUP" : null,
                cartonNum: Math.floor(100000000 + Math.random() * 900000000).toString(),
                trackingNumber: null,
                estimatedShipDate: allocateOrderData?.allocationDate ?? data?.allocationDate ?? new Date().toISOString().split('.')[0] + 'Z',
                items: cartonItems,
            }
        ],
    };
}