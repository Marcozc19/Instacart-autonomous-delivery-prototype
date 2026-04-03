import { ChevronLeft } from 'lucide-react';

interface CheckoutHeaderProps {
  onBack?: () => void;
}

export function CheckoutHeader({ onBack }: CheckoutHeaderProps) {
  return (
    <div className="sticky top-0 z-10 bg-white border-b border-gray-200">
      <div className="px-4 py-3 flex items-center justify-between">
        <button onClick={onBack} className="p-2 -ml-2">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <div className="text-center">
          <div className="text-sm uppercase tracking-wider">Sprouts</div>
          <div className="text-xs">Farmers Market</div>
        </div>
        <div className="w-10" />
      </div>
    </div>
  );
}