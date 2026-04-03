import { Switch } from './ui/switch';

interface MembershipToggleProps {
  isEnabled: boolean;
  onToggle: (enabled: boolean) => void;
}

export function MembershipToggle({ isEnabled, onToggle }: MembershipToggleProps) {
  return (
    <div className="bg-white border-b border-gray-200 p-4 flex items-start gap-3">
      <div className="w-6 h-6 flex-shrink-0 mt-0.5">
        <svg viewBox="0 0 24 24" fill="none" className="w-full h-full">
          <path d="M12 2L3 7L12 12L21 7L12 2Z" fill="#8B4C9E" />
          <path d="M3 17L12 22L21 17M3 12L12 17L21 12" stroke="#8B4C9E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-sm text-gray-900">
          Get <span className="bg-yellow-300 px-1">$0 delivery</span> fee with Instacart+
        </div>
        <div className="text-xs text-gray-600 mt-0.5">
          $99/year. Service fees apply.
        </div>
      </div>
      <Switch 
        checked={isEnabled}
        onCheckedChange={onToggle}
        className="flex-shrink-0"
      />
    </div>
  );
}
