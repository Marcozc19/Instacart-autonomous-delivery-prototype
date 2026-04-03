import { Info } from 'lucide-react';

interface OrderSummaryProps {
  itemCount: number;
  itemsTotal: number;
  itemsOriginal?: number;
  deliveryFee: number;
  deliveryOriginal?: number;
  serviceFee: number;
  taxes: number;
  subtotal: number;
  isScheduled?: boolean;
}

export function OrderSummary({
  itemCount,
  itemsTotal,
  itemsOriginal,
  deliveryFee,
  deliveryOriginal,
  serviceFee,
  taxes,
  subtotal,
  isScheduled = false,
}: OrderSummaryProps) {
  return (
    <div className="bg-white border-b border-gray-200 p-4">
      <h2 className="mb-4">Summary</h2>
      
      <div className="space-y-3 text-sm">
        <div className="flex justify-between">
          <span className="text-gray-600">{itemCount} items</span>
          <div className="flex items-center gap-2">
            {itemsOriginal && itemsOriginal > itemsTotal && (
              <span className="text-gray-400 line-through">
                ${itemsOriginal.toFixed(2)}
              </span>
            )}
            <span className="text-gray-900">${itemsTotal.toFixed(2)}</span>
          </div>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-600">
            Delivery {isScheduled && 'w/ scheduled'}
          </span>
          <div className="flex items-center gap-2">
            {deliveryOriginal && deliveryOriginal > deliveryFee && (
              <span className="text-gray-400 line-through">
                ${deliveryOriginal.toFixed(2)}
              </span>
            )}
            <span className="text-gray-900">${deliveryFee.toFixed(2)}</span>
          </div>
        </div>

        <div className="flex justify-between">
          <div className="flex items-center gap-1">
            <span className="text-gray-600">Service fee</span>
            <Info className="w-3.5 h-3.5 text-gray-400" />
          </div>
          <span className="text-gray-900">${serviceFee.toFixed(2)}</span>
        </div>

        <div className="flex justify-between">
          <div className="flex items-center gap-1">
            <span className="text-gray-600">Estimated taxes and fees</span>
            <Info className="w-3.5 h-3.5 text-gray-400" />
          </div>
          <span className="text-gray-900">${taxes.toFixed(2)}</span>
        </div>

        <div className="flex justify-between pt-3 border-t border-gray-200">
          <span className="text-gray-900">Subtotal</span>
          <div className="flex items-center gap-2">
            {itemsOriginal && (
              <span className="text-gray-400 line-through text-sm">
                ${(itemsOriginal + deliveryOriginal! + serviceFee + taxes).toFixed(2)}
              </span>
            )}
            <span className="text-gray-900">${subtotal.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
