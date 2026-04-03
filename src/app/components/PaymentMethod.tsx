import { CreditCard, Smartphone } from 'lucide-react';

interface PaymentMethodProps {
  method: 'apple-pay' | 'card' | 'google-pay';
  onEdit?: () => void;
}

export function PaymentMethod({ method, onEdit }: PaymentMethodProps) {
  const getMethodDisplay = () => {
    switch (method) {
      case 'apple-pay':
        return {
          label: 'Apple Pay',
          icon: <Smartphone className="w-5 h-5" />,
        };
      case 'google-pay':
        return {
          label: 'Google Pay',
          icon: <Smartphone className="w-5 h-5" />,
        };
      case 'card':
        return {
          label: 'Credit Card',
          icon: <CreditCard className="w-5 h-5" />,
        };
    }
  };

  const { label, icon } = getMethodDisplay();

  return (
    <div className="bg-white border-b border-gray-200 p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-gray-900">Pay with</span>
          <button
            onClick={onEdit}
            className="flex items-center gap-2 px-3 py-1.5 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            {icon}
            <span className="text-sm">{label}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
