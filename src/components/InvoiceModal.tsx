// components/InvoiceModal.tsx
import * as Dialog from '@radix-ui/react-dialog';
import { X } from 'lucide-react';


export function InvoiceModal({ open, onOpenChange, data }) {
  if (!data) return null;

  const item = data.orders[0]?.items[0];
  const payment = data.orders[0]?.payments[0];
  const customer = data.customer;

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/30" />
        <Dialog.Content className="fixed top-[10%] left-1/2 -translate-x-1/2 bg-white rounded-lg shadow-lg w-[90%] max-w-3xl p-6 space-y-4">
          <div className="flex justify-between items-center">
            <Dialog.Title className="text-xl font-semibold">Invoice Details</Dialog.Title>
            <Dialog.Close asChild>
              <button>
                <X />
              </button>
            </Dialog.Close>
          </div>

          {/* Invoice Summary */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p><strong>Invoice #:</strong> {data.invoiceNumber}</p>
              <p><strong>Status:</strong> {data.invoiceStatus}</p>
              <p><strong>Total:</strong> ${data.invoiceTotal} {data.currency}</p>
              <p><strong>Date:</strong> {new Date(data.invoiceDate).toLocaleString()}</p>
            </div>
            <div>
              <p><strong>Customer:</strong> {customer?.name?.first} {customer?.name?.last}</p>
              <p><strong>Email:</strong> {customer?.email}</p>
              <p><strong>Phone:</strong> {customer?.phone?.number}</p>
            </div>
          </div>

          {/* Item Summary */}
          {item && (
            <div className="flex gap-4 mt-4 border-t pt-4">
              <img src={item.attributes.image} alt={item.attributes.title} className="w-24 h-24 object-contain border rounded" />
              <div>
                <p className="font-semibold">{item.attributes.title}</p>
                <p>{item.attributes.description}</p>
                <p><strong>SKU:</strong> {item.sku}</p>
                <p><strong>Qty:</strong> {item.invoiceQuantity}</p>
                <p><strong>Price:</strong> ${item.itemUnitPrice}</p>
              </div>
            </div>
          )}

          {/* Shipping Address */}
          <div className="border-t pt-4">
            <p className="font-semibold">Shipping Address</p>
            <p>{data.shipInfo.shipToAddress.address1}</p>
            <p>{data.shipInfo.shipToAddress.city}, {data.shipInfo.shipToAddress.state} {data.shipInfo.shipToAddress.postalCode}</p>
            <p>{data.shipInfo.shipToAddress.country}</p>
          </div>

          {/* Payment Info */}
          {payment && (
            <div className="border-t pt-4">
              <p className="font-semibold">Payment</p>
              <p><strong>Method:</strong> {payment.attributes.cardType} ending in {payment.attributes.lastFour}</p>
              <p><strong>Status:</strong> {payment.paymentStatus}</p>
              <p><strong>Auth Amount:</strong> ${payment.authAmount}</p>
            </div>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
