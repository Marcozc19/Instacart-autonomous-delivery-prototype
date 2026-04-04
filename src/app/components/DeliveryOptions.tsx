import { ReactNode } from 'react';
import { Zap, Calendar, Bolt, Bot, AlertCircle } from 'lucide-react';
import { cn } from './ui/utils';

export type DeliveryOptionType = 'fast' | 'scheduled' | 'priority' | 'robot';

interface DeliveryOption {
  id: DeliveryOptionType;
  label: string;
  time: string;
  price: string;
  icon: ReactNode;
  callout?: string;
  isNew?: boolean;
  unavailable?: boolean;
}

interface DeliveryOptionsProps {
  selected: DeliveryOptionType;
  onSelect: (option: DeliveryOptionType) => void;
  hasMembership: boolean;
}

export function DeliveryOptions({ selected, onSelect, hasMembership }: DeliveryOptionsProps) {
  const options: DeliveryOption[] = [
    {
      id: 'robot',
      label: 'Robot delivery',
      time: '12:15pm-12:20pm',
      price: hasMembership ? '$0.00' : '$2.99',
      icon: <Bot className="w-5 h-5" />,
      callout: 'Meet at the door only',
      isNew: true,
    },
    {
      id: 'priority',
      label: 'Priority',
      time: '12:31pm-12:45pm',
      price: '$9.99',
      icon: <Bolt className="w-5 h-5" />,
    },
    {
      id: 'fast',
      label: 'Fast',
      time: '1:31pm-2:00pm',
      price: hasMembership ? '$0.00' : '$7.99',
      icon: <Zap className="w-5 h-5" />,
    },
    {
      id: 'scheduled',
      label: 'Schedule and save',
      time: 'As soon as 4pm today',
      price: hasMembership ? '$0.00' : '$1.99',
      icon: <Calendar className="w-5 h-5" />,
    },
  ];

  return (
    <div className="bg-white border-b border-gray-200 p-4">
      <div className="text-xs text-gray-600 mb-3">
        Some delivery options are affected by store operating hours.
      </div>
      <div className="space-y-2">
        {options.map((option) => (
          <button
            key={option.id}
            onClick={() => !option.unavailable && onSelect(option.id)}
            disabled={option.unavailable}
            className={cn(
              'w-full p-3 rounded-lg border-2 flex items-center gap-3 text-left transition-all',
              selected === option.id && !option.unavailable
                ? 'border-gray-900 bg-white'
                : 'border-gray-300 bg-white',
              option.unavailable && 'opacity-40 cursor-not-allowed'
            )}
          >
            <div className={cn(
              'flex-shrink-0',
              option.unavailable ? 'text-gray-400' : 'text-gray-900'
            )}>
              {option.icon}
            </div>
            <div className="flex-1 min-w-0">
              <div className={cn(
                'flex items-center gap-2',
                option.unavailable ? 'text-gray-400' : 'text-gray-900'
              )}>
                {option.label}
                {option.isNew && (
                  <span className="text-xs font-medium bg-green-600 text-white px-1.5 py-0.5 rounded-full leading-none">
                    New
                  </span>
                )}
              </div>
              <div className="text-sm text-gray-600">{option.time}</div>
              {option.callout && (
                <div className="flex items-center gap-1 mt-0.5">
                  <AlertCircle className="w-3 h-3 text-orange-500 flex-shrink-0" />
                  <span className="text-xs text-orange-500 font-medium">{option.callout}</span>
                </div>
              )}
            </div>
            <div className={cn(
              option.unavailable ? 'text-gray-400' : 'text-gray-900'
            )}>
              {option.price}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
