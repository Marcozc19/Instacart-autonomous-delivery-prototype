import { ChevronRight } from 'lucide-react';

interface DeliveryAddressProps {
  address: string;
  instructions?: string;
  onEdit?: () => void;
}

export function DeliveryAddress({ address, instructions, onEdit }: DeliveryAddressProps) {
  return (
    <div className="bg-white border-b border-gray-200 p-4">
      <h2 className="mb-3">Deliver to</h2>
      <button 
        className="w-full text-left flex items-start justify-between gap-3"
        onClick={onEdit}
      >
        <div className="flex-1">
          <div className="text-gray-900 mb-1">{address}</div>
          <div className="text-sm text-gray-600">
            {instructions || 'Leave at the door • Add instructions'}
          </div>
        </div>
        <ChevronRight className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
      </button>
    </div>
  );
}
